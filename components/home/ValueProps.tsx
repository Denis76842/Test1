import Icon from "@/components/Icon";
import { advantages } from "@/data/company";

export default function ValueProps() {
  return (
    <section className="section bg-navy-50">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Почему выбирают «25 Регион»</h2>
          <p className="mt-3 text-navy-600">
            Берём на себя весь путь товара — от поиска завода до доставки на ваш
            склад с полным пакетом документов.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((a) => (
            <div key={a.title} className="card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Icon name={a.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-navy-900">{a.title}</h3>
              <p className="mt-2 text-sm text-navy-600">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
