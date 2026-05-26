import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Хлебные крошки" className="flex flex-wrap items-center gap-1 text-sm text-navy-500">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          {item.href ? (
            <Link href={item.href} className="hover:text-amber-600">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-navy-800">{item.label}</span>
          )}
          {i < items.length - 1 && (
            <ChevronRight className="h-4 w-4 text-navy-300" />
          )}
        </span>
      ))}
    </nav>
  );
}
