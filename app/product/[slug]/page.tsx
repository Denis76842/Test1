import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle, Phone, ShieldCheck, Truck, FileCheck2 } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ProductCard from "@/components/catalog/ProductCard";
import QuoteForm from "@/components/forms/QuoteForm";
import Icon from "@/components/Icon";
import {
  products,
  productBySlug,
  productsByCategory,
} from "@/data/products";
import { categoryBySlug } from "@/data/categories";
import { company } from "@/data/company";
import {
  formatPrice,
  availabilityLabel,
  productWhatsappLink,
} from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = productBySlug(params.slug);
  if (!product) return { title: "Товар не найден" };
  return {
    title: product.name,
    description: product.description,
  };
}

const guarantees = [
  { icon: ShieldCheck, text: "Контроль качества и проверка производителя" },
  { icon: Truck, text: "Доставка контейнерами со страхованием груза" },
  { icon: FileCheck2, text: "Документы и сертификаты по законодательству РФ" },
];

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = productBySlug(params.slug);
  if (!product) notFound();

  const category = categoryBySlug(product.category);
  const related = productsByCategory(product.category)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);
  const inStock = product.availability === "in_stock";

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[
          { label: "Главная", href: "/" },
          { label: "Каталог", href: "/catalog" },
          ...(category
            ? [{ label: category.name, href: `/catalog/${category.slug}` }]
            : []),
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div
          className={`flex h-72 items-center justify-center rounded-2xl bg-gradient-to-br ${
            category?.gradient ?? "from-navy-500 to-navy-700"
          }`}
        >
          <Icon
            name={category?.icon ?? "Package"}
            className="h-28 w-28 text-white/90"
          />
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            <span
              className={`badge ${
                inStock
                  ? "bg-green-100 text-green-700"
                  : "bg-navy-100 text-navy-600"
              }`}
            >
              {availabilityLabel(product)}
            </span>
            {category && (
              <span className="badge bg-navy-100 text-navy-600">
                {category.name}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900">
            {product.name}
          </h1>
          <p className="mt-3 text-navy-600">{product.description}</p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {product.cas && (
              <Row label="CAS-номер" value={product.cas} />
            )}
            {product.formula && (
              <Row label="Формула" value={product.formula} mono />
            )}
            {product.synonyms && (
              <Row label="Синонимы" value={product.synonyms.join(", ")} />
            )}
            <Row label="Упаковка" value={product.packaging} />
            {product.specs?.map((s) => (
              <Row key={s.label} label={s.label} value={s.value} />
            ))}
          </dl>

          <div className="mt-6 rounded-2xl border border-navy-100 bg-navy-50 p-5">
            <p className="text-2xl font-extrabold text-navy-900">
              {formatPrice(product)}
            </p>
            <p className="mt-1 text-sm text-navy-500">
              Минимальная партия и сроки — по запросу. Цена зависит от объёма.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={productWhatsappLink(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" />
                Запросить цену
              </a>
              <a href={`tel:${company.phoneRaw}`} className="btn-outline">
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
            </div>
          </div>

          <ul className="mt-6 space-y-2">
            {guarantees.map((g) => (
              <li key={g.text} className="flex items-center gap-3 text-sm text-navy-700">
                <g.icon className="h-5 w-5 shrink-0 text-amber-600" />
                {g.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
          <h2 className="text-xl font-bold text-navy-900">
            Запросить КП на «{product.name}»
          </h2>
          <p className="mt-1 text-sm text-navy-500">
            Укажите контакты — рассчитаем стоимость с доставкой и таможней.
          </p>
          <div className="mt-5">
            <QuoteForm defaultMessage={`Интересует: ${product.name}${product.cas ? ` (CAS ${product.cas})` : ""}`} />
          </div>
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-navy-900">Похожие товары</h2>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="border-b border-navy-100 pb-2">
      <dt className="text-xs text-navy-400">{label}</dt>
      <dd className={`mt-0.5 font-medium text-navy-900 ${mono ? "font-mono" : ""}`}>
        {value}
      </dd>
    </div>
  );
}
