import { Suspense } from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CategoryCard from "@/components/catalog/CategoryCard";
import CatalogBrowser from "@/components/catalog/CatalogBrowser";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Каталог — химия, сырьё и оборудование оптом",
  description:
    "Каталог поставок из Азии: промышленная и буровая химия, агрохимия, катализаторы, оборудование и арматура. Поиск по названию, CAS-номеру и формуле.",
};

export default function CatalogPage() {
  return (
    <div className="container-page py-10">
      <Breadcrumbs items={[{ label: "Главная", href: "/" }, { label: "Каталог" }]} />

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
        Каталог
      </h1>
      <p className="mt-3 max-w-2xl text-navy-600">
        Более тысячи позиций по 18 направлениям. Не нашли нужный товар? Подберём
        под вашу спецификацию или CAS-номер — оставьте заявку.
      </p>

      <div className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-navy-900">Категории</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} />
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h2 className="mb-6 text-lg font-bold text-navy-900">Все товары</h2>
        <Suspense fallback={<p className="text-navy-500">Загрузка…</p>}>
          <CatalogBrowser products={products} />
        </Suspense>
      </div>
    </div>
  );
}
