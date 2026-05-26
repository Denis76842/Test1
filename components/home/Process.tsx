import { processSteps } from "@/data/company";

export default function Process() {
  return (
    <section className="section bg-navy-900 text-white">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title text-white">Как мы работаем</h2>
          <p className="mt-3 text-navy-300">
            Прозрачный процесс от заявки до доставки — вы видите каждый этап.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {processSteps.map((s) => (
            <div key={s.step} className="relative rounded-2xl bg-navy-800 p-6">
              <span className="text-3xl font-extrabold text-amber-400">
                {s.step}
              </span>
              <h3 className="mt-3 text-base font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-navy-300">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
