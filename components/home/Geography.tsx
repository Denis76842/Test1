import { ArrowRight } from "lucide-react";
import { sourceCountries, destinationCountries } from "@/data/company";

export default function Geography() {
  return (
    <section className="section bg-navy-50">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">География поставок</h2>
          <p className="mt-3 text-navy-600">
            Работаем с производителями Азии и доставляем по всему ЕАЭС.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <div className="card p-6">
            <h3 className="text-sm font-bold uppercase tracking-wide text-navy-400">
              Производители
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {sourceCountries.map((c) => (
                <span
                  key={c}
                  className="badge bg-navy-100 px-3 py-1.5 text-sm text-navy-800"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-navy-900">
              <ArrowRight className="h-7 w-7" />
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-sm font-bold uppercase tracking-wide text-navy-400">
              Доставка
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {destinationCountries.map((c) => (
                <span
                  key={c}
                  className="badge bg-amber-100 px-3 py-1.5 text-sm text-amber-700"
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-navy-600">
              Морем, автотранспортом и ж/д — вагонами и контейнерами, со
              страхованием и отслеживанием груза.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
