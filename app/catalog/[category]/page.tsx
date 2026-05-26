import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CatalogBrowser from "@/components/catalog/CatalogBrowser";
import Icon from "@/components/Icon";
import { categories, categoryBySlug } from "@/data/categories";
import { productsByCategory } from "@/data/products";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  const category = categoryBySlug(params.category);
  if (!category) return { title: "Категория не найдена" };
  return {
    title: `${category.name} — купить оптом`,
    description: category.description,
  };
}

export default function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const category = categoryBySlug(params.category);
  if (!category) notFound();

  const items = productsByCategory(category.slug);

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[
          { label: "Главная", href: "/" },
          { label: "Каталог", href: "/catalog" },
          { label: category.name },
        ]}
      />

      <div className="mt-6 flex items-start gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${category.gradient} text-white`}
        >
          <Icon name={category.icon} className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-2 max-w-3xl text-navy-600">{category.description}</p>
        </div>
      </div>

      <div className="mt-10">
        <Suspense fallback={<p className="text-navy-500">Загрузка…</p>}>
          <CatalogBrowser products={items} />
        </Suspense>
      </div>
    </div>
  );
}
