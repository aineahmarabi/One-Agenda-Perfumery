"use client";

import { startTransition, useActionState } from "react";
import type { FormState } from "@/lib/actions";

/** Runs a server action without clearing what the person typed when there's an error. */
export function useSubmit(action: (state: FormState, data: FormData) => Promise<FormState>) {
  const [state, run, pending] = useActionState(action, {});
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => run(data));
  };
  return { state, pending, onSubmit };
}
