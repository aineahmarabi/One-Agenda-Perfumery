"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { audienceImages } from "@/lib/images";
import { shopHref } from "@/lib/products";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const halves = [
  { label: "Women" as const, tone: "bg-background text-foreground", fade: "bg-gradient-to-t from-background via-background/30 via-40%" },
  { label: "Men" as const, tone: "bg-foreground text-background", fade: "bg-gradient-to-r from-foreground/80" },
];

/** The first choice a shopper makes is the whole first screen. */
export function Hero() {
  return (
    <section className="flex min-h-[30rem] md:min-h-[max(32rem,calc(100svh-24rem))] flex-col border-y md:flex-row">
      <h2 className="sr-only">Shop for women or men</h2>
      {halves.map(({ label, tone, fade }, i) => (
        <Link key={label} href={shopHref("audience", label)} className={cn("group relative flex min-h-80 flex-1 overflow-hidden transition-[flex-grow] duration-700 ease-out hover:flex-[1.6] focus-visible:flex-[1.6]", tone)}>
          {audienceImages[label] && (
            <>
              <Image src={audienceImages[label]} alt="" fill priority sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-[75%_20%] transition-transform duration-700 group-hover:scale-105" />
              <span className={cn("absolute inset-0 to-transparent", fade)} aria-hidden="true" />
            </>
          )}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: i * 0.15, ease }} className="relative flex flex-1 flex-col justify-between gap-8 p-6 sm:p-12">
            <p className="text-xs uppercase tracking-[0.3em]">For</p>
            <div>
              <p className="text-6xl font-extralight tracking-tighter lg:text-8xl">{label}</p>
              <p className="mt-6 flex items-center gap-2 text-sm uppercase tracking-widest">
                Enter <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </p>
            </div>
          </motion.div>
        </Link>
      ))}
    </section>
  );
}
