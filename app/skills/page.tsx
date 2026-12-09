import type { Metadata } from "next";
import { Code2, Database, BrainCircuit, Wrench, BriefcaseBusiness, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Skills & Technologies | Suhail Ahmed Aamro",
  description: "Explore Suhail Ahmed Aamro's development toolkit across frontend, backend, Python, AI applications, databases and developer tools.",
  alternates: { canonical: "/skills" },
  openGraph: { title: "Skills & Technologies | Suhail Ahmed Aamro", description: "Technologies and tools used across web development, Python and AI projects.", url: "/skills", type: "website" },
};

const categories = [
  {
    title: "Frontend development",
    description: "Building responsive interfaces and web experiences.",
    icon: Code2,
    items: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "React.js", "Next.js", "TypeScript"],
  },
  {
    title: "Backend & data",
    description: "Working with application logic, content and data services.",
    icon: Database,
    items: ["Python", "Node.js", "PostgreSQL", "MongoDB", "Firebase", "Sanity CMS", "Streamlit"],
  },
  {
    title: "AI & intelligent applications",
    description: "Exploring practical AI features and assistant workflows.",
    icon: BrainCircuit,
    items: ["AI assistants", "Prompt engineering", "LLM application concepts", "Python automation", "AI-powered workflows"],
  },
  {
    title: "Developer tools",
    description: "Tools used to build, manage and deploy projects.",
    icon: Wrench,
    items: ["Git", "GitHub", "Vercel", "Google Colab", "VS Code", "Docusaurus"],
  },
  {
    title: "Office & documentation",
    description: "Creating and organizing everyday business documents.",
    icon: BriefcaseBusiness,
    items: ["MS Word", "MS Excel", "MS PowerPoint", "MS Outlook", "Technical documentation"],
  },
  {
    title: "Professional skills",
    description: "Working habits that support reliable project delivery.",
    icon: MessageSquare,
    items: ["Problem solving", "Team collaboration", "Communication", "Time management", "Continuous learning"],
  },
];

const learningNow = ["Strengthening JavaScript & TypeScript", "Improving Python fundamentals", "Building backend and database confidence", "Developing and testing practical AI applications"];

export default function Skills() {
  return (
    <div className="min-h-screen overflow-hidden">
      <section className="relative isolate bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8">
        <div className="absolute inset-0 -z-10 home-grid opacity-30" aria-hidden="true" />
        <div className="container-custom mx-auto max-w-5xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300 sm:text-sm">Skills & technology</p>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            The tools behind my <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">work.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            A practical overview of the technologies I have used, explored and continue to develop through hands-on projects.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-cyan-100">Project-led learning</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-slate-200">Continuous improvement</span>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-custom">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">My toolkit</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Areas I work across</h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">These groups describe my hands-on toolkit, not a claim of expert-level mastery in every technology.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <article key={category.title} className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 sm:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <Icon size={25} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">{category.title}</h3>
                  <p className="mt-2 min-h-[3rem] text-sm leading-6 text-slate-600 dark:text-slate-400">{category.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span key={item} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">{item}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 dark:bg-slate-900/60">
        <div className="container-custom grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">Currently improving</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Learning is part of the work.</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">I keep strengthening fundamentals while applying new concepts in practical projects.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {learningNow.map((item, index) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-xs font-bold text-cyan-800 dark:bg-cyan-400/10 dark:text-cyan-300">0{index + 1}</span>
                <p className="text-sm font-medium leading-6 text-slate-800 dark:text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
