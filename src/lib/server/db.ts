import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { catalog } from "@/lib/catalog";
import type { Product } from "@/lib/products";

export const DATA_DIR = path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
export const ORDER_STATUSES = ["New", "Confirmed", "Dispatched", "Delivered", "Cancelled"] as const;

export interface Order {
  id: number;
  createdAt: string;
  status: (typeof ORDER_STATUSES)[number];
  name: string;
  phone: string;
  email: string;
  location: string;
  instructions: string;
  payment: string;
  termsAccepted?: string;
  lines: { name: string; size: string; quantity: number; price: number }[];
  total: number;
}

export interface Message {
  id: number;
  createdAt: string;
  handled: boolean;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

const store = globalThis as unknown as { shopDb?: DatabaseSync };

/** Vercel keeps no files, so the hosted site is front end only until a database is added. */
export const HAS_STORAGE = !process.env.VERCEL;

/** Adds the client's product list once, so anything deleted later stays deleted. */
function seed(shop: DatabaseSync) {
  if ((shop.prepare("PRAGMA user_version").get() as { user_version: number }).user_version) return;
  const insert = shop.prepare("INSERT OR IGNORE INTO products (slug, data) VALUES (?, ?)");
  // Listing shows newest first, so insert in reverse to keep the client's order.
  for (const p of [...catalog].reverse()) insert.run(p.slug, JSON.stringify(p));
  shop.exec("PRAGMA user_version = 1");
}

/** Opened on first use, so building the site never touches the database. */
function db() {
  if (!store.shopDb) {
    mkdirSync(UPLOAD_DIR, { recursive: true });
    store.shopDb = new DatabaseSync(path.join(DATA_DIR, "shop.db"));
    store.shopDb.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS products (slug TEXT PRIMARY KEY, data TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
      CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY, data TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'New', created_at TEXT DEFAULT CURRENT_TIMESTAMP);
      CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, data TEXT NOT NULL, handled INTEGER NOT NULL DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
    `);
    seed(store.shopDb);
  }
  return store.shopDb;
}

type Row = Record<string, string | number>;
const rows = (sql: string, ...args: (string | number)[]) => (HAS_STORAGE ? (db().prepare(sql).all(...args) as Row[]) : []);
const run = (sql: string, ...args: (string | number)[]) => db().prepare(sql).run(...args);

export const listProducts = (): Product[] =>
  !HAS_STORAGE ? catalog : rows("SELECT data FROM products ORDER BY created_at DESC, rowid DESC").map((r) => JSON.parse(r.data as string));
export const getProduct = (slug: string): Product | undefined =>
  !HAS_STORAGE ? catalog.find((p) => p.slug === slug) : rows("SELECT data FROM products WHERE slug = ?", slug).map((r) => JSON.parse(r.data as string))[0];
export const saveProduct = (p: Product) =>
  run("INSERT INTO products (slug, data) VALUES (?, ?) ON CONFLICT(slug) DO UPDATE SET data = excluded.data", p.slug, JSON.stringify(p));
export const removeProduct = (slug: string) => run("DELETE FROM products WHERE slug = ?", slug);

export const addOrder = (order: Omit<Order, "id" | "createdAt" | "status">) =>
  Number(run("INSERT INTO orders (data) VALUES (?)", JSON.stringify(order)).lastInsertRowid);
export const listOrders = (): Order[] =>
  rows("SELECT * FROM orders ORDER BY id DESC").map((r) => ({ ...JSON.parse(r.data as string), id: r.id, status: r.status, createdAt: r.created_at }));
export const setOrderStatus = (id: number, status: string) => run("UPDATE orders SET status = ? WHERE id = ?", status, id);

export const addMessage = (m: Omit<Message, "id" | "createdAt" | "handled">) =>
  run("INSERT INTO messages (data) VALUES (?)", JSON.stringify(m));
export const listMessages = (): Message[] =>
  rows("SELECT * FROM messages ORDER BY id DESC").map((r) => ({ ...JSON.parse(r.data as string), id: r.id, handled: !!r.handled, createdAt: r.created_at }));
export const setMessageHandled = (id: number, handled: boolean) => run("UPDATE messages SET handled = ? WHERE id = ?", handled ? 1 : 0, id);
