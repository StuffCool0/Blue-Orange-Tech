import { stats } from "@/config/site";
import { container } from "@/components/ui";

export default function StatsBand() {
  return (
    <section className="border-y border-navy-800 bg-navy-950">
      <div className={`${container} grid grid-cols-2 gap-8 py-12 text-center lg:grid-cols-4`}>
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
                {s.value}
              </span>
            </p>
            <p className="mt-1.5 text-sm text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
