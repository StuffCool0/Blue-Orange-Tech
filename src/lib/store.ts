import { PrismaClient, Prisma } from "@prisma/client";
import type { Enquiry, Quote, Ticket, QuoteItem } from "@/types";

/* ------------------------------------------------------------------ */
/*  PostgreSQL data store (Prisma).                                    */
/*  The connection string comes from DATABASE_URL in .env — the local  */
/*  dev database runs via docker-compose.yml (`npm run db:up`).        */
/*                                                                     */
/*  Everything else in the app talks to these functions only, so the   */
/*  storage backend stays swappable in one place.                      */
/* ------------------------------------------------------------------ */

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

/* ------------------------------ Enquiries -------------------------- */

export async function addEnquiry(
  data: Omit<Enquiry, "id" | "createdAt" | "source">
): Promise<Enquiry> {
  const row = await prisma.enquiry.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      company: data.company ?? null,
      service: data.service ?? null,
      message: data.message,
    },
  });
  return { ...row, createdAt: row.createdAt.toISOString(), source: "contact" };
}

export async function listEnquiries(): Promise<Enquiry[]> {
  const rows = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } });
  return rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
    source: "contact",
  }));
}

/* ------------------------------- Tickets --------------------------- */

export async function addTicket(
  data: Omit<Ticket, "id" | "createdAt" | "status">
): Promise<Ticket> {
  const row = await prisma.ticket.create({ data });
  return { ...row, createdAt: row.createdAt.toISOString(), status: "open" };
}

export async function listTickets(): Promise<Ticket[]> {
  const rows = await prisma.ticket.findMany({ orderBy: { createdAt: "desc" } });
  return rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
    status: "open",
  }));
}

/* -------------------------------- Quotes --------------------------- */

export async function addQuote(
  data: Omit<Quote, "id" | "createdAt" | "status">
): Promise<Quote> {
  const row = await prisma.quote.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      company: data.company ?? null,
      message: data.message ?? null,
      items: data.items as unknown as Prisma.InputJsonValue,
    },
  });
  return {
    ...row,
    createdAt: row.createdAt.toISOString(),
    items: row.items as QuoteItem[],
    status: "new",
  };
}

export async function listQuotes(): Promise<Quote[]> {
  const rows = await prisma.quote.findMany({ orderBy: { createdAt: "desc" } });
  return rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
    items: row.items as QuoteItem[],
    status: "new",
  }));
}
