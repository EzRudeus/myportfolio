import { NextResponse } from "next/server";

import { brandContent, siteRoutes } from "@/lib/site-data";
import {
  countWords,
  INQUIRY_WORD_LIMIT,
  trimToWordLimit,
  validateInquiryPayload,
} from "@/lib/inquiry";

type DiscordWebhookResponse = {
  message?: string;
  code?: number;
};

function getWebhookUrl() {
  return process.env.DISCORD_WEBHOOK_URL?.trim() ?? "";
}

function isDiscordWebhookUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      (url.hostname === "discord.com" || url.hostname === "discordapp.com") &&
      url.pathname.startsWith("/api/webhooks/")
    );
  } catch {
    return false;
  }
}

function getRequestIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  return forwardedFor?.split(",")[0]?.trim() || realIp?.trim() || "Unknown";
}

function formatIndiaTime(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(date);
}

function safeEmbedValue(value: string) {
  return value.length > 1000 ? `${value.slice(0, 997)}...` : value;
}

export async function POST(request: Request) {
  const webhookUrl = getWebhookUrl();

  if (!webhookUrl || !isDiscordWebhookUrl(webhookUrl)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Inquiry webhook is not configured correctly.",
      },
      { status: 500 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request body.",
      },
      { status: 400 },
    );
  }

  const validated = validateInquiryPayload(body as Record<string, unknown>);

  if (validated.error || !validated.data) {
    return NextResponse.json(
      {
        ok: false,
        error: validated.error?.message ?? "Invalid inquiry data.",
        field: validated.error?.field,
      },
      { status: 400 },
    );
  }

  const words = countWords(validated.data.message);
  const message = trimToWordLimit(validated.data.message, INQUIRY_WORD_LIMIT);
  const pageUrl = new URL(request.headers.get("referer") ?? brandContent.siteUrl).toString();
  const indiaTime = formatIndiaTime(new Date());
  const requestIp = getRequestIp(request);

  const payload = {
    username: `${brandContent.name} Inquiries`,
    avatar_url: `${brandContent.siteUrl}${brandContent.logoImage}`,
    allowed_mentions: { parse: [] as string[] },
    embeds: [
      {
        title: "Project inquiry",
        color: 0xffffff,
        description:
          `**Inquiry details**\n\n` +
          `**Name:** ${safeEmbedValue(validated.data.name)}\n` +
          `**Phone:** ${safeEmbedValue(validated.data.phone)}\n` +
          `**Email:** ${safeEmbedValue(validated.data.email)}\n\n` +
          `**Message**\n> ${safeEmbedValue(message).replace(/\n/g, "\n> ")}\n\n` +
          `**Source:** ${safeEmbedValue(pageUrl)}`,
        fields: [
          { name: "IST Time", value: safeEmbedValue(indiaTime), inline: true },
          { name: "IP Address", value: safeEmbedValue(requestIp), inline: true },
          { name: "Words", value: `${words}/${INQUIRY_WORD_LIMIT}`, inline: true },
        ],
        footer: {
          text: `${brandContent.name} inquiry routed from ${siteRoutes.inquiry}`,
        },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  let response: Response;

  try {
    response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Could not reach Discord webhook.",
      },
      { status: 502 },
    );
  }

  if (!response.ok) {
    let errorMessage = "Discord webhook request failed.";

    try {
      const data = (await response.json()) as DiscordWebhookResponse;
      if (data?.message) {
        errorMessage = data.message;
      }
    } catch {
      // Keep the generic error message.
    }

    return NextResponse.json(
      {
        ok: false,
        error: errorMessage,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
  });
}
