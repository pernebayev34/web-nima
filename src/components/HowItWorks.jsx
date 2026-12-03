import Reveal from "./Reveal";

const nodes = [
  { num: "1", title: "Siz", text: "Manzilni yozasiz yoki havolani bosasiz" },
  { num: "2", title: "Brauzer", text: "So'rovni tayyorlaydi (Chrome, Safari...)" },
  { num: "3", title: "Internet", text: "So'rovni serverga yetkazadi" },
  { num: "4", title: "Server", text: "Fayllarni topib, javob qaytaradi" },
];

export default function HowItWorks() {
  return (
    <section id="qanday" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Mexanizm
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Web sahifa qanday ishlaydi?
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Sodda qilib aytganda, siz so'rov yuborasiz — server esa javob
            qaytaradi. Keling, qadamlarni ko'rib chiqamiz.
          </p>
        </Reveal>

        <Reveal className="mb-7 flex flex-col items-stretch justify-center gap-3 lg:flex-row lg:items-center">
          {nodes.map((node, index) => (
            <div key={node.num} className="contents">
              <div className="flex-1 rounded-xl border border-slate-200 bg-white p-5 text-center transition hover:-translate-y-1 hover:border-blue-600 dark:border-slate-700 dark:bg-slate-800">
                <div className="mx-auto mb-2.5 grid h-9 w-9 place-items-center rounded-lg bg-blue-600/10 font-mono font-extrabold text-blue-600 dark:text-blue-400">
                  {node.num}
                </div>
                <strong className="block text-sm text-slate-900 dark:text-white">
                  {node.title}
                </strong>
                <small className="mt-1 block text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {node.text}
                </small>
              </div>
              {index < nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="self-center text-xl font-bold text-blue-600 dark:text-blue-400 lg:rotate-0"
                >
                  <span className="hidden lg:inline">&rarr;</span>
                  <span className="lg:hidden">&darr;</span>
                </span>
              )}
            </div>
          ))}
        </Reveal>

        <Reveal delay={120}>
          <p className="rounded-xl border-l-4 border-amber-500 bg-amber-500/10 px-5 py-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            <strong>So'rov va javob:</strong> brauzer serverdan "shu sahifani
            bering" deb so'raydi (so'rov). Server esa HTML, CSS va JavaScript
            fayllarini yuboradi (javob). Brauzer ularni o'qib, ekranga chiqaradi
            — mana shu ko'rinishni biz "web sahifa" deb ataymiz.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
