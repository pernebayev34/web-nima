import Reveal from "./Reveal";

export default function Difference() {
  return (
    <section
      id="farq"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-20 dark:border-slate-700 dark:bg-slate-800/40 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Taqqoslash
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Web sahifa va veb-sayt farqi nimada?
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Ko'pchilik bu ikki so'zni aralashtiradi. Aslida ular bir-biriga
            bog'liq, lekin bir xil emas.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-700 dark:bg-slate-900/40">
              <span className="inline-block rounded-full bg-blue-600/10 px-3 py-1 text-xs font-bold text-blue-600 dark:text-blue-400">
                Web sahifa
              </span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                Bitta varaq
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Web sahifa — bu <strong>bitta hujjat</strong>. Uning bitta
                manzili bo'ladi. Masalan, saytning "Aloqa" bo'limi — bu bitta
                web sahifa.
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                <li>• Bitta manzil (URL)</li>
                <li>• Alohida hujjat</li>
                <li>• Kitobdagi bitta sahifaga o'xshaydi</li>
              </ul>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-700 dark:bg-slate-900/40">
              <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                Veb-sayt
              </span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                Sahifalar to'plami
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Veb-sayt — bir nechta web sahifadan tashkil topgan{" "}
                <strong>butun bir to'plam</strong>. Ular bitta domen ostida
                joylashadi va bir-biriga havolalar bilan bog'lanadi.
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                <li>• Bosh sahifa + Aloqa + Blog + ...</li>
                <li>• Bitta domen (masalan, sayt.uz)</li>
                <li>• Kitobning o'ziga o'xshaydi</li>
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="mt-7 grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-slate-900/40">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Kitobning bir sahifasi
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Web sahifa
              </p>
            </div>
            <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-amber-500 font-bold text-slate-900">
              +
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-slate-900/40">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Butun kitob
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Veb-sayt
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
