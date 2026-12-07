import Link from "next/link";
import { useRouter } from "next/router";

const NAV_ITEMS = [
  { href: "/info", label: "Information" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-40 -mx-5 sm:-mx-8 px-5 sm:px-8 py-4 mb-10 md:mb-14 backdrop-blur-md bg-[#fafafa]/80 border-b border-slate-200/50 flex items-center justify-between">
      <Link
        href="/"
        className="group inline-flex items-center gap-2.5 text-slate-950"
      >
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950 text-white font-mono text-xs font-semibold tracking-tight group-hover:bg-blue-600 transition-colors duration-300">
          SD
        </span>
        <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
          Bali, ID
        </span>
      </Link>

      <nav className="flex items-center gap-1 sm:gap-2">
        {NAV_ITEMS.map((item) => {
          const isActive = router.pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm tracking-tight font-mono font-medium transition-all duration-200 ${
                isActive
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:text-slate-950 hover:bg-slate-200/60"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-full text-xs sm:text-sm tracking-tight font-mono font-medium text-blue-600 hover:bg-blue-50 transition-colors"
        >
          Resume ↗
        </a>
      </nav>
    </header>
  );
}
