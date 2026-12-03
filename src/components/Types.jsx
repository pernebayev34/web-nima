import Reveal from "./Reveal";

const types = [
  {
    tag: "Statik",
    title: "Statik sahifa",
    text: "Mazmuni oldindan yozilgan va kamdan-kam o'zgaradi. Tez va sodda — kichik saytlar uchun ideal.",
  },
  {
    tag: "Dinamik",
    title: "Dinamik sahifa",
    text: "Mazmuni foydalanuvchiga yoki ma'lumot bazasiga qarab o'zgaradi. Masalan, shaxsiy kabinet.",
  },
  {
    tag: "Landing",
    title: "Landing page",
    text: "Bitta aniq maqsadga qaratilgan sahifa: mahsulotni tanishtirish yoki ro'yxatdan o'tkazish.",
  },
  {
    tag: "Blog",
    title: "Blog",
    text: "Maqolalar va yangiliklar ketma-ket joylanadigan sahifalar to'plami.",
  },
  {
    tag: "Do'kon",
    title: "Onlayn do'kon",
    text: "Mahsulotlar katalogi, savat va to'lov tizimi bo'lgan sahifalar. Savdo uchun.",
  },
];

export default function Types() {
  return (
    <section id="turlar" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Turlar
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Web sahifa turlari
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Sahifalar maqsadi va ishlash usuliga qarab turlicha bo'ladi.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {types.map((type, index) => (
            <Reveal key={type.title} delay={index * 80}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-600/40 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800">
                <span className="inline-block rounded-full bg-blue-600/10 px-2.5 py-0.5 text-xs font-bold text-blue-600 dark:text-blue-400">
                  {type.tag}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                  {type.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {type.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
