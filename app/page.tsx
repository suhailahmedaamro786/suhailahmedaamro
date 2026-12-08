import Link from "next/link";
import { ArrowRight, Download, Mail, Sparkles, Code2, Layers3, Globe2 } from "lucide-react";

const highlights = [
  { value: "13+", label: "Projects listed", icon: Layers3 },
  { value: "Next.js", label: "Web development", icon: Code2 },
  { value: "AI + Web", label: "Focus areas", icon: Sparkles },
  { value: "Pakistan", label: "Based in", icon: Globe2 },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="relative isolate min-h-[680px] flex items-center bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10 home-grid opacity-30" aria-hidden="true" />
        <div className="absolute -top-32 -right-24 -z-10 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl home-float" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl home-float-delayed" aria-hidden="true" />
        <div className="container-custom grid w-full items-center gap-14 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_.85fr] lg:gap-10 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="home-reveal inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
              Personal portfolio · Dadu, Sindh
            </div>
            <p className="home-reveal home-delay-1 mt-8 text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">Hello, I'm</p>
            <h1 className="home-reveal home-delay-1 mt-3 text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Suhail Ahmed
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">Aamro.</span>
            </h1>
            <h2 className="home-reveal home-delay-2 mt-7 max-w-3xl text-xl font-semibold leading-relaxed text-slate-100 sm:text-2xl">
              AI & Full-Stack Developer building useful digital products.
            </h2>
            <p className="home-reveal home-delay-2 mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              I create responsive web applications and practical software experiences with modern web technologies, Python and AI tools.
            </p>
            <div className="home-reveal home-delay-3 mt-9 flex flex-wrap gap-4">
              <Link href="/projects" className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-200">
                Explore projects <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-300/60 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-200">
                <Mail size={18} /> Contact me
              </Link>
              <a href="/Suhail_Ahmed_Aamro_Resume_Updated.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 font-medium text-slate-300 transition hover:text-white">
                <Download size={18} /> View CV
              </a>
            </div>
            <div className="home-reveal home-delay-3 mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-400">
              <span>Next.js</span><span>TypeScript</span><span>Python</span><span>AI applications</span>
            </div>
          </div>
          <div className="home-reveal home-delay-3 relative mx-auto w-full max-w-md lg:ml-auto" aria-label="Development focus areas">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 to-blue-600/20 blur-2xl" aria-hidden="true" />
            <div className="home-float relative overflow-hidden rounded-[2rem] border border-white/15 bg-slate-900/85 p-5 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
                <span className="text-xs font-medium tracking-wide text-slate-400">MY DEVELOPMENT STACK</span>
              </div>
              <div className="py-7">
                <p className="font-mono text-sm text-cyan-300">{"// turning ideas into products"}</p>
                <p className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">Build. Test. <span className="text-cyan-300">Improve.</span></p>
                <p className="mt-3 text-sm leading-6 text-slate-400">A practical mix of web development, Python programming and AI exploration.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[["01","Frontend","React · Next.js"],["02","Programming","Python"],["03","Type-safe UI","TypeScript"],["04","AI Projects","Assistants · Tools"]].map(([num,title,detail]) => (
                  <div key={num} className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/[0.06]">
                    <span className="font-mono text-xs text-cyan-400">{num}</span>
                    <h3 className="mt-2 text-sm font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-xs text-slate-400">{detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-cyan-400/10 px-4 py-3">
                <span className="text-xs font-medium text-cyan-100">Curiosity-driven development</span>
                <Sparkles size={17} className="text-cyan-300" />
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-8 right-8 hidden text-right text-xs uppercase tracking-[0.25em] text-slate-500 lg:block">Build · Learn · Improve</div>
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
    </main>
  );
}
