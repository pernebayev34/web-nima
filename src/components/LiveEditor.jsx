import { useState } from "react";
import Reveal from "./Reveal";

const examples = {
  basic:
    "<h1>Salom!</h1>\n<p>Bu mening birinchi sahifam.</p>\n<button>Meni bos</button>",
  list:
    "<h2>Sevimli mevalar</h2>\n<ul>\n  <li>Olma</li>\n  <li>Banan</li>\n  <li>Uzum</li>\n</ul>",
  style:
    '<h1 style="color:#2563eb">Rangli sarlavha</h1>\n<p style="background:#fef3c7;padding:12px;border-radius:8px">Bu matn sariq blokda.</p>',
  image:
    '<h2>Rasm o\'rni</h2>\n<div style="width:220px;height:130px;border-radius:14px;background:linear-gradient(135deg,#2563eb,#f59e0b)"></div>',
};

const exampleLabels = [
  { key: "basic", label: "Asosiy" },
  { key: "list", label: "Ro'yxat" },
  { key: "style", label: "Ranglar" },
  { key: "image", label: "Rasm o'rni" },
];

function buildPreview(code) {
  return (
    "<!doctype html><html><head><meta charset='utf-8'><style>" +
    "body{font-family:Arial,Helvetica,sans-serif;padding:16px;color:#0f172a;line-height:1.55}" +
    "h1,h2{color:#2563eb;margin:0 0 10px}" +
    "button{padding:9px 16px;border:0;border-radius:8px;background:#2563eb;color:#fff;cursor:pointer;font-size:14px}" +
    "button:hover{background:#1d4ed8}" +
    "ul{padding-left:20px}li{margin:4px 0}" +
    "</style></head><body>" +
    code +
    "</body></html>"
  );
}

export default function LiveEditor() {
  const [code, setCode] = useState(examples.basic);

  return (
    <section
      id="demo"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-20 dark:border-slate-700 dark:bg-slate-800/40 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-8 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">
            Amaliyot
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Jonli muharrir: o'zingiz sinab ko'ring
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            O'ng tomondagi oynaga HTML yozing — chap tomonda natija darhol
            ko'rinadi. Kodni o'zgartirib ko'ring!
          </p>
        </Reveal>

        <Reveal className="mb-5 flex flex-wrap gap-2">
          {exampleLabels.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setCode(examples[item.key])}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {item.label}
            </button>
          ))}
        </Reveal>

        <Reveal className="grid gap-5 lg:grid-cols-2">
          <div className="flex min-h-80 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              <span>Natija</span>
              <span className="font-medium text-slate-500">jonli ko'rinish</span>
            </div>
            <iframe
              title="HTML kod natijasi"
              srcDoc={buildPreview(code)}
              sandbox="allow-scripts"
              className="min-h-72 flex-1 bg-white"
            />
          </div>

          <div className="flex min-h-80 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              <span>HTML kodi</span>
              <span className="font-medium text-slate-500">
                yozing &rarr; natija yangilanadi
              </span>
            </div>
            <textarea
              value={code}
              onChange={(event) => setCode(event.target.value)}
              spellCheck="false"
              aria-label="HTML kod yozish maydoni"
              className="min-h-72 flex-1 resize-y bg-slate-900 p-4 font-mono text-[13.5px] leading-7 text-slate-200 outline-none"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
