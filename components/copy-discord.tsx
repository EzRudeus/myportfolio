"use client";

import { Check, Copy } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export function CopyDiscord({ username, icon }: { username: string; icon: string }) {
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
      setStatus("Select @" + username);
    }
  }

  return (
    <button type="button" onClick={copy} aria-label="Copy Discord username"
      title="Copy Discord username"
      className="contact-action relative cursor-pointer">
      <Image src={icon} alt="" width={18} height={18} />
      <span className="font-medium">Discord</span>
      <span className="text-xs text-muted">@{username}</span>
      <span className="ml-auto text-[var(--mint)]">
        {status === "Copied" ? <Check size={16} /> : <Copy size={16} />}
      </span>
      <span role="status" className="absolute right-0 bottom-full whitespace-nowrap rounded-md bg-emerald-100 px-2 py-1 text-xs text-black empty:hidden">
        {status}
      </span>
    </button>
  );
}
