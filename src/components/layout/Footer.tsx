import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { infoLinks, legalLinks, shopLinks } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="border-t px-4 pb-12 pt-16 sm:px-6 lg:px-8 max-md:[body:has([data-buybar])_&]:pb-36">
      <Reveal className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-3">
        <div>
          <p className="uppercase tracking-[0.3em]">One Agenda Global Market</p>
          <p className="mt-2 text-sm text-muted-foreground">Fragrances &amp; Personal Luxury</p>
        </div>
        {[shopLinks, infoLinks].map((links, i) => (
          <ul key={i} className="space-y-2 text-sm">
            {links.map(([label, href]) => <li key={label}><Link href={href} className="hover:underline">{label}</Link></li>)}
          </ul>
        ))}
      </Reveal>
      <ul className="mx-auto mt-12 flex max-w-7xl flex-wrap gap-x-6 gap-y-2 text-sm">
        {legalLinks.map(([label, href]) => <li key={label}><Link href={href} className="underline underline-offset-4">{label}</Link></li>)}
      </ul>
      <div className="mx-auto mt-6 flex max-w-7xl flex-col items-center gap-4 border-t pt-8 text-center text-sm text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
        <p>© {new Date().getFullYear()} One Agenda Global Market. All rights reserved.</p>
        <a href="https://marabimadeit.co.ke" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-foreground underline underline-offset-4">
          MarabiMadeIt
          <span className="relative inline-flex" aria-hidden="true">
            <ArrowUpRight className="h-4 w-4 motion-safe:group-hover:animate-tap motion-safe:group-focus-visible:animate-tap" />
            <svg viewBox="0 0 12 12" className="pointer-events-none absolute -right-2 -top-2 hidden h-3 w-3 motion-safe:group-hover:block motion-safe:group-focus-visible:block" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
              {["M3 7V1", "M4 8l6-6", "M5 9h6"].map((d) => (
                <path key={d} d={d} pathLength={10} strokeDasharray="4 20" className="animate-streak" />
              ))}
            </svg>
          </span>
        </a>
      </div>
    </footer>
  );
}
