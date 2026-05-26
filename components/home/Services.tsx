import Icon from "@/components/Icon";
import { services } from "@/data/company";

export default function Services() {
  return (
    <section className="section bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Услуги ВЭД под ключ</h2>
          <p className="mt-3 text-navy-600">
            Полное сопровождение внешнеэкономической деятельности — вам не нужно
            разбираться в логистике и таможне.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-2xl border border-navy-100 bg-gradient-to-b from-navy-50 to-white p-6"
            >
              <span className="absolute right-5 top-5 text-3xl font-extrabold text-navy-100">
                0{i + 1}
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm text-navy-600">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
