import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="25 Регион — на главную">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-lg font-extrabold text-navy-900">
        25
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-lg font-extrabold tracking-tight ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          РЕГИОН
        </span>
        <span
          className={`text-[11px] font-medium ${
            light ? "text-navy-200" : "text-navy-400"
          }`}
        >
          поставки из Азии
        </span>
      </span>
    </Link>
  );
}
