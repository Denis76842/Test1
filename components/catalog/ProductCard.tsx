import Link from "next/link";
import type { Product } from "@/data/products";
import { categoryBySlug } from "@/data/categories";
import Icon from "@/components/Icon";
import { formatPrice, availabilityLabel } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const category = categoryBySlug(product.category);
  const inStock = product.availability === "in_stock";

  return (
    <Link
      href={`/product/${product.slug}`}
      className="card group flex flex-col overflow-hidden hover:shadow-cardHover"
    >
      <div
        className={`flex h-32 items-center justify-center bg-gradient-to-br ${
          category?.gradient ?? "from-navy-500 to-navy-700"
        }`}
      >
        <Icon name={category?.icon ?? "Package"} className="h-12 w-12 text-white/90" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap gap-1.5">
          <span
            className={`badge ${
              inStock
                ? "bg-green-100 text-green-700"
                : "bg-navy-100 text-navy-600"
            }`}
          >
            {availabilityLabel(product)}
          </span>
          {product.cas && (
            <span className="badge bg-amber-100 text-amber-700">
              CAS {product.cas}
            </span>
          )}
        </div>
        <h3 className="text-sm font-bold leading-snug text-navy-900 group-hover:text-amber-600">
          {product.name}
        </h3>
        {product.formula && (
          <p className="mt-1 font-mono text-xs text-navy-400">{product.formula}</p>
        )}
        <p className="mt-3 flex-1 text-xs text-navy-500">{product.packaging}</p>
        <p className="mt-3 text-sm font-bold text-navy-900">
          {formatPrice(product)}
        </p>
      </div>
    </Link>
  );
}
