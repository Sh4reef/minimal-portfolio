import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("me@syarifd.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const contact = useMemo(
    () => [
      {
        method: "Email",
        link: "mailto:me@syarifd.com",
        label: "me@syarifd.com",
        tag: "Primary",
        extraAction: {
          label: copied ? "Copied!" : "Copy",
          onClick: copyEmail,
        },
      },
      {
        method: "GitHub",
        link: "https://github.com/sh4reef",
        label: "github.com/sh4reef",
        tag: "Code",
      },
      {
        method: "LinkedIn",
        link: "https://bit.ly/sy4rif",
        label: "in/syarif",
        tag: "Network",
      },
    ],
    [copied]
  );

  return (
    <main className="space-y-8">
      <PageHeader title="Contact" subtitle="Let's build something thoughtful" />

      <section className="animate-reveal-delay-1">
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
          If you&apos;d like to get in touch, you can reach me using any of the
          channels below. Please note that I&apos;m not currently available for
          freelance projects.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contact.map((item, idx) => (
            <div
              key={item.method}
              className={`group rounded-2xl border border-slate-200/80 bg-white/80 backdrop-blur-sm hover:bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-300 p-5 flex flex-col justify-between ${
                idx === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {item.method}
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                  {item.tag}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <Link
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.link.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-slate-950 font-medium text-base hover:text-blue-600 transition-colors truncate"
                >
                  {item.label}
                </Link>

                {item.extraAction && (
                  <button
                    type="button"
                    onClick={item.extraAction.onClick}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-colors shrink-0"
                  >
                    {item.extraAction.label}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
