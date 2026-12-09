import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, Mail, Sparkles, Code2, Layers3, Globe2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Home | Full-Stack Developer & AI Engineer",
  description: "Portfolio of Suhail Ahmed Aamro, Founder of SK DEV TEAM in Dadu, Pakistan. Explore full-stack web development, AI applications and software projects.",
  alternates: { canonical: "/" },
  openGraph: { title: "Suhail Ahmed Aamro | Developer & AI Engineer", description: "Explore web, AI and software projects by Suhail Ahmed Aamro.", url: "/", type: "website" },
};

const highlights = [
  { value: "13+", label: "Projects showcased", icon: Layers3 },
  { value: "Next.js", label: "Modern web development", icon: Code2 },
  { value: "AI + Web", label: "Areas of focus", icon: Sparkles },
  { value: "Dadu, Pakistan", label: "Based in Sindh", icon: Globe2 },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="relative isolate flex min-h-[620px] items-center bg-slate-950 text-white sm:min-h-[680px] lg:min-h-[min(760px,calc(100svh-4rem))] xl:min-h-[700px]">
        <div className="absolute inset-0 -z-10 home-grid opacity-30" aria-hidden="true" />
        <div className="absolute -right-24 -top-32 -z-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl sm:h-96 sm:w-96 home-float" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-24 -z-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl sm:h-96 sm:w-96 home-float-delayed" aria-hidden="true" />
        <div className="container-custom grid w-full items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.12fr_.88fr] lg:gap-10 lg:px-8 lg:py-10 xl:gap-14">
          <div className="max-w-3xl">
            <div className="home-reveal inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-2 text-xs font-medium text-cyan-200 sm:px-4 sm:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-300 animate-pulse" />
              Founder, SK DEV TEAM <span className="hidden sm:inline">· Dadu, Sindh</span>
            </div>
            <p className="home-reveal home-delay-1 mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400 sm:mt-6 sm:text-sm sm:tracking-[0.28em]">Hello, I'm</p>
            <h1 className="home-reveal home-delay-1 mt-3 text-[clamp(2.65rem,9vw,4.5rem)] font-bold leading-[1.04] tracking-tight">
              Suhail Ahmed
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">Aamro.</span>
            </h1>
            <h2 className="home-reveal home-delay-2 mt-5 max-w-3xl text-lg font-semibold leading-snug text-slate-100 sm:mt-6 sm:text-2xl">
              Full-Stack Developer <span className="text-cyan-300">&</span> AI Engineer
            </h2>
            <p className="home-reveal home-delay-2 mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:mt-4 sm:text-lg sm:leading-8">
              I build responsive websites, business applications and AI-powered tools — turning practical ideas into useful digital experiences.
            </p>
            <div className="home-reveal home-delay-3 mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-7">
              <Link href="/projects" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-200 sm:px-6">
                View my projects <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-300/60 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-200 sm:px-6">
                <Mail size={18} /> Contact me
              </Link>
              <a href="/Suhail_Ahmed_Aamro_Resume_Updated.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 font-medium text-slate-300 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-200">
                <Download size={18} /> View CV
              </a>
            </div>
            <div className="home-reveal home-delay-3 mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-400 sm:mt-9 sm:gap-x-6 sm:pt-5 sm:text-sm">
              <span>Next.js</span><span>TypeScript</span><span>Python</span><span>AI applications</span>
            </div>
          </div>
          <div className="home-reveal home-delay-3 relative mx-auto w-full max-w-md lg:ml-auto lg:max-w-[min(100%,420px)]" aria-label="Development focus areas">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 to-blue-600/20 blur-2xl sm:-inset-5" aria-hidden="true" />
            <div className="home-float relative overflow-hidden rounded-[1.5rem] border border-cyan-300/20 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-blue-950/90 p-4 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl transition duration-500 hover:border-cyan-300/40 sm:rounded-[2rem] sm:p-6 lg:p-5 xl:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
                <span className="text-[10px] font-medium tracking-wide text-slate-400 sm:text-xs">DEVELOPMENT FOCUS</span>
              </div>
              <div className="py-4 sm:py-4">
                <p className="font-mono text-xs text-cyan-300 sm:text-sm">{ "// turning ideas into products" }</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">Build. Test. <span className="text-cyan-300">Improve.</span></p>
                <p className="mt-2 text-sm leading-6 text-slate-400">Combining modern web development, Python and applied AI to build useful products.</p>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[[ "01", "Frontend", "React · Next.js" ], [ "02", "Programming", "Python" ], [ "03", "Type-safe UI", "TypeScript" ], [ "04", "AI Projects", "Assistants · Tools" ]].map(([num, title, detail]) => (
                  <div key={num} className="min-w-0 rounded-xl border border-white/10 bg-white/[0.04] p-3 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06] sm:p-4">
                    <span className="font-mono text-xs text-cyan-400">{num}</span>
                    <h3 className="mt-2 text-sm font-semibold text-white">{title}</h3>
                    <p className="mt-1 break-words text-[11px] text-slate-400 sm:text-xs">{detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-cyan-400/10 px-3 py-2.5 sm:mt-4 sm:px-4">
                <span className="text-xs font-medium text-cyan-100">Founder · SK DEV TEAM</span>
                <Sparkles size={17} className="text-cyan-300" />
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-8 right-8 hidden text-right text-xs uppercase tracking-[0.25em] text-slate-500 xl:block">Build · Learn · Improve</div>
      </section>

      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-custom">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400">At a glance</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Focused on building <span className="gradient-text">real solutions.</span></h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return <div key={item.label} className="home-reveal rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900" style={{ animationDelay: `${index * 100}ms` }}>
                <Icon className="mb-5 text-cyan-600 dark:text-cyan-400" size={25} />
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{item.value}</div>
                <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.label}</div>
              </div>;
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 dark:bg-slate-900/60">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-400">What I work on</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">From interface to intelligent workflows.</h2>
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">My work combines frontend development, Python programming and AI-enabled features to turn ideas into usable digital experiences.</p>
            <Link href="/skills" className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan-700 hover:gap-3 dark:text-cyan-300">Explore skills <ArrowRight size={18} /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: "✳", title: "Frontend", text: "Responsive interfaces with React, Next.js and TypeScript." },
              { icon: "⌘", title: "Python", text: "Practical programming, automation and application logic." },
              { icon: "◎", title: "AI products", text: "Exploring AI assistants and useful intelligent workflows." },
            ].map((item, index) => <article key={item.title} className="home-reveal rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950" style={{ animationDelay: `${index * 120}ms` }}>
              <div className="text-3xl text-cyan-600 dark:text-cyan-400">{item.icon}</div>
              <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-950 px-6 py-14 text-center text-white sm:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Have a project in mind?</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Let's build something useful.</h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">Explore my work or get in touch to discuss a project, collaboration or opportunity.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300">Start a conversation</Link>
              <Link href="/projects" className="rounded-xl border border-white/25 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10">View projects</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
