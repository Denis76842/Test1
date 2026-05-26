import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import ValueProps from "@/components/home/ValueProps";
import Services from "@/components/home/Services";
import Process from "@/components/home/Process";
import Geography from "@/components/home/Geography";
import FAQ from "@/components/home/FAQ";
import CTASection from "@/components/home/CTASection";
import CategoryCard from "@/components/catalog/CategoryCard";
import ProductCard from "@/components/catalog/ProductCard";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

const featured = products.filter((p) => p.price !== "on_request").slice(0, 8);

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />

      <section className="section bg-white">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">Каталог по направлениям</h2>
              <p className="mt-3 max-w-2xl text-navy-600">
                18 категорий химии, сырья и оборудования. Поиск по названию,
                CAS-номеру и формуле — подберём даже то, чего нет в каталоге.
              </p>
            </div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1 font-semibold text-amber-600 hover:text-amber-700"
            >
              Весь каталог
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      <ValueProps />
      <Services />
      <Process />
      <Geography />

      <section className="section bg-white">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-title">Популярные позиции</h2>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-1 font-semibold text-amber-600 hover:text-amber-700"
            >
              Смотреть все
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <CTASection />
    </>
  );
}
