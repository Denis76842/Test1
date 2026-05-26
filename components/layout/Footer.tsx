import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { company } from "@/data/company";
import { categories } from "@/data/categories";
import { whatsappLink } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="mt-auto bg-navy-900 text-navy-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-navy-300">
            {company.description}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">
            Каталог
          </h3>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 8).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/catalog/${c.slug}`}
                  className="text-navy-300 transition-colors hover:text-amber-400"
                >
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/catalog"
                className="font-semibold text-amber-400 hover:text-amber-300"
              >
                Весь каталог →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">
            Компания
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="text-navy-300 hover:text-amber-400">
                О компании
              </Link>
            </li>
            <li>
              <Link href="/exhibitions" className="text-navy-300 hover:text-amber-400">
                Выставки
              </Link>
            </li>
            <li>
              <Link href="/contacts" className="text-navy-300 hover:text-amber-400">
                Контакты
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">
            Контакты
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <a href={`tel:${company.phoneRaw}`} className="hover:text-amber-400">
                {company.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <a href={`mailto:${company.email}`} className="hover:text-amber-400">
                {company.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400"
              >
                WhatsApp
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span className="text-navy-300">{company.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span className="text-navy-300">{company.schedule}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-navy-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. Все права защищены.
          </p>
          <p>
            ОГРН {company.ogrn} · ИНН {company.inn}
          </p>
        </div>
      </div>
    </footer>
  );
}
