"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { heroModels } from "@/lib/images";
import { shopHref } from "@/lib/products";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

// Each picture has spare backdrop above the head, so nothing reaches the top edge.
const panels = [
  { kicker: "For", label: "Women", href: shopHref("audience", "Women"), src: heroModels.Women[1], photo: "object-center", tone: "bg-background text-foreground", fade: "from-background" },
  { kicker: "Shop our", label: "Bestsellers", href: shopHref("collection", "Bestsellers"), src: heroModels.Women[0], photo: "object-center", tone: "bg-muted text-foreground", fade: "from-muted" },
  { kicker: "For", label: "Men", href: shopHref("audience", "Men"), src: heroModels.Men[2], photo: "object-center", tone: "bg-foreground text-background", fade: "from-foreground" },
];

/** The whole first screen: the headline, then three ways in. Side by side on wide screens, a slideshow on phones. */
export function Hero() {
  const track = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [held, setHeld] = useState(false);

  const show = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });

  // Moves on by itself on phones. It waits while a finger is on it, and stays still for people who ask for less motion.
  useEffect(() => {
    if (held || window.matchMedia("(min-width: 768px), (prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => show((slide + 1) % panels.length), 4000);
    return () => clearTimeout(timer);
  }, [slide, held]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Exactly the screen below the navigation bar, so nothing of it is scrolled away. */}
      <section className="flex h-[calc(100svh-4rem-1px)] min-h-[34rem] flex-col border-b bg-muted">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="px-4 py-4 text-center sm:px-6">
          <p className="text-[0.65rem] uppercase tracking-[0.3em] sm:text-xs">One Agenda Global Market · Fragrances &amp; Personal Luxury</p>
          <h1 className="mt-2 text-3xl font-extralight leading-tight tracking-tighter sm:text-4xl lg:text-5xl">Discover Your Signature. Define Your Presence.</h1>
          <p className="mt-2 text-[0.65rem] uppercase tracking-widest text-muted-foreground sm:text-xs">Timeless Elegance. Contemporary Expression. Unforgettable Impressions.</p>
        </motion.div>

        <div className="relative min-h-0 flex-1 border-t">
          <div ref={track} onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            onTouchStart={() => setHeld(true)} onTouchEnd={() => setHeld(false)} onTouchCancel={() => setHeld(false)}
            className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:overflow-hidden [&::-webkit-scrollbar]:hidden">
          {panels.map(({ kicker, label, href, src, photo, tone, fade }, i) => (
            <Link key={label} href={href} className={cn("group relative flex min-w-0 shrink-0 basis-full snap-center flex-col overflow-hidden md:shrink md:grow md:basis-0 transition-[flex-grow] duration-700 ease-out md:hover:flex-[1.35] md:focus-visible:flex-[1.35]", tone)}>
              <span className="relative block min-h-0 flex-1">
                {src && <Image src={src} alt="" fill preload quality={90} sizes="(min-width: 768px) 45vw, 100vw" className={cn("object-cover", photo)} />}
                <span className={cn("absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t to-transparent md:h-16", fade)} aria-hidden="true" />
              </span>
              <motion.span initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: i * 0.15, ease }}
                className="flex items-end justify-between gap-4 px-6 pb-4 pt-1 md:px-8 md:pb-6">
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.65rem] uppercase tracking-[0.3em] md:text-xs">{kicker}</span>
                  <span className="block text-4xl font-extralight tracking-tighter lg:text-5xl">{label}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 pb-2 text-sm uppercase tracking-widest">
                  Enter <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
              </motion.span>
            </Link>
          ))}
          </div>
          <div className="absolute inset-x-0 top-2 flex justify-center md:hidden">
            {panels.map(({ label }, i) => (
              <button key={label} type="button" onClick={() => show(i)} aria-label={`Show ${label}`} aria-current={i === slide} className="p-2">
                <span className={cn("block h-2 rounded-full bg-foreground transition-all duration-300", i === slide ? "w-6" : "w-2 opacity-40")} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
