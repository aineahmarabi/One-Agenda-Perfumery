"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CategoryArt } from "@/components/ui/CategoryArt";
import { Reveal } from "@/components/ui/Reveal";
import { categoryImages } from "@/lib/images";
import { categories, shopHref } from "@/lib/products";
import { cn } from "@/lib/utils";

export function CategoryIndex() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-center gap-6">
          <h2 className="text-3xl font-light tracking-tighter sm:text-5xl">The index</h2>
          <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" aria-hidden="true" />
        </Reveal>

        <Reveal className="mt-12">
          <ul className="flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
            {categories.map((c, i) => {
              const image = categoryImages[c];
              return (
                <li key={c} className="h-72 min-w-0 transition-[flex-grow] duration-700 ease-out focus-within:flex-[2.5] hover:flex-[2.5] lg:h-auto lg:flex-1">
                  <motion.div initial="rest" animate="rest" whileHover="hover" whileFocus="hover" whileTap={{ scale: 0.99 }} className="h-full">
                    <Link
                      href={shopHref("category", c)}
                      className={cn("group relative flex h-full flex-col justify-end overflow-hidden rounded-2xl p-6", image ? "bg-muted text-background" : "bg-gradient-to-b from-background via-muted to-gold-light text-foreground")}
                    >
                      {image ? (
                        <>
                          <Image src={image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                          <span className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-transparent via-50% to-transparent" aria-hidden="true" />
                        </>
                      ) : (
                        <CategoryArt category={c} className="absolute inset-x-0 top-6 mx-auto h-3/5 w-full" />
                      )}
                      <span className="relative text-sm tabular-nums">0{i + 1}</span>
                      <span className="relative flex items-end justify-between gap-4">
                        <span className="text-3xl font-light tracking-tighter">{c}</span>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-current transition-colors duration-200 group-hover:bg-background group-hover:text-foreground">
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </span>
                    </Link>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
