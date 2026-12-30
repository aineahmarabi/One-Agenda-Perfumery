"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, House } from "lucide-react";

const button = "inline-flex items-center gap-2 rounded-xl border px-4 py-1.5 text-sm transition-colors hover:border-foreground";

export function PageNav({ home = "/", label = "Home" }: { home?: string; label?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  if (pathname === home) return null;

  return (
    <motion.div initial={{ x: -16 }} animate={{ x: 0 }} className="relative z-10 mx-auto flex max-w-7xl gap-2 px-4 pt-4 sm:px-6 lg:px-8">
      {/* Someone who landed here directly has nothing to go back to, so go home instead. */}
      <button type="button" onClick={() => (window.history.length > 1 ? router.back() : router.push(home))} className={button}>
        <ArrowLeft className="h-4 w-4" />Go back
      </button>
      <Link href={home} className={button}><House className="h-4 w-4" />{label}</Link>
    </motion.div>
  );
}
