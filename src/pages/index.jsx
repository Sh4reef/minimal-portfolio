import dynamic from "next/dynamic";
import Link from "next/link";
import ProjectCard3D from "@/components/ProjectCard3D";
import AiNativeSection from "@/components/AiNativeSection";
import Reveal from "@/components/Reveal";

const HeroSculpture3D = dynamic(
  () => import("@/components/three/HeroSculpture3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] rounded-full border border-slate-200/60 bg-slate-100/40 animate-pulse" />
    ),
  }
);

const PROJECTS = [
  {
    title: "Marn",
    description:
      "Employment solutions platform for businesses and job seekers, powered by a unified React & Flutter design system.",
    url: "https://marn.io",
    image: "/marn-project.png",
    tags: ["Design System", "React", "Flutter"],
  },
  {
    title: "Grow with Google",
    description:
      "Google APAC initiative helping people gain practical digital skills to grow their careers and businesses.",
    url: "https://grow.google",
    image: "/gwg-project.png",
    tags: ["Gatsby", "GSAP", "Contentful"],
  },
  {
    title: "Pawkit",
    description:
      "Cross-platform iOS & Android mobile app for vet care, pet grooming, and bookings in Singapore.",
    url: "https://pawkit.sg",
    logo: "/pawkit-logo.web.webp",
    tags: ["React Native", "Expo EAS", "Mobile"],
  },
];

export default function Home() {
  return (
    <main className="space-y-16">
      {/* Hero with interactive 3D sculpture */}
      <section className="pb-14 border-b border-slate-200/80 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7">
          <div className="animate-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200/80 shadow-sm mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse-soft" />
            <span className="font-mono text-[11px] tracking-tight text-slate-600">
              AI-Native Software Engineer · Bali
            </span>
          </div>

          <h1 className="animate-reveal-delay-1 font-semibold text-4xl sm:text-[42px] leading-[1.12] tracking-tight text-slate-950 mb-4">
            Hello, I&apos;m Syarif.
            <span className="block text-slate-500 font-normal text-xl sm:text-2xl mt-2">
              Crafting minimal, high-velocity interfaces for web &amp; mobile.
            </span>
          </h1>

          <p className="animate-reveal-delay-2 text-slate-600 text-base sm:text-lg leading-relaxed max-w-lg">
            I partner with ambitious teams to build digital products used by
            millions—combining frontend craft with AI-native engineering
            workflows.
          </p>

          <div className="animate-reveal-delay-3 flex flex-wrap items-center gap-3 mt-7">
            <Link
              href="/info"
              className="group bg-slate-950 hover:bg-blue-600 transition-all duration-300 inline-flex items-center gap-2 font-mono text-xs font-semibold rounded-full px-6 py-3 text-white shadow-sm hover:shadow-md"
            >
              <span>More Information</span>
              <span className="inline-block group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold rounded-full px-5 py-3 text-slate-700 bg-white border border-slate-200 hover:border-slate-400 hover:text-slate-950 transition-all"
            >
              <span>Resume PDF</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end animate-reveal-delay-2">
          <HeroSculpture3D />
        </div>
      </section>

      {/* AI-Native Workflow */}
      <Reveal>
        <section>
          <AiNativeSection compact />
        </section>
      </Reveal>

      {/* Highlighted Projects with 3D perspective cards */}
      <Reveal delay={80}>
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                Selected Work
              </span>
              <h2 className="font-semibold text-2xl sm:text-3xl tracking-tight text-slate-950 mt-1">
                Highlighted Projects
              </h2>
            </div>
            <p className="text-slate-500 text-sm">
              Hover cards for 3D spatial depth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project, idx) => (
              <div
                key={project.title}
                className={idx === 2 ? "md:col-span-2" : ""}
              >
                <ProjectCard3D project={project} />
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Minimal CTA */}
      <Reveal delay={100}>
        <section className="rounded-2xl border border-slate-200/80 bg-white/75 backdrop-blur-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-semibold text-xl tracking-tight text-slate-950">
              Want to connect?
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Reach out directly at{" "}
              <a
                href="mailto:me@syarifd.com"
                className="text-blue-600 font-medium hover:underline"
              >
                me@syarifd.com
              </a>{" "}
              or send a message.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center justify-center gap-2 font-mono text-xs font-semibold px-5 py-2.5 rounded-full bg-slate-950 text-white hover:bg-blue-600 transition-colors"
          >
            <span>Get in Touch</span>
            <span>→</span>
          </Link>
        </section>
      </Reveal>
    </main>
  );
}
