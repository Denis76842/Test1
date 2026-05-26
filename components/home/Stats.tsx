import { stats } from "@/data/company";

export default function Stats() {
  return (
    <section className="border-b border-navy-100 bg-white">
      <div className="container-page grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 text-sm text-navy-500">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
