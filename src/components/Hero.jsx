import Reveal from "./Reveal";

const tags = ["HTML", "CSS", "JavaScript", "Brauzer", "Server"];

export default function Hero() {
  return (
    <section id="bosh" className="relative overflow-hidden py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_320px_at_15%_10%,rgba(37,99,235,0.14),transparent_70%),radial-gradient(520px_300px_at_90%_30%,rgba(245,158,11,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Boshlovchilar uchun qo'llanma
          </span>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            <span className="text-blue-600 dark:text-blue-400">Web sahifa</span>{" "}
            nima?
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Web sahifa — bu brauzerda ochib ko'radigan, matn, rasm va tugmalardan
            tashkil topgan raqamli hujjat. Uni har kuni ishlatasiz, endi esa
            ichida nima borligini bilib oling.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#nima"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              O'rganishni boshlash
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-transparent px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200"
            >
              Jonli muharrirni sinash
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="rotate-[-1.5deg] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-4 py-3 dark:border-slate-700 dark:bg-slate-700/50">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-2 rounded-md border border-slate-200 bg-white px-3 py-0.5 text-xs text-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400">
                sizning-saytingiz.uz
              </span>
            </div>
            <div className="bg-gradient-to-br from-blue-600/[0.07] to-amber-500/[0.06] px-6 py-7">
              <div className="font-mono text-3xl font-bold text-blue-600 dark:text-blue-400">
                {"</>"}
              </div>
              <div className="mt-4 h-3 w-11/12 rounded-md bg-slate-200 dark:bg-slate-700" />
              <div className="mt-3 h-3 w-8/12 rounded-md bg-slate-200 dark:bg-slate-700" />
              <div className="mt-3 h-3 w-6/12 rounded-md bg-amber-500/70" />
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-lg bg-[#e34f26] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  HTML
                </span>
                <span className="rounded-lg bg-blue-600 px-2.5 py-1 font-mono text-xs font-bold text-white">
                  CSS
                </span>
                <span className="rounded-lg bg-amber-500 px-2.5 py-1 font-mono text-xs font-bold text-white">
                  JS
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
