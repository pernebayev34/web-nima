const year = new Date().getFullYear();

const links = [
  { href: "#nima", label: "Ta'rif" },
  { href: "#tuzilma", label: "Tuzilishi" },
  { href: "#demo", label: "Muharrir" },
  { href: "#viktorina", label: "Viktorina" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-9 dark:border-slate-700 dark:bg-slate-800/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 sm:px-6">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          © {year} WebSahifa — boshlovchilar uchun ta'limiy loyiha.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
