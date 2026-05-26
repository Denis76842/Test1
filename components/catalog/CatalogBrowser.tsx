"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/data/products";
import { filterProducts, type Filters, type SortKey } from "@/lib/search";
import ProductCard from "./ProductCard";

const PER_PAGE = 12;

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "По умолчанию" },
  { value: "name", label: "По названию" },
  { value: "price_asc", label: "Цена: по возрастанию" },
  { value: "price_desc", label: "Цена: по убыванию" },
];

export default function CatalogBrowser({
  products,
}: {
  products: Product[];
}) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [availability, setAvailability] =
    useState<Filters["availability"]>("all");
  const [priced, setPriced] = useState<Filters["priced"]>("all");
  const [sort, setSort] = useState<SortKey>("relevance");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(
    () => filterProducts(products, { query, availability, priced, sort }),
    [products, query, availability, priced, sort]
  );

  useEffect(() => {
    setPage(1);
  }, [query, availability, priced, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pageItems = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const hasActiveFilters =
    availability !== "all" || priced !== "all" || query !== "";

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по названию, CAS-номеру или формуле…"
            className="w-full rounded-lg border border-navy-200 py-3 pl-11 pr-4 text-sm text-navy-900 outline-none focus:border-navy-400 focus:ring-2 focus:ring-navy-200"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="rounded-lg border border-navy-200 px-3 py-3 text-sm font-medium text-navy-800 outline-none focus:border-navy-400"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          className="btn-outline sm:w-auto"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Фильтры
        </button>
      </div>

      {showFilters && (
        <div className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-navy-100 bg-navy-50 p-4">
          <label className="flex flex-col gap-1 text-xs font-semibold text-navy-600">
            Наличие
            <select
              value={availability}
              onChange={(e) =>
                setAvailability(e.target.value as Filters["availability"])
              }
              className="rounded-lg border border-navy-200 px-3 py-2 text-sm font-medium text-navy-800"
            >
              <option value="all">Любое</option>
              <option value="in_stock">В наличии</option>
              <option value="on_order">Под заказ</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-navy-600">
            Цена
            <select
              value={priced}
              onChange={(e) =>
                setPriced(e.target.value as Filters["priced"])
              }
              className="rounded-lg border border-navy-200 px-3 py-2 text-sm font-medium text-navy-800"
            >
              <option value="all">Любая</option>
              <option value="priced">С ценой</option>
              <option value="on_request">По запросу</option>
            </select>
          </label>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setAvailability("all");
                setPriced("all");
              }}
              className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-700"
            >
              <X className="h-4 w-4" />
              Сбросить
            </button>
          )}
        </div>
      )}

      <p className="mb-4 text-sm text-navy-500">
        Найдено позиций: <span className="font-semibold text-navy-800">{filtered.length}</span>
      </p>

      {pageItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-navy-200 bg-navy-50 p-10 text-center">
          <p className="text-navy-600">
            Ничего не найдено. Уточните запрос или{" "}
            <a href="/contacts" className="font-semibold text-amber-600">
              отправьте заявку
            </a>{" "}
            — подберём под вашу спецификацию.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {pageItems.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setPage(n);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`h-10 w-10 rounded-lg text-sm font-semibold transition-colors ${
                n === page
                  ? "bg-navy-800 text-white"
                  : "border border-navy-200 text-navy-700 hover:bg-navy-50"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
