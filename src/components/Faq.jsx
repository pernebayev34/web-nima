import { useState } from "react";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Web sahifa yaratish uchun dasturchi bo'lish shartmi?",
    a: "Yo'q. HTML va CSS asoslarini o'rganib, bir necha kunda oddiy sahifa yaratish mumkin. Boshlash uchun kuchli kompyuter ham shart emas.",
  },
  {
    q: "HTML, CSS va JavaScript farqi nima?",
    a: "HTML — tuzilma (skelet), CSS — dizayn (kiyim), JavaScript — harakat (muskul). Ular birgalikda to'liq sahifa hosil qiladi.",
  },
  {
    q: "Web sahifa va veb-sayt bir xilmi?",
    a: "Yo'q. Web sahifa — bitta hujjat, veb-sayt esa bir nechta sahifadan iborat to'plam.",
  },
  {
    q: "Saytimni internetga qanday joylashtiraman?",
    a: "Buning uchun hosting (saqlash joyi) va domen (manzil) kerak. Ko'plab xizmatlar bepul boshlash imkoniyatini beradi.",
  },
  {
    q: "Sahifa telefonda ham to'g'ri ko'rinadimi?",
    a: "Ha, agar u \"responsive\" qilib yasalgan bo'lsa. CSS media so'rovlari ekran o'lchamiga moslashishga yordam beradi.",
  },
  {
    q: "O'rganish uchun qancha vaqt kerak?",
    a: "Asoslarni (HTML, CSS) 1-2 haftada o'rganish mumkin. JavaScript va amaliyot uchun esa bir necha oy kerak bo'ladi.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-20 dark:border-slate-700 dark:bg-slate-800/40 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Savol-javob
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Tez-tez beriladigan savollar
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Boshlovchilar eng ko'p so'raydigan savollar.
          </p>
        </Reveal>

        <Reveal className="mx-auto grid max-w-3xl gap-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-blue-600/40 dark:border-slate-700 dark:bg-slate-800"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-slate-900 dark:text-white"
                >
                  {item.q}
                  <span
                    aria-hidden="true"
                    className={`text-2xl leading-none text-blue-600 transition-transform dark:text-blue-400 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
