import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { contactDetails, socialLinks } from "@/lib/site-data";
import { ContactPresencePlayer } from "./contact-presence-player";
import { CopyDiscord } from "./copy-discord";

export function CtaSection() {
  return (
    <section id="contact" className="section-divider py-6 sm:py-8">
      <div className="section-shell grid items-center gap-4 md:grid-cols-2 md:gap-x-8 lg:gap-x-12 md:gap-y-3">
        <div>
          <p className="flex items-center gap-2 text-xs text-muted">
            <span className="size-2 rounded-full bg-[var(--mint)]" />
            {contactDetails.profile.status}
          </p>
          <h2 className="mt-2 font-display text-[clamp(.8rem,4vw,1.25rem)] leading-relaxed text-[var(--mint)] md:text-[clamp(1rem,2.05vw,1.25rem)]">
            {contactDetails.title}
          </h2>
        </div>
        <div className="grid min-w-0 divide-y divide-white/10 rounded-xl border border-white/15 bg-white/[.025] md:row-span-2 md:self-stretch md:auto-rows-fr">
          {contactDetails.methods.map(item => {
            const platform = socialLinks.find(link => link.label === item.label);
            if (!platform) return null;
            if (item.icon === "discord") {
              return (
                <div key={item.label} className="contact-card">
                  <CopyDiscord username={item.value.replace(/^@/, "")} icon={platform.icon} />
                </div>
              );
            }
            return (
              <div key={item.label} className="contact-card">
                <a href={platform.href} target="_blank" rel="noreferrer" className="contact-action">
                  <Image src={platform.icon} alt="" width={18} height={18} />
                  <span className="font-medium">{item.label}</span>
                  <span className="text-xs text-muted">{item.value}</span>
                  <ArrowUpRight size={15} className="ml-auto" />
                </a>
              </div>
            );
          })}
          {contactDetails.email && <div className="contact-card">
            <a href={`mailto:${contactDetails.email}`} className="contact-action">
              <Mail size={18} />
              <span className="font-medium">Email</span>
              <span className="text-xs text-muted">{contactDetails.email}</span>
              <ArrowUpRight size={15} className="ml-auto" />
            </a>
          </div>}
        </div>
        <ContactPresencePlayer />
      </div>
    </section>
  );
}
