"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { heroModels } from "@/lib/images";
import { shopHref } from "@/lib/products";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const choices = ["Women", "Men"] as const;
type Choice = (typeof choices)[number];

// Left to right on wide screens, women and men alternating, with both African models in the middle.
// On phones the women form the top row and the men the bottom row.
// `model` is the position in heroModels: African, European, dark-haired Caucasian.
const lineup: { who: Choice; model: number; box: string }[] = [
  { who: "Women", model: 1, box: "left-0 top-0 sm:left-0" },
  { who: "Men", model: 2, box: "left-0 top-1/2 sm:left-[15.6%]" },
  { who: "Women", model: 0, box: "left-[30%] top-0 sm:left-[31.2%]" },
  { who: "Men", model: 0, box: "left-[30%] top-1/2 sm:left-[46.8%]" },
  { who: "Women", model: 2, box: "left-[60%] top-0 sm:left-[62.4%]" },
  { who: "Men", model: 1, box: "left-[60%] top-1/2 sm:left-[78%]" },
];

/** The whole first screen: the headline, a way into each collection, and all six models together. */
export function Hero() {
  // Pointing at either collection brings its three people forward.
  const [pointed, setPointed] = useState<Choice | null>(null);
  const point = (who: Choice) => ({
    onPointerEnter: () => setPointed(who),
    onPointerLeave: () => setPointed(null),
    onFocus: () => setPointed(who),
    onBlur: () => setPointed(null),
  });

  return (
    <MotionConfig reducedMotion="user">
      {/* Exactly the screen below the navigation bar, so nothing of it is scrolled away. */}
      <section className="relative isolate flex h-[calc(100svh-4rem-1px)] min-h-[34rem] flex-col overflow-hidden border-b bg-muted">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="px-4 pt-5 text-center sm:px-6">
          <p className="text-[0.65rem] uppercase tracking-[0.3em] sm:text-xs">One Agenda Global Market · Fragrances &amp; Personal Luxury</p>
          <h1 className="mt-2 text-3xl font-extralight leading-tight tracking-tighter sm:text-4xl lg:text-5xl">Discover Your Signature. Define Your Presence.</h1>
          <p className="mt-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground sm:text-xs">Timeless Elegance. Contemporary Expression. Unforgettable Impressions.</p>
          <div className="mt-4 flex justify-center gap-3">
            {choices.map((c) => (
              <Link key={c} href={shopHref("audience", c)} {...point(c)}
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-foreground bg-background px-4 py-2.5 text-xs uppercase tracking-widest sm:text-sm text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background focus-visible:bg-foreground focus-visible:text-background sm:px-7">
                Shop {c} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Multiplying drops each photo's pale backdrop into the page, and the soft edges join them with no frames. */}
        <div className="relative mx-auto mt-3 min-h-0 w-full max-w-7xl flex-1 mix-blend-multiply">
          {lineup.map(({ who, model, box }, i) => {
            const src = heroModels[who][model];
            return (
              <motion.div key={src} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 + i * 0.08, ease }}
                className={cn("absolute h-1/2 w-2/5 sm:top-0 sm:h-full sm:w-[22%]", box)}>
                {/* The photos repeat the two buttons above, so keyboards and screen readers skip them. */}
                <Link href={shopHref("audience", who)} {...point(who)} tabIndex={-1} aria-hidden="true"
                  className={cn("block h-full transition-opacity duration-500 [mask-image:linear-gradient(to_right,transparent,black_24%,black_76%,transparent)]", pointed && pointed !== who && "opacity-25")}>
                  <span className="relative block h-full [mask-image:linear-gradient(to_bottom,transparent,black_18%)]">
                    {src && <Image src={src} alt="" fill preload quality={90} sizes="(min-width: 1280px) 282px, (min-width: 640px) 22vw, 40vw" className="object-cover object-top" />}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </MotionConfig>
  );
}
