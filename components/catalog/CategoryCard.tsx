import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Icon from "@/components/Icon";
import type { Category } from "@/data/categories";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/catalog/${category.slug}`}
      className="card group flex flex-col p-5 hover:shadow-cardHover"
    >
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradient} text-white`}
      >
        <Icon name={category.icon} className="h-6 w-6" />
      </div>
      <h3 className="text-base font-bold text-navy-900">{category.name}</h3>
      <p className="mt-1 flex-1 text-sm text-navy-500">{category.short}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-600 transition-transform group-hover:translate-x-0.5">
        Смотреть
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
