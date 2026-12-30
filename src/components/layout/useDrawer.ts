import { useEffect, useRef } from "react";

/** While a side panel is open: keep focus and scrolling inside it, and close on Escape. */
export function useDrawer(open: boolean, onClose: () => void) {
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const behind = Array.from(document.querySelectorAll<HTMLElement>("nav, main, footer"));
    behind.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open, onClose]);
  return closeButton;
}
