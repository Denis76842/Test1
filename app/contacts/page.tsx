import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, Building2 } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import QuoteForm from "@/components/forms/QuoteForm";
import { company } from "@/data/company";
import { whatsappLink } from "@/lib/format";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Свяжитесь с «25 Регион»: телефон, email, WhatsApp и адрес. Поможем с подбором и поставкой химии и оборудования из Азии.",
};

export default function ContactsPage() {
  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[{ label: "Главная", href: "/" }, { label: "Контакты" }]}
      />
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
        Контакты
      </h1>
      <p className="mt-3 max-w-2xl text-navy-600">
        Ответим в рабочее время и поможем подобрать товар под вашу задачу.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <ContactRow icon={Phone} label="Телефон">
            <a href={`tel:${company.phoneRaw}`} className="hover:text-amber-600">
              {company.phone}
            </a>
          </ContactRow>
          <ContactRow icon={MessageCircle} label="WhatsApp">
            <a
              href={whatsappLink("Здравствуйте! У меня вопрос по поставке.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-600"
            >
              Написать в WhatsApp
            </a>
          </ContactRow>
          <ContactRow icon={Mail} label="Email">
            <a href={`mailto:${company.email}`} className="hover:text-amber-600">
              {company.email}
            </a>
          </ContactRow>
          <ContactRow icon={MapPin} label="Адрес">
            {company.address}
          </ContactRow>
          <ContactRow icon={Clock} label="Режим работы">
            {company.schedule}
          </ContactRow>
          <ContactRow icon={Building2} label="Реквизиты">
            {company.legalName} · ОГРН {company.ogrn} · ИНН {company.inn}
          </ContactRow>
        </div>

        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-xl font-bold text-navy-900">Оставить заявку</h2>
          <p className="mt-1 text-sm text-navy-500">
            Опишите задачу — менеджер ВЭД свяжется с вами и пришлёт КП.
          </p>
          <div className="mt-5">
            <QuoteForm />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactRow({
  icon: IconCmp,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-navy-100 bg-white p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
        <IconCmp className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-navy-400">
          {label}
        </div>
        <div className="mt-0.5 font-medium text-navy-900">{children}</div>
      </div>
    </div>
  );
}
