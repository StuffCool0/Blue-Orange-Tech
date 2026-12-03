import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { Enquiry, Quote, Ticket, QuoteItem } from "@/types";

/* ------------------------------------------------------------------ */
/*  Cloudflare D1 data store (SQLite).                                 */
/*  The `DB` binding is declared in wrangler.jsonc and the tables are  */
/*  created from db/schema.sql. Everything else in the app talks to    */
/*  these functions only, so the storage backend stays in one place.   */
/* ------------------------------------------------------------------ */

type D1Result<T> = {
  results?: T[];
  success: boolean;
};

type D1PreparedStatement = {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<D1Result<T>>;
  run(): Promise<unknown>;
};

type D1Database = {
  prepare(query: string): D1PreparedStatement;
};

type DbEnv = { DB: D1Database };

async function db(): Promise<D1Database> {
  const { env } = await getCloudflareContext({ async: true });
  const database = (env as unknown as Partial<DbEnv>).DB;
  if (!database) {
    throw new Error(
      "Cloudflare D1 binding `DB` is missing. Check the d1_databases entry in wrangler.jsonc."
    );
  }
  return database;
}

const now = () => new Date().toISOString();
const newId = () => crypto.randomUUID();

/* ------------------------------ Enquiries -------------------------- */

type EnquiryRow = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  message: string;
  source: string;
};

function toEnquiry(row: EnquiryRow): Enquiry {
  return {
    id: row.id,
    createdAt: row.createdAt,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    service: row.service,
    message: row.message,
    source: "contact",
  };
}

export async function addEnquiry(
  data: Omit<Enquiry, "id" | "createdAt" | "source">
): Promise<Enquiry> {
  const id = newId();
  const createdAt = now();

  await (await db())
    .prepare(
      `INSERT INTO enquiries (id, createdAt, name, email, phone, company, service, message, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'contact')`
    )
    .bind(
      id,
      createdAt,
      data.name,
      data.email,
      data.phone ?? null,
      data.company ?? null,
      data.service ?? null,
      data.message
    )
    .run();

  return {
    id,
    createdAt,
    name: data.name,
    email: data.email,
    phone: data.phone ?? null,
    company: data.company ?? null,
    service: data.service ?? null,
    message: data.message,
    source: "contact",
  };
}

export async function listEnquiries(): Promise<Enquiry[]> {
  const { results } = await (await db())
    .prepare("SELECT * FROM enquiries ORDER BY createdAt DESC")
    .all<EnquiryRow>();
  return (results ?? []).map(toEnquiry);
}

/* ------------------------------- Tickets --------------------------- */

type TicketRow = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  category: string;
  priority: string;
  subject: string;
  description: string;
  status: string;
};

function toTicket(row: TicketRow): Ticket {
  return {
    id: row.id,
    createdAt: row.createdAt,
    name: row.name,
    email: row.email,
    category: row.category,
    priority: row.priority,
    subject: row.subject,
    description: row.description,
    status: "open",
  };
}

export async function addTicket(
  data: Omit<Ticket, "id" | "createdAt" | "status">
): Promise<Ticket> {
  const id = newId();
  const createdAt = now();

  await (await db())
    .prepare(
      `INSERT INTO tickets (id, createdAt, name, email, category, priority, subject, description, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open')`
    )
    .bind(
      id,
      createdAt,
      data.name,
      data.email,
      data.category,
      data.priority,
      data.subject,
      data.description
    )
    .run();

  return {
    id,
    createdAt,
    name: data.name,
    email: data.email,
    category: data.category,
    priority: data.priority,
    subject: data.subject,
    description: data.description,
    status: "open",
  };
}

export async function listTickets(): Promise<Ticket[]> {
  const { results } = await (await db())
    .prepare("SELECT * FROM tickets ORDER BY createdAt DESC")
    .all<TicketRow>();
  return (results ?? []).map(toTicket);
}

/* -------------------------------- Quotes --------------------------- */

type QuoteRow = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string | null;
  items: string;
  status: string;
};

function parseItems(value: string): QuoteItem[] {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as QuoteItem[]) : [];
  } catch {
    return [];
  }
}

function toQuote(row: QuoteRow): Quote {
  return {
    id: row.id,
    createdAt: row.createdAt,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    message: row.message,
    items: parseItems(row.items),
    status: "new",
  };
}

export async function addQuote(
  data: Omit<Quote, "id" | "createdAt" | "status">
): Promise<Quote> {
  const id = newId();
  const createdAt = now();

  await (await db())
    .prepare(
      `INSERT INTO quotes (id, createdAt, name, email, phone, company, message, items, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new')`
    )
    .bind(
      id,
      createdAt,
      data.name,
      data.email,
      data.phone ?? null,
      data.company ?? null,
      data.message ?? null,
      JSON.stringify(data.items)
    )
    .run();

  return {
    id,
    createdAt,
    name: data.name,
    email: data.email,
    phone: data.phone ?? null,
    company: data.company ?? null,
    message: data.message ?? null,
    items: data.items,
    status: "new",
  };
}

export async function listQuotes(): Promise<Quote[]> {
  const { results } = await (await db())
    .prepare("SELECT * FROM quotes ORDER BY createdAt DESC")
    .all<QuoteRow>();
  return (results ?? []).map(toQuote);
}
