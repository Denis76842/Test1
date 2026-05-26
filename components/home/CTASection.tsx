import { Phone, Mail } from "lucide-react";
import QuoteForm from "@/components/forms/QuoteForm";
import { company } from "@/data/company";

export default function CTASection() {
  return (
    <section id="cta" className="section bg-navy-900 text-white">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="section-title text-white">
            Рассчитаем поставку под вашу задачу
          </h2>
          <p className="mt-4 text-navy-200">
            Оставьте заявку — менеджер ВЭД подберёт производителя, рассчитает
            стоимость с логистикой и таможней и пришлёт коммерческое предложение.
          </p>
          <div className="mt-8 flex flex-col gap-4">
            <a
              href={`tel:${company.phoneRaw}`}
              className="flex items-center gap-3 text-lg font-bold"
            >
              <Phone className="h-5 w-5 text-amber-400" />
              {company.phone}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-3 text-navy-200 hover:text-amber-400"
            >
              <Mail className="h-5 w-5 text-amber-400" />
              {company.email}
            </a>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 text-navy-900 shadow-card sm:p-8">
          <h3 className="text-lg font-bold">Получить коммерческое предложение</h3>
          <p className="mt-1 text-sm text-navy-500">
            Ответим в рабочее время: {company.schedule}
          </p>
          <div className="mt-5">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
