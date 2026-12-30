import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "oagm-admin";
const HOURS = 12;

const hash = (value: string) => createHash("sha256").update(value).digest();
const same = (a: string, b: string) => timingSafeEqual(hash(a), hash(b));

function sign(expires: string) {
  const { SESSION_SECRET, ADMIN_PASSWORD } = process.env;
  if (!SESSION_SECRET || !ADMIN_PASSWORD) return null;
  // The password is part of the key, so changing it signs everyone out.
  return createHmac("sha256", SESSION_SECRET + ADMIN_PASSWORD).update(expires).digest("hex");
}

export async function isAdmin() {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  const expected = sign(expires);
  return !!signature && !!expected && same(signature, expected) && Number(expires) > Date.now();
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function startSession(password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  const expires = String(Date.now() + HOURS * 3_600_000);
  const signature = sign(expires);
  if (!expected || !signature || !same(password, expected)) return false;
  (await cookies()).set(COOKIE, `${expires}.${signature}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: (await headers()).get("x-forwarded-proto") === "https",
    path: "/",
    maxAge: HOURS * 3600,
  });
  return true;
}

export const endSession = async () => (await cookies()).delete(COOKIE);
