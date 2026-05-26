import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import Stats from "@/components/home/Stats";
import Icon from "@/components/Icon";
import { company, advantages, services, sourceCountries } from "@/data/company";

export const metadata: Metadata = {
  title: "О компании",
  description:
    "«25 Регион» — более 10 лет на рынке ВЭД. Прямые поставки химии, сырья и оборудования от производителей Азии с полным таможенным оформлением.",
};

const guarantees = [
  "Своевременная отправка товара с завода",
  "Страхование груза на всём пути следования",
  "Полное таможенное оформление",
  "Отслеживание груза в реальном времени",
  "Документы и сертификаты соответствия РФ",
  "Возврат НДС 100%",
];

export default function AboutPage() {
  return (
    <div>
      <div className="bg-navy-900 text-white">
        <div className="container-page py-14">
          <Breadcrumbs
            items={[{ label: "Главная", href: "/" }, { label: "О компании" }]}
          />
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            О компании «25 Регион»
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-navy-200">
            Более {company.yearsOnMarket} лет занимаемся прямыми оптовыми
            поставками химии, сырья и оборудования из Азии. Представляем
            производителей {sourceCountries.join(", ")} и обеспечиваем полный
            цикл ВЭД — от поиска завода до доставки на ваш склад.
          </p>
        </div>
      </div>

      <Stats />

      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Чем мы занимаемся</h2>
            <p className="mt-4 text-navy-600">
              Поставляем буровое оборудование, строительную технику, а также
              промышленную, сельскохозяйственную и буровую химию. Работаем
              напрямую с заводами без посредников — это лучшая цена и контроль
              качества на каждом этапе.
            </p>
            <p className="mt-4 text-navy-600">
              Берём на себя весь комплекс внешнеэкономической деятельности: поиск
              и проверку производителя, контроль сделки, логистику, таможенное
              оформление и сопровождение документов.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="card p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-white">
                  <Icon name={s.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-navy-900">{s.title}</h3>
                <p className="mt-1 text-sm text-navy-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy-50">
        <div className="container-page">
          <h2 className="section-title text-center">Наши преимущества</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <div key={a.title} className="card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <Icon name={a.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-navy-900">{a.title}</h3>
                <p className="mt-2 text-sm text-navy-600">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="section-title">Гарантии для клиента</h2>
            <p className="mt-4 text-navy-600">
              Мы отвечаем за каждый этап сделки и обеспечиваем юридическую
              чистоту поставки.
            </p>
            <ul className="mt-6 space-y-3">
              {guarantees.map((g) => (
                <li key={g} className="flex items-start gap-3 text-navy-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-navy-900 p-8 text-white">
            <h3 className="text-xl font-bold">Готовы рассчитать поставку?</h3>
            <p className="mt-2 text-navy-200">
              Откройте каталог или оставьте заявку — подберём товар и пришлём
              коммерческое предложение.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/catalog" className="btn-primary">
                Открыть каталог
              </Link>
              <Link href="/contacts" className="btn-outline border-white/30 bg-white/5 text-white hover:bg-white/10">
                Связаться с нами
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
