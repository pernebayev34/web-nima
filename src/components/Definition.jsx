import Reveal from "./Reveal";

export default function Definition() {
  return (
    <section id="nima" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Ta'rif
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Web sahifa nima?
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Oddiy qilib aytganda, web sahifa — brauzer (Chrome, Safari, Firefox)
            orqali ko'riladigan raqamli varaq.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-600/40 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-blue-600/10 font-mono text-lg font-extrabold text-blue-600 dark:text-blue-400">
                W
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Sodda ta'rif
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Web sahifa — internetda joylashgan va brauzerda ko'rinadigan
                hujjat. Unda sarlavha, matn, rasm, video va tugmalar bo'ladi.
                Har bir sahifaning o'z manzili bo'ladi, masalan{" "}
                <strong className="text-slate-800 dark:text-slate-200">
                  sayt.uz/aloqa
                </strong>
                .
              </p>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="h-full rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13Z" />
                  <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Kundalik hayotdan misol
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Kitobni tasavvur qiling: unda sahifalar, matn, rasmlar va
                sarlavhalar bor. Web sahifa ham xuddi shunday — faqat u qog'ozda
                emas, ekranda ko'rinadi.
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                <li>• Sarlavha → kitob bobi nomi</li>
                <li>• Matn → kitobdagi hikoya</li>
                <li>• Rasm → kitobdagi illyustratsiya</li>
                <li>• Tugma → kitobdagi xatcho'p (lekin bosish mumkin)</li>
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <p className="mt-6 rounded-xl border-l-4 border-amber-500 bg-amber-500/10 px-5 py-4 text-sm text-slate-700 dark:text-slate-200">
            <strong>Muhim farq:</strong> kitob sahifasini varaqlaysiz, web
            sahifani esa bosasiz va u darhol javob beradi. Shu tufayli u
            "interaktiv" hisoblanadi.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
