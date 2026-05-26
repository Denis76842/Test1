import { company } from "@/data/company";
import type { Product } from "@/data/products";

export function formatPrice(product: Product): string {
  if (product.price === "on_request") return "Цена по запросу";
  const value = new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(product.price);
  return product.unit ? `${value} / ${product.unit}` : value;
}

export function availabilityLabel(product: Product): string {
  return product.availability === "in_stock" ? "В наличии" : "Под заказ";
}

export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${company.whatsapp}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function productWhatsappLink(product: Product): string {
  const cas = product.cas ? ` (CAS ${product.cas})` : "";
  return whatsappLink(
    `Здравствуйте! Интересует «${product.name}»${cas}. Подскажите цену и условия поставки.`
  );
}

export function mailtoLink(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set("subject", subject);
  if (body) params.set("body", body);
  return `mailto:${company.email}?${params.toString()}`;
}
