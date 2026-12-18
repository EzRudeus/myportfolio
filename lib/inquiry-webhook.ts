export function getWebhookUrl() {
  const value = process.env.DISCORD_WEBHOOK_URL?.trim() ?? "";
  return isDiscordWebhookUrl(value) ? value : "";
}

function isDiscordWebhookUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (url.hostname === "discord.com" || url.hostname === "discordapp.com") &&
      url.pathname.startsWith("/api/webhooks/")
    );
  } catch {
    return false;
  }
}
