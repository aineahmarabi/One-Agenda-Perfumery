"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

/** The search icon stretches into a text box; its neighbours slide over to make room. */
export function SearchBar({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");

  const close = () => {
    setQuery("");
    onOpenChange(false);
    trigger.current?.focus();
  };

  return (
    <motion.form
      layout
      role="search"
      transition={{ duration: 0.5, ease }}
      className={`flex items-center rounded-xl border transition-colors ${open ? "border-foreground/60 px-3 py-1.5" : "border-transparent"}`}
      onSubmit={(e) => {
        e.preventDefault();
        if (!query.trim()) return input.current?.focus();
        router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
        close();
      }}
      onKeyDown={(e) => e.key === "Escape" && close()}
      // Leaving an empty box folds it away again.
      onBlur={(e) => !query && !e.currentTarget.contains(e.relatedTarget) && onOpenChange(false)}
    >
      <button
        ref={trigger}
        type={open ? "submit" : "button"}
        aria-label={open ? "Search" : "Open search"}
        aria-expanded={open}
        onClick={(e) => {
          if (open) return;
          e.preventDefault();
          onOpenChange(true);
          input.current?.focus();
        }}
      >
        <Search className="h-5 w-5" />
      </button>
      <motion.div initial={false} animate={{ width: open ? "auto" : 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
        <div className="flex items-center gap-2 pl-2">
          <input ref={input} value={query} onChange={(e) => setQuery(e.target.value)} tabIndex={open ? 0 : -1} aria-label="Search the shop" placeholder="Search…" enterKeyHint="search"
            className="w-28 bg-transparent text-base outline-none sm:w-48 lg:w-56" />
          <button type="button" onClick={close} tabIndex={open ? 0 : -1} aria-label="Close search"><X className="h-4 w-4" /></button>
        </div>
      </motion.div>
    </motion.form>
  );
}
