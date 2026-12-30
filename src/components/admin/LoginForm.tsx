"use client";

import { motion } from "framer-motion";
import { field, primary } from "@/components/forms/styles";
import { useSubmit } from "@/components/forms/useSubmit";
import { login } from "@/lib/admin-actions";

export function LoginForm() {
  const { state, pending, onSubmit } = useSubmit(login);
  return (
    <motion.form initial={{ y: 24 }} animate={{ y: 0 }} onSubmit={onSubmit} className="w-full max-w-sm space-y-4 rounded-2xl border p-8">
      <h1 className="text-sm uppercase tracking-[0.3em]">One Agenda Admin</h1>
      <label className="block text-sm">Password<input name="password" type="password" autoComplete="current-password" required autoFocus className={field} /></label>
      {state.error && <p role="alert" className="text-sm font-medium">{state.error}</p>}
      <button disabled={pending} className={`${primary} w-full`}>{pending ? "Signing in…" : "Sign in"}</button>
    </motion.form>
  );
}
