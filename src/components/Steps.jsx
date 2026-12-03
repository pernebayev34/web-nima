import Reveal from "./Reveal";

const steps = [
  {
    title: "Maqsadni aniqlang",
    text: "Sahifa nima uchun kerak? Kim uchun? Oddiy ro'yxat tuzib oling.",
  },
  {
    title: "HTML bilan tuzilma yarating",
    text: "Sarlavha, matn va rasm uchun HTML teglarini yozing. Bu sahifaning skeleti.",
  },
  {
    title: "CSS bilan bezang",
    text: "Ranglar, shrift va bo'sh joylarni sozlang. Sahifa chiroyli ko'rinadi.",
  },
  {
    title: "JavaScript bilan jonlantiring",
    text: "Tugmalar va kichik effektlar qo'shing. Sahifa \"tirik\" bo'ladi.",
  },
  {
    title: "Brauzerda sinang va joylashtiring",
    text: "Faylni brauzerda ochib tekshiring, so'ng hosting orqali internetga joylang.",
  },
];

export default function Steps() {
  return (
    <section id="qadamlar" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Yo'riqnoma
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Qanday qilib o'zim web sahifa yarataman?
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            5 ta oddiy qadam bilan birinchi sahifangizni yarating.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-3xl gap-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 70}>
              <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:translate-x-1 hover:border-blue-600/40 dark:border-slate-700 dark:bg-slate-800">
                <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-blue-600 font-display font-bold text-white">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
