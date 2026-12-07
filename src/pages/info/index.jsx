import { Title } from "@/components/title";
import { PageHeader } from "@/components/page-header";
import AiNativeSection from "@/components/AiNativeSection";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import Link from "next/link";

const experience = [
  {
    company: "Marn",
    role: "Front-End Engineer",
    date: "Aug 2021 → Present",
    logo: "/marn-logo.png",
    summary:
      "Leading the company-wide design system in React & TypeScript, building cross-platform Flutter apps, and automating CI/CD deployments.",
  },
  {
    company: "Pawkit",
    role: "Mobile / Frontend Developer (Freelance)",
    date: "Mar 2024 → Sep 2024",
    logo: "/pawkit-logo.web.webp",
    summary:
      "Designed and shipped the Pawkit iOS & Android app for vet care and pet grooming in Singapore using React Native & Expo EAS.",
  },
  {
    company: "R/GA",
    role: "Software Engineer",
    date: "Jan 2020 → Aug 2021",
    logo: "/rga-logo.png",
    summary:
      "Built accessible, animated web experiences for Google APAC initiatives including Grow with Google using Gatsby, GSAP, and Contentful.",
  },
  {
    company: "Proa",
    role: "Front-End Engineer",
    date: "Jun 2019 → Dec 2019",
    logo: "/proa-logo.jpeg",
    summary:
      "Developed a React web admin dashboard with REST API integrations and Google Maps location-based workflows.",
  },
  {
    company: "Udacity",
    role: "Project Reviewer",
    date: "Feb 2018 → Dec 2019",
    logo: "/udacity-logo.png",
    summary:
      "Mentored Frontend Developer Nanodegree students through thorough code reviews focused on architecture and accessibility.",
  },
];

export default function InfoPage() {
  return (
    <main className="space-y-12">
      <PageHeader
        title="Information"
        subtitle="Background, AI-native workflow & experience"
      />

      <section className="prose prose-slate max-w-none animate-reveal-delay-1">
        <p className="text-lg text-slate-700 leading-relaxed">
          Hi, I&apos;m Syarif—a software engineer based in Bali, Indonesia. I
          work with companies to design and build crisp, scalable digital
          products for web and mobile.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Right now, I&apos;m working with{" "}
          <strong className="text-slate-900">Marn</strong> to build an
          employment solutions platform, where I lead the frontend architecture
          and design system. Previously at{" "}
          <strong className="text-slate-900">R/GA</strong>, I built static and
          animated web experiences for the{" "}
          <strong className="text-slate-900">Grow with Google</strong> program
          across Google APAC.
        </p>
        <p className="text-slate-600 leading-relaxed">
          I also partnered with{" "}
          <strong className="text-slate-900">Pawkit</strong> in Singapore to
          build and ship their cross-platform mobile app for vet care and pet
          grooming, and earlier reviewed frontend projects at{" "}
          <strong className="text-slate-900">Udacity</strong>.
        </p>
        <p className="text-slate-600 leading-relaxed">
          If you&apos;d like to connect, you can reach me at{" "}
          <Link
            href="mailto:me@syarifd.com"
            className="text-blue-600 font-medium no-underline hover:underline"
          >
            me@syarifd.com
          </Link>
          .
        </p>
      </section>

      <Reveal>
        <section>
          <AiNativeSection />
        </section>
      </Reveal>

      <Reveal delay={80}>
        <section>
          <div className="flex items-center justify-between mb-6">
            <Title as="h2" variant="secondary" className="text-slate-950">
              Experience
            </Title>
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-4 py-2 rounded-full bg-slate-950 text-white hover:bg-blue-600 transition-colors"
            >
              <span>Download Resume</span>
              <span>↗</span>
            </Link>
          </div>

          <div className="space-y-3">
            {experience.map((exp) => (
              <div
                key={`${exp.company}-${exp.date}`}
                className="group flex flex-col sm:flex-row gap-4 p-5 rounded-2xl border border-slate-200/80 bg-white/75 backdrop-blur-sm hover:bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-300"
              >
                <Image
                  width={52}
                  height={52}
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  className="w-13 h-13 rounded-xl object-cover border border-slate-200/60 shrink-0 self-start"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="text-slate-950 text-lg font-semibold leading-snug">
                        {exp.company}
                      </h3>
                      <p className="text-slate-700 text-sm font-medium">
                        {exp.role}
                      </p>
                    </div>
                    <span className="text-slate-500 text-xs font-medium tracking-tight font-mono shrink-0">
                      {exp.date}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mt-2.5">
                    {exp.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
