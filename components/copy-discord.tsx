"use client";

import { Check, Copy } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function CopyDiscord({ username, icon, iconOnly = false }: { username: string; icon: string; iconOnly?: boolean }) {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(username);
      setStatus("Copied");
    } catch {
      setStatus("Discord: @" + username);
    }
  }

  return (
    <button type="button" onClick={copy} aria-label={iconOnly ? "Copy Discord username" : `Discord @${username}, copy username`}
      title="Copy Discord username"
      className={iconOnly
        ? "relative grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-white/10"
        : "contact-action relative cursor-pointer"}>
      {iconOnly ? (
        status === "Copied" ? <Check size={16} className="text-[var(--mint)]" /> :
          <Image src={icon} alt="" width={16} height={16} />
      ) : <>
      <Image src={icon} alt="" width={18} height={18} />
      <span className="font-medium">Discord</span>
      <span className="text-xs text-muted">@{username}</span>
      <span className="ml-auto text-[var(--mint)]">
        {status === "Copied" ? <Check size={16} /> : <Copy size={16} />}
      </span>
      </>}
      <span role="status" className="absolute right-0 bottom-full z-10 whitespace-nowrap rounded-md bg-emerald-100 px-2 py-1 text-xs text-black empty:hidden">
        {status}
      </span>
    </button>
  );
}
