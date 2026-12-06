import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this site collects about visitors, which is close to nothing.",
};

const UPDATED = "6 December 2026";

export default function Privacy() {
  return (
    <section className="max-w-xl pt-14 sm:pt-20">
      <p className="font-mono text-xs text-low">
        <span className="text-mid">$</span> cat privacy.md
      </p>
      <h1 className="mt-3 text-2xl font-medium tracking-tight">Privacy</h1>
      <p className="mt-2 font-mono text-[11px] text-low">Last updated {UPDATED}</p>

      <div className="mt-8 flex flex-col gap-6 text-[15px] leading-relaxed text-mid">
        <p>
          This site doesn&apos;t collect personal information. There are no accounts, forms, cookies, analytics or
          tracking scripts, and nothing is stored in your browser.
        </p>

        <div>
          <h2 className="mb-2 text-sm font-medium text-fg">Hosting</h2>
          <p>
            The site is hosted on{" "}
            <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer" className="text-fg underline underline-offset-4">
              Cloudflare
            </a>
            . Like any web host, Cloudflare processes basic request data, such as your IP address and browser type, to
            deliver pages and protect against abuse. I don&apos;t receive or keep those logs.
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-sm font-medium text-fg">Projects</h2>
          <p>
            Projects linked from here, such as those on subdomains, run separately. Where one collects anything, its own
            page says so. Links to other sites, including GitHub, are covered by those sites&apos; policies.
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-sm font-medium text-fg">Contact</h2>
          <p>
            Questions about this policy can go to me through{" "}
            <a href={site.links[0].href} target="_blank" rel="noreferrer" className="text-fg underline underline-offset-4">
              GitHub
            </a>
            . If this policy changes, the date above will change with it.
          </p>
        </div>
      </div>
    </section>
  );
}
