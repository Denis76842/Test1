import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import HeroSearch from "./HeroSearch";

const points = [
  "Прямые контракты с заводами Азии",
  "Таможня и документы РФ под ключ",
  "Возврат НДС 100% и страхование груза",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-navy-400/10 blur-3xl" />

      <div className="container-page relative py-20 sm:py-28">
        <div className="max-w-3xl">
          <span className="badge bg-white/10 text-amber-300">
            Оптовые поставки из Китая, Кореи и Юго-Восточной Азии
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Прямые поставки химии, сырья и оборудования{" "}
            <span className="text-amber-400">из Азии в Россию</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-navy-200">
            Подбираем и проверяем производителя, везём, растаможиваем и оформляем
            документы. Полный цикл ВЭД под ключ — вы получаете товар на склад с
            гарантией качества и возвратом НДС.
          </p>

          <div className="mt-8">
            <HeroSearch />
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/catalog" className="btn-primary">
              Открыть каталог
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#cta" className="btn-outline border-white/30 bg-white/5 text-white hover:bg-white/10">
              Получить КП
            </Link>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-navy-100">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
