import type { Product } from "@/data/products";

export type SortKey = "relevance" | "name" | "price_asc" | "price_desc";

export type Filters = {
  query?: string;
  category?: string;
  availability?: "all" | "in_stock" | "on_order";
  priced?: "all" | "priced" | "on_request";
  sort?: SortKey;
};

function normalize(s: string): string {
  return s.toLowerCase().replace(/[\s\-_]/g, "");
}

export function matchesQuery(product: Product, query: string): boolean {
  const q = normalize(query);
  if (!q) return true;
  const haystack = [
    product.name,
    product.cas ?? "",
    product.formula ?? "",
    ...(product.synonyms ?? []),
  ]
    .map(normalize)
    .join(" ");
  return haystack.includes(q);
}

export function filterProducts(
  products: Product[],
  filters: Filters
): Product[] {
  let result = products.filter((p) => {
    if (filters.query && !matchesQuery(p, filters.query)) return false;
    if (filters.category && p.category !== filters.category) return false;
    if (filters.availability && filters.availability !== "all") {
      const map = { in_stock: "in_stock", on_order: "on_order" } as const;
      if (p.availability !== map[filters.availability]) return false;
    }
    if (filters.priced && filters.priced !== "all") {
      const isPriced = p.price !== "on_request";
      if (filters.priced === "priced" && !isPriced) return false;
      if (filters.priced === "on_request" && isPriced) return false;
    }
    return true;
  });

  const sort = filters.sort ?? "relevance";
  const priceValue = (p: Product) =>
    p.price === "on_request" ? Number.POSITIVE_INFINITY : p.price;

  result = [...result].sort((a, b) => {
    switch (sort) {
      case "name":
        return a.name.localeCompare(b.name, "ru");
      case "price_asc":
        return priceValue(a) - priceValue(b);
      case "price_desc":
        return priceValue(b) - priceValue(a);
      default:
        return 0;
    }
  });

  return result;
}
