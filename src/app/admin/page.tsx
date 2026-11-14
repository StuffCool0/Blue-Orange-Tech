import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AlertTriangle, FileText, Inbox, LifeBuoy } from "lucide-react";
import { isAdmin } from "@/lib/admin-auth";
import { listEnquiries, listQuotes, listTickets } from "@/lib/store";
import { LogoutButton } from "@/components/site/admin-forms";
import { Logo, container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

function fmt(iso: string) {
  return new Date(iso).toLocaleString("en-AU", { dateStyle: "medium", timeStyle: "short" });
}

const priorityStyles: Record<string, string> = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-amber-100 text-amber-700",
  Medium: "bg-blue-100 text-blue-700",
  Low: "bg-slate-100 text-slate-600",
};

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");

  const [enquiries, tickets, quotes] = await Promise.all([
    listEnquiries(),
    listTickets(),
    listQuotes(),
  ]);
  const highPriority = tickets.filter((t) => t.priority === "High" || t.priority === "Critical").length;

  const statCards = [
    { icon: FileText, label: "Quote requests", value: quotes.length },
    { icon: Inbox, label: "Contact enquiries", value: enquiries.length },
    { icon: LifeBuoy, label: "Support tickets", value: tickets.length },
    { icon: AlertTriangle, label: "High priority tickets", value: highPriority },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 pt-24">
      <div className={container}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">
              Enquiries and support tickets submitted through the website.
            </p>
          </div>
          <LogoutButton />
        </div>

        <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50 px-5 py-4 text-sm text-sky-800">
          <strong>PostgreSQL</strong> — submissions are stored in the Prisma/Postgres database
          (docker-compose). Browse the data with <code>npm run db:studio</code>.
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((c) => (
            <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <c.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-2xl font-bold text-navy-900">{c.value}</p>
                <p className="text-xs text-slate-500">{c.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quote requests */}
        <section className="mt-10">
          <h2 className="text-lg font-bold text-navy-900">Quote requests</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {quotes.length === 0 ? (
              <p className="px-6 py-10 text-center text-sm text-slate-500">
                No quote requests yet — submissions from the products quote flow will appear here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Received</th>
                      <th className="px-5 py-3 font-semibold">Requester</th>
                      <th className="px-5 py-3 font-semibold">Products</th>
                      <th className="px-5 py-3 font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {quotes.map((q) => (
                      <tr key={q.id} className="align-top">
                        <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">{fmt(q.createdAt)}</td>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-navy-900">{q.name}</p>
                          {q.company ? <p className="text-xs text-slate-500">{q.company}</p> : null}
                          <p className="text-xs"><a className="text-brand-600 hover:underline" href={`mailto:${q.email}`}>{q.email}</a></p>
                          {q.phone ? <p className="text-xs text-slate-500">{q.phone}</p> : null}
                        </td>
                        <td className="max-w-xs px-5 py-4">
                          <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">
                            {q.items.length} product{q.items.length === 1 ? "" : "s"}
                          </span>
                          <details className="mt-2">
                            <summary className="cursor-pointer text-xs text-slate-500 marker:text-slate-400">View list</summary>
                            <ul className="mt-2 space-y-1">
                              {q.items.map((it) => (
                                <li key={it.id} className="text-xs text-slate-600">
                                  • {it.name} <span className="text-slate-400">({it.category})</span>
                                </li>
                              ))}
                            </ul>
                          </details>
                        </td>
                        <td className="max-w-sm px-5 py-4 text-xs text-slate-600">
                          {q.message ? (
                            <details>
                              <summary className="cursor-pointer marker:text-slate-400">
                                {q.message.length > 80 ? `${q.message.slice(0, 80)}…` : q.message}
                              </summary>
                              <p className="mt-2 whitespace-pre-wrap">{q.message}</p>
                            </details>
                          ) : (
                            "—"
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Enquiries */}
        <section className="mt-10">
          <h2 className="text-lg font-bold text-navy-900">Contact enquiries</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {enquiries.length === 0 ? (
              <p className="px-6 py-10 text-center text-sm text-slate-500">
                No enquiries yet — submissions from the website contact form will appear here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Received</th>
                      <th className="px-5 py-3 font-semibold">Name</th>
                      <th className="px-5 py-3 font-semibold">Contact</th>
                      <th className="px-5 py-3 font-semibold">Service</th>
                      <th className="px-5 py-3 font-semibold">Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enquiries.map((e) => (
                      <tr key={e.id} className="align-top">
                        <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">{fmt(e.createdAt)}</td>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-navy-900">{e.name}</p>
                          {e.company ? <p className="text-xs text-slate-500">{e.company}</p> : null}
                        </td>
                        <td className="px-5 py-4 text-xs">
                          <p><a className="text-brand-600 hover:underline" href={`mailto:${e.email}`}>{e.email}</a></p>
                          {e.phone ? <p className="mt-0.5 text-slate-500">{e.phone}</p> : null}
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-600">{e.service || "—"}</td>
                        <td className="max-w-sm px-5 py-4">
                          <details>
                            <summary className="cursor-pointer text-slate-600 marker:text-slate-400">
                              {e.message.length > 80 ? `${e.message.slice(0, 80)}…` : e.message}
                            </summary>
                            <p className="mt-2 whitespace-pre-wrap text-slate-600">{e.message}</p>
                          </details>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Tickets */}
        <section className="mt-10">
          <h2 className="text-lg font-bold text-navy-900">Support tickets</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {tickets.length === 0 ? (
              <p className="px-6 py-10 text-center text-sm text-slate-500">
                No tickets yet — requests from the support page will appear here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Logged</th>
                      <th className="px-5 py-3 font-semibold">Reporter</th>
                      <th className="px-5 py-3 font-semibold">Category</th>
                      <th className="px-5 py-3 font-semibold">Priority</th>
                      <th className="px-5 py-3 font-semibold">Issue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tickets.map((t) => (
                      <tr key={t.id} className="align-top">
                        <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">{fmt(t.createdAt)}</td>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-navy-900">{t.name}</p>
                          <p className="text-xs"><a className="text-brand-600 hover:underline" href={`mailto:${t.email}`}>{t.email}</a></p>
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-600">{t.category}</td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[t.priority] ?? "bg-slate-100 text-slate-600"}`}>
                            {t.priority}
                          </span>
                        </td>
                        <td className="max-w-sm px-5 py-4">
                          <p className="font-medium text-navy-900">{t.subject}</p>
                          <details className="mt-1">
                            <summary className="cursor-pointer text-xs text-slate-500 marker:text-slate-400">Details</summary>
                            <p className="mt-2 whitespace-pre-wrap text-slate-600">{t.description}</p>
                          </details>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        <div className="mt-12 flex items-center justify-center opacity-40">
          <Logo />
        </div>
      </div>
    </div>
  );
}
