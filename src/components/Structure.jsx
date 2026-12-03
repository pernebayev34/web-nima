import Reveal from "./Reveal";

function Code({ children }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-slate-900 p-4 font-mono text-[13px] leading-7 text-slate-200">
      <code>{children}</code>
    </pre>
  );
}

const cards = [
  {
    icon: "HTML",
    iconClass:
      "bg-blue-600/10 text-blue-600 dark:text-blue-400",
    title: "HTML — skelet",
    text: 'Sahifaning tuzilishini yaratadi: sarlavha, matn, rasm va havolalar. Bu "g\'isht va poydevor".',
    code: (
      <>
        <span className="text-slate-500">{"<!-- HTML: sahifa skeleti -->"}</span>
        {"\n"}
        <span className="text-sky-300">{"<h1>"}</span>Salom, dunyo!
        <span className="text-sky-300">{"</h1>"}</span>
        {"\n"}
        <span className="text-sky-300">{"<p>"}</span>Bu mening birinchi
        sahifam.<span className="text-sky-300">{"</p>"}</span>
        {"\n"}
        <span className="text-sky-300">{"<img "}</span>
        <span className="text-rose-300">src</span>=
        <span className="text-emerald-300">"rasm.jpg"</span>{" "}
        <span className="text-rose-300">alt</span>=
        <span className="text-emerald-300">"Tavsif"</span>
        <span className="text-sky-300">{">"}</span>
      </>
    ),
  },
  {
    icon: "CSS",
    iconClass:
      "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    title: "CSS — dizayn",
    text: 'Ranglar, shrift, o\'lcham va joylashuvni boshqaradi. Bu "kiyim va pardoz".',
    code: (
      <>
        <span className="text-slate-500">{"/* CSS: dizayn */"}</span>
        {"\n"}
        <span className="text-violet-300">body</span> {"{"}
        {"\n"}
        {"  "}
        <span className="text-rose-300">background</span>:{" "}
        <span className="text-emerald-300">#0F172A</span>;{"\n"}
        {"  "}
        <span className="text-rose-300">color</span>:{" "}
        <span className="text-emerald-300">white</span>;{"\n"}
        {"}"}
        {"\n"}
        <span className="text-violet-300">h1</span> {"{"}{" "}
        <span className="text-rose-300">color</span>:{" "}
        <span className="text-emerald-300">#F59E0B</span>; {"}"}
      </>
    ),
  },
  {
    icon: "JS",
    iconClass:
      "bg-violet-600/10 text-violet-600 dark:text-violet-400",
    title: "JavaScript — harakat",
    text: 'Tugma bosilganda javob beradi, ma\'lumotni o\'zgartiradi. Bu "muskul va harakat".',
    code: (
      <>
        <span className="text-slate-500">{"// JavaScript: interaktivlik"}</span>
        {"\n"}
        <span className="text-violet-300">const</span> tugma = document.
        <span className="text-cyan-300">querySelector</span>(
        <span className="text-emerald-300">"button"</span>);{"\n"}
        tugma.<span className="text-cyan-300">addEventListener</span>(
        <span className="text-emerald-300">"click"</span>, () =&gt; {"{"}
        {"\n"}
        {"  "}
        <span className="text-cyan-300">alert</span>(
        <span className="text-emerald-300">"Salom!"</span>);{"\n"}
        {"}"});
      </>
    ),
  },
];

export default function Structure() {
  return (
    <section
      id="tuzilma"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-20 dark:border-slate-700 dark:bg-slate-800/40 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Uch ustun
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Web sahifa nimalardan iborat?
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Har bir zamonaviy sahifa uch asosiy texnologiyaga tayanadi: HTML,
            CSS va JavaScript.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 100}>
              <article className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900/40">
                <div
                  className={`mb-4 grid h-12 w-12 place-items-center rounded-xl font-mono text-sm font-extrabold ${card.iconClass}`}
                >
                  {card.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.text}
                </p>
                <Code>{card.code}</Code>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
