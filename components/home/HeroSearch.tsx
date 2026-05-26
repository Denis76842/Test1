"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = q.trim();
    router.push(trimmed ? `/catalog?q=${encodeURIComponent(trimmed)}` : "/catalog");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl items-center gap-2 rounded-xl bg-white p-2 shadow-card"
    >
      <Search className="ml-2 h-5 w-5 shrink-0 text-navy-400" />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Найти товар: название, CAS, формула…"
        className="min-w-0 flex-1 bg-transparent py-2 text-sm text-navy-900 outline-none"
      />
      <button type="submit" className="btn-primary shrink-0 px-4 py-2">
        Найти
      </button>
    </form>
  );
}
