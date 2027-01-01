"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { heroModels } from "@/lib/images";
import { shopHref } from "@/lib/products";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const choices = ["Women", "Men"] as const;

// African, European, dark-haired Caucasian: the African model stands in front, in the middle.
const places = [
  { model: 1, box: "left-0", order: 0.12 },
  { model: 0, box: "left-[27%] z-10 sm:left-[33%]", order: 0 },
  { model: 2, box: "right-0", order: 0.24 },
];

/** The whole first screen, laid out like a magazine cover: one giant word with three people standing into it, and a switch for who they are. */
export function Hero() {
  const [choice, setChoice] = useState<(typeof choices)[number]>("Women");

  return (
    <MotionConfig reducedMotion="user">
      {/* Exactly the screen below the navigation bar, so nothing of it is scrolled away. */}
      <section className="relative isolate flex h-[calc(100svh-4rem-1px)] min-h-[32rem] flex-col overflow-hidden border-b bg-background">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="px-4 pt-5 text-center sm:px-6">
          <p className="text-[0.65rem] uppercase tracking-[0.3em] sm:text-xs">One Agenda Global Market · Fragrances &amp; Personal Luxury</p>
          <h1 className="mt-2 text-3xl font-extralight leading-tight tracking-tighter sm:text-4xl lg:text-5xl">Discover Your Signature. Define Your Presence.</h1>
          <p className="mt-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground sm:text-xs">Timeless Elegance. Contemporary Expression. Unforgettable Impressions.</p>
        </motion.div>

        <div className="relative mt-2 min-h-0 flex-1">

        <AnimatePresence mode="wait">
          <motion.p key={choice} aria-hidden="true" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }} transition={{ duration: 0.5, ease }}
            className="absolute inset-x-0 top-0 select-none text-center text-[min(25vw,26svh)] font-extralight uppercase leading-none tracking-tighter text-foreground">
            {choice}
          </motion.p>
        </AnimatePresence>

        {/* Multiplying lets the word show through each photo's pale backdrop, so the people appear to stand in front of it. */}
        <Link href={shopHref("audience", choice)} aria-label={`Shop fragrances for ${choice.toLowerCase()}`} className="absolute inset-x-0 bottom-0 top-[14%] mx-auto block max-w-7xl mix-blend-multiply">
          {places.map(({ model, box, order }) => (
            <div key={model} className={cn("absolute inset-y-0 w-[46%] [mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)] sm:w-[34%]", box)}>
              <div className="relative h-full [mask-image:linear-gradient(to_bottom,transparent,black_22%)]">
                <AnimatePresence initial={false}>
                  <motion.span key={choice} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, delay: order, ease }} className="absolute inset-0">
                    {heroModels[choice][model] && (
                      <Image src={heroModels[choice][model]} alt="" fill preload={choice === "Women"} quality={90} sizes="(min-width: 1280px) 440px, 46vw" className="object-cover object-top" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          ))}
        </Link>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 pb-4 sm:px-8">
          <div className="pointer-events-auto mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
            <div className="flex rounded-full border border-primary bg-background p-1" role="group" aria-label="Show fragrances for">
              {choices.map((c) => (
                <button key={c} type="button" onClick={() => setChoice(c)} aria-pressed={c === choice} className="relative rounded-full px-6 py-2 text-sm uppercase tracking-[0.25em]">
                  {c === choice && <motion.span layoutId="hero-choice" transition={{ duration: 0.5, ease }} className="absolute inset-0 rounded-full bg-primary" />}
                  <span className={cn("relative", c === choice && "text-background")}>{c}</span>
                </button>
              ))}
            </div>
            <Link href={shopHref("audience", choice)} className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm uppercase tracking-widest text-background">
              Shop {choice} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        </div>
      </section>
    </MotionConfig>
  );
}
