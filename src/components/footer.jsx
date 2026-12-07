export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200/80 py-8 text-slate-500 font-mono text-xs tracking-tight flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
      <p>© 2019 – 2026 Syarif Dairani</p>
      <div className="flex items-center gap-4">
        <a
          href="mailto:me@syarifd.com"
          className="hover:text-slate-950 transition-colors"
        >
          me@syarifd.com
        </a>
        <span className="text-slate-300">/</span>
        <a
          href="https://github.com/sh4reef/minimal-portfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-slate-950 transition-colors"
        >
          View Source ↗
        </a>
      </div>
    </footer>
  );
}
