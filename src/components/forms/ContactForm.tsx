"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { sendMessage } from "@/lib/actions";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";
import { primary } from "./styles";
import { useSubmit } from "./useSubmit";

const rules = {
  name: (v: string) => (v ? "" : "Please enter your name."),
  email: (v: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter an email like name@example.com."),
  message: (v: string) => (v ? "" : "Please write your message."),
};
type Name = keyof typeof rules;

const input = "mt-2 w-full rounded-xl border border-foreground/60 bg-background px-4 py-3 text-base";

export function ContactForm() {
  const { state, pending, onSubmit } = useSubmit(sendMessage);
  const [errors, setErrors] = useState<Partial<Record<Name, string>>>({});
  const phone = contact["Telephone/WhatsApp"];
  const email = contact.Email;

  if (state.done)
    return (
      <div role="status" className="mt-12 rounded-2xl border border-foreground p-8">
        <p className="text-2xl">{state.done}</p>
        <p className="mt-2 text-muted-foreground">Our team will read it and reply to the email address you gave.</p>
      </div>
    );

  const check = (name: Name, value: string) => {
    const error = rules[name](value.trim());
    setErrors((current) => ({ ...current, [name]: error }));
    return error;
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = (Object.keys(rules) as Name[]).filter((n) => check(n, (form.elements.namedItem(n) as HTMLInputElement).value));
    if (invalid.length) (form.elements.namedItem(invalid[0]) as HTMLInputElement).focus();
    else onSubmit(e);
  };

  const props = (name: Name) => ({
    id: name,
    name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: cn(input, errors[name] && "border-2 border-foreground"),
    // Check when leaving a field, then clear the message as soon as it's fixed.
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => e.target.value && check(name, e.target.value),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => errors[name] && check(name, e.target.value),
  });
  const error = (name: Name) => errors[name] && <p id={`${name}-error`} className="mt-1 text-sm font-medium">{errors[name]}</p>;

  return (
    <Reveal>
      <form onSubmit={submit} noValidate className="mt-12 max-w-xl space-y-6">
        <h2 className="text-3xl font-light">Send us a message</h2>
        <div>
          <label htmlFor="name" className="text-sm">Full name</label>
          <input {...props("name")} autoComplete="name" maxLength={200} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm">Email address</label>
          <input {...props("email")} type="email" autoComplete="email" maxLength={200} placeholder="name@example.com" />
          {error("email")}
        </div>
        <label className="block text-sm">What is it about?
          <select name="topic" className={input}>
            {["Product enquiry", "Order assistance", "Corporate, bulk or distribution", "Something else"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <div>
          <label htmlFor="message" className="text-sm">Message</label>
          <textarea {...props("message")} rows={5} maxLength={3000} />
          {error("message")}
        </div>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <div>
          {state.error && <p role="alert" className="mb-4 text-sm font-medium">{state.error}</p>}
          <button disabled={pending} className={`${primary} w-full sm:w-auto`}>{pending ? "Sending…" : "Send message"}</button>
          <p className="mt-4 text-sm text-muted-foreground">We use your details only to reply to you. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
          {(email || phone) && (
            <p className="mt-1 text-sm text-muted-foreground">
              Prefer to talk? {email && <a className="underline" href={`mailto:${email}`}>{email}</a>} {phone && <a className="underline" href={`tel:${phone}`}>{phone}</a>}
            </p>
          )}
        </div>
      </form>
    </Reveal>
  );
}
