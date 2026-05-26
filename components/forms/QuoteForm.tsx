"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { whatsappLink } from "@/lib/format";

export default function QuoteForm({
  defaultMessage = "",
  compact = false,
}: {
  defaultMessage?: string;
  compact?: boolean;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState(defaultMessage);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Укажите ваше имя");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Укажите корректный телефон");
      return;
    }
    setError("");
    const text = `Заявка с сайта.\nИмя: ${name}\nТелефон: ${phone}${
      comment ? `\nКомментарий: ${comment}` : ""
    }`;
    setWaUrl(whatsappLink(text));
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-green-50 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-green-600" />
        <div>
          <h3 className="text-lg font-bold text-navy-900">Заявка принята!</h3>
          <p className="mt-1 text-sm text-navy-600">
            Мы свяжемся с вами в рабочее время. Чтобы ускорить ответ — напишите нам
            в WhatsApp.
          </p>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Открыть WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-3"}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ваше имя"
          className="rounded-lg border border-navy-200 px-4 py-3 text-sm text-navy-900 outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-200"
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Телефон"
          className="rounded-lg border border-navy-200 px-4 py-3 text-sm text-navy-900 outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-200"
        />
      </div>
      {!compact && (
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Что вас интересует? Товар, объём, CAS-номер…"
          rows={3}
          className="rounded-lg border border-navy-200 px-4 py-3 text-sm text-navy-900 outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-200"
        />
      )}
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      <button type="submit" className="btn-primary">
        <Send className="h-4 w-4" />
        Отправить заявку
      </button>
      <p className="text-xs text-navy-400">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
      </p>
    </form>
  );
}
