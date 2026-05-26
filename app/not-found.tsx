import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-28 text-center">
      <p className="text-6xl font-extrabold text-amber-500">404</p>
      <h1 className="mt-4 text-2xl font-bold text-navy-900">
        Страница не найдена
      </h1>
      <p className="mt-2 text-navy-600">
        Возможно, страница была перемещена. Вернитесь на главную или откройте
        каталог.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-secondary">
          На главную
        </Link>
        <Link href="/catalog" className="btn-primary">
          В каталог
        </Link>
      </div>
    </div>
  );
}
