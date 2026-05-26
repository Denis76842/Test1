"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle, Search } from "lucide-react";
import Logo from "./Logo";
import { company } from "@/data/company";
import { whatsappLink } from "@/lib/format";

const navLinks = [
  { href: "/catalog", label: "Каталог" },
  { href: "/about", label: "О компании" },
  { href: "/exhibitions", label: "Выставки" },
  { href: "/contacts", label: "Контакты" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50 hover:text-navy-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/catalog"
            aria-label="Поиск по каталогу"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy-200 text-navy-700 transition-colors hover:bg-navy-50"
          >
            <Search className="h-5 w-5" />
          </Link>
          <a
            href={`tel:${company.phoneRaw}`}
            className="flex items-center gap-2 text-sm font-bold text-navy-900"
          >
            <Phone className="h-4 w-4 text-amber-600" />
            {company.phone}
          </a>
          <a
            href={whatsappLink("Здравствуйте! У меня вопрос по поставке.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle className="h-4 w-4" />
            Получить КП
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Меню"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy-200 text-navy-800 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-100 bg-white lg:hidden">
          <nav className="container-page flex flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-navy-800 hover:bg-navy-50"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 border-t border-navy-100 pt-4">
              <a
                href={`tel:${company.phoneRaw}`}
                className="flex items-center gap-2 px-3 text-base font-bold text-navy-900"
              >
                <Phone className="h-5 w-5 text-amber-600" />
                {company.phone}
              </a>
              <a
                href={whatsappLink("Здравствуйте! У меня вопрос по поставке.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mx-3"
              >
                <MessageCircle className="h-4 w-4" />
                Получить КП
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
