import type { Metadata } from "next";
import { Calendar, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { exhibitions } from "@/data/company";

export const metadata: Metadata = {
  title: "Выставки",
  description:
    "Отраслевые выставки, на которых участвует «25 Регион». Приходите обсудить прямые поставки химии и оборудования из Азии.",
};

export default function ExhibitionsPage() {
  const sorted = [...exhibitions].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[{ label: "Главная", href: "/" }, { label: "Выставки" }]}
      />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
        Выставки
      </h1>
      <p className="mt-3 max-w-2xl text-navy-600">
        Участвуем в ключевых отраслевых выставках. Приходите познакомиться лично
        и обсудить условия прямых поставок из Азии.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {sorted.map((e) => (
          <div key={e.title} className="card p-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge bg-amber-100 px-3 py-1 text-amber-700">
                <Calendar className="mr-1 h-3.5 w-3.5" />
                {e.dateLabel}
              </span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-navy-900">{e.title}</h2>
            <p className="mt-1 flex items-center gap-2 text-sm text-navy-500">
              <MapPin className="h-4 w-4" />
              {e.city}
            </p>
            <p className="mt-3 text-sm text-navy-600">{e.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
