import { useState } from "react";
import Reveal from "./Reveal";

const questions = [
  {
    q: "Web sahifa nima?",
    options: [
      "Brauzerda ko'rinadigan raqamli hujjat",
      "Internet kabelining nomi",
      "Faqat rasmlar to'plami",
      "Dasturlash tili",
    ],
    correct: 0,
  },
  {
    q: "Sahifaning skeleti (tuzilishi) qaysi texnologiya bilan yaratiladi?",
    options: ["CSS", "HTML", "JavaScript", "Python"],
    correct: 1,
  },
  {
    q: "Ranglar, shrift va joylashuvni nima boshqaradi?",
    options: ["HTML", "Server", "CSS", "Brauzer tarixi"],
    correct: 2,
  },
  {
    q: "Brauzer ma'lumot so'raganda server nima qiladi?",
    options: [
      "Hech narsa qilmaydi",
      "Faqat o'chiradi",
      "Kod yozadi",
      "So'rovga javob qaytaradi",
    ],
    correct: 3,
  },
  {
    q: "Landing page nima?",
    options: [
      "Bitta aniq maqsadga qaratilgan sahifa",
      "Onlayn do'kon",
      "Server turi",
      "Dasturlash tili",
    ],
    correct: 0,
  },
];

const emptyAnswers = questions.map(() => null);

export default function Quiz() {
  const [answers, setAnswers] = useState(emptyAnswers);
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (sum, item, index) => (answers[index] === item.correct ? sum + 1 : sum),
    0,
  );

  function selectAnswer(questionIndex, optionIndex) {
    setAnswers((prev) => {
      const next = [...prev];
      next[questionIndex] = optionIndex;
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setAnswers(emptyAnswers);
    setSubmitted(false);
  }

  function resultMessage() {
    if (score === questions.length) {
      return "Ajoyib! Siz mavzuni mukammal tushungansiz.";
    }
    if (score >= 3) {
      return "Yaxshi natija! Yana bir bor ko'rib chiqsangiz, mukammal bo'ladi.";
    }
    return "Boshlanish yaxshi! Sahifani yana o'qib chiqib, qayta urinib ko'ring.";
  }

  return (
    <section id="viktorina" className="scroll-mt-20 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Bilimingizni sinang
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Mini viktorina
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            5 ta savolga javob bering va natijangizni bilib oling.
          </p>
        </Reveal>

        <form
          onSubmit={handleSubmit}
          className="mx-auto grid max-w-3xl gap-4"
        >
          {questions.map((item, qIndex) => (
            <Reveal key={item.q} delay={qIndex * 60}>
              <fieldset className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
                <legend className="px-1 text-[15px] font-semibold text-slate-900 dark:text-white">
                  {qIndex + 1}. {item.q}
                </legend>
                <div className="mt-2 space-y-2.5">
                  {item.options.map((option, oIndex) => {
                    const selected = answers[qIndex] === oIndex;
                    const isCorrect = submitted && oIndex === item.correct;
                    const isWrong = submitted && selected && oIndex !== item.correct;

                    let stateClass =
                      "border-slate-200 hover:border-blue-600 hover:bg-blue-600/5 dark:border-slate-700";
                    if (isCorrect) {
                      stateClass =
                        "border-green-600 bg-green-600/10 dark:border-green-500";
                    } else if (isWrong) {
                      stateClass =
                        "border-red-600 bg-red-600/10 dark:border-red-500";
                    } else if (selected) {
                      stateClass =
                        "border-blue-600 bg-blue-600/5 dark:border-blue-500";
                    }

                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm text-slate-700 transition dark:text-slate-200 ${stateClass}`}
                      >
                        <input
                          type="radio"
                          name={`q${qIndex}`}
                          checked={selected}
                          onChange={() => selectAnswer(qIndex, oIndex)}
                          className="h-4 w-4 flex-shrink-0 accent-blue-600"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </Reveal>
          ))}

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Natijani ko'rish
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-slate-200 bg-transparent px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:text-slate-200"
            >
              Qayta urinish
            </button>
          </div>

          {submitted && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-blue-600/35 bg-blue-600/10 px-5 py-4"
            >
              <strong className="block text-base text-slate-900 dark:text-white">
                Natija: {score} / {questions.length} to'g'ri javob
              </strong>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {resultMessage()}
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
