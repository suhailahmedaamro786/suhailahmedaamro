import type { Metadata } from "next";
import {
  Award,
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  Cloud,
  Code2,
  GraduationCap,
  Languages,
  MapPin,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About | Suhail Ahmed Aamro",
  description: "Learn about Suhail Ahmed Aamro, Founder of SK DEV TEAM, his education, professional training and journey in software development and AI.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Suhail Ahmed Aamro", description: "Education, training and development journey of Suhail Ahmed Aamro.", url: "/about", type: "profile" },
};

const qualifications = [
  {
    title: "Diploma in Information Technology (DIT)",
    provider: "Sindh Board of Technical Education (SBTE), Karachi",
    institute: "Classic Institute of Science & Technology, Dadu",
    detail: "1-year diploma · A Grade stated in supplied record · Issued Apr 27, 2021",
    icon: GraduationCap,
  },
  {
    title: "CIT / Office Automation",
    provider: "BBSHRRDB, Government of Sindh",
    institute: "Classic Institute of Science & Technology, Dadu",
    detail: "4-month training · Mar–Jun 2021 · Certificate issued Oct 5, 2021",
    icon: BookOpen,
  },
];

const certificates = [
  {
    group: "DigiSkills Training Program · DSTP 3.0",
    subtitle: "Government-supported online skills training",
    items: [
      { title: "Full Stack Development with MERN", batch: "Batch 04 · Aug–Oct 2026", issued: "Nov 18, 2026", id: "DNPD8RPMK", icon: Code2 },
      { title: "Cloud Computing", batch: "Batch 04 · Aug–Oct 2026", issued: "Nov 18, 2026", id: "SGX5N7HMK", icon: Cloud },
      { title: "Data Analytics and Business Intelligence", batch: "Batch 03 · Apr–Jul 2026", issued: "Jul 20, 2026", id: "TE72XMMMK", icon: BrainCircuit },
      { title: "Artificial Intelligence Using Python", batch: "Batch 03 · Apr–Jul 2026", issued: "Jul 20, 2026", id: "SUAJTZXMK", icon: BrainCircuit },
    ],
  },
  {
    group: "National AI Training Initiative · ACT AI",
    subtitle: "AIOU Islamabad · HEC · NAVTTC · Prime Minister’s Youth Programme",
    items: [
      { title: "Awareness, Competency & Tools Training for Artificial Intelligence", batch: "Cycle 1 · Jun 8–Jul 29, 2026", issued: "Jul 29, 2026", id: "ACTAI-C1-2026-00058-L7LT", icon: BrainCircuit },
    ],
  },
  {
    group: "Pak Angels Silicon Valley · USA",
    subtitle: "Generative & Agentic AI Training · Cohort 11",
    items: [
      { title: "Generative and Agentic AI Application Developer", batch: "Aug–Oct 2026 · Skilled Performer", issued: "Oct 17, 2026", id: "PAGAI-SP-0148", icon: Sparkles },
    ],
  },
  {
    group: "Udemy",
    subtitle: "Online professional courses",
    items: [
      { title: "Python Certification – The Next Level Python", batch: "Instructor: Ganesh Kadam · 3 hours", issued: "Aug 4, 2026", id: "UC-58716177-98e4-4106-abad-928fc751dcf9", icon: Code2 },
      { title: "Flutter REST API BootCamp: Build 3 Real World Apps", batch: "Instructor: Vapa Academy · 6.5 hours", issued: "Aug 4, 2026", id: "UC-969a3e75-6849-4119-8bbf-90c742167543", icon: Code2 },
      { title: "Python for Machine Learning: The Complete Beginner’s Course", batch: "Instructors: Meta Brains, Skool of AI · 2.5 hours", issued: "Aug 4, 2026", id: "UC-5ba81b97-d326-499b-b9a0-1674ad2e70e4", icon: BrainCircuit },
    ],
  },
  {
    group: "AI Institute",
    subtitle: "Online foundational training",
    items: [
      { title: "Artificial Intelligence Basic Course", batch: "8-week online course", issued: "Jun 17, 2026", id: "CERT A170626064", icon: BrainCircuit },
    ],
  },
];

const languages = [
  { name: "English", level: "Beginner" },
  { name: "Urdu", level: "Fluent" },
  { name: "Sindhi", level: "Fluent" },
];

export default function About() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#070b14] text-slate-100">
      <section className="relative border-b border-white/10 px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 about-grid opacity-50" />
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl about-float" />
        <div className="relative mx-auto max-w-6xl">
          <p className="about-reveal mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.2em] text-cyan-300">
            <Sparkles size={14} /> About the developer
          </p>
          <h1 className="about-reveal about-delay-1 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Building useful digital products with{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">code and AI.</span>
          </h1>
          <p className="about-reveal about-delay-2 mt-7 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            I’m a full-stack developer and AI-focused builder from Dadu, Sindh, Pakistan, and the founder of SK DEV TEAM. I enjoy turning practical problems into websites, applications, dashboards, and AI-powered solutions.
          </p>
          <div className="about-reveal about-delay-3 mt-8 flex flex-wrap gap-3">
            {["Full-Stack Development", "Artificial Intelligence", "Cloud & Data"].map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/[.04] px-4 py-2 text-sm text-slate-300">{tag}</span>
            ))}
          </div>
          <div className="mt-10 flex items-center gap-2 text-sm text-slate-400">
            <MapPin size={16} className="text-cyan-300" /> Dadu, Sindh, Pakistan
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0b1220] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-300">My approach</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Learn through building. Improve through practice.</h2>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[.035] p-6 sm:p-8">
            <p className="leading-8 text-slate-300">I’m interested in creating technology that solves practical problems for people, schools and businesses. My journey combines a foundation in information technology with continuous hands-on learning in web development, Python and AI.</p>
            <p className="mt-4 leading-8 text-slate-300">As the founder of SK DEV TEAM, I’m working toward building useful digital products, improving my engineering skills and growing through real project experience.</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-300">Learning journey</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Education & qualifications</h2>
            <p className="mt-4 leading-7 text-slate-400">A foundation in information technology and office automation, complemented by ongoing learning in software development and AI.</p>
          </div>
          <div className="space-y-4">
            {qualifications.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="about-card group rounded-2xl border border-white/10 bg-white/[.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[.06]" style={{ animationDelay: `${index * 120}ms` }}>
                  <div className="flex gap-4">
                    <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-300"><Icon size={22} /></div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm text-cyan-200">{item.provider}</p>
                      <p className="mt-1 text-sm text-slate-400">{item.institute}</p>
                      <p className="mt-3 text-xs leading-6 text-slate-500">{item.detail}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0b1220] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-300">Professional learning</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Certifications & training</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400">Selected courses and training across software development, cloud computing, data analytics and artificial intelligence.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {certificates.map((group, groupIndex) => (
              <section key={group.group} className="about-card rounded-2xl border border-white/10 bg-white/[.035] p-6 transition duration-300 hover:border-cyan-300/30" style={{ animationDelay: `${groupIndex * 100}ms` }}>
                <div className="mb-5 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2 text-cyan-300"><BadgeCheck size={18} /><span className="text-xs font-semibold uppercase tracking-wider">Training provider</span></div>
                  <h3 className="mt-2 text-xl font-bold text-white">{group.group}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{group.subtitle}</p>
                </div>
                <div className="space-y-5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <article key={item.id} className="flex gap-3">
                        <div className="mt-1 text-cyan-300"><Icon size={18} /></div>
                        <div className="min-w-0">
                          <h4 className="font-semibold leading-6 text-slate-100">{item.title}</h4>
                          <p className="mt-1 text-xs leading-5 text-slate-400">{item.batch}</p>
                          <p className="mt-1 text-xs text-slate-500">Issued: {item.issued}</p>
                          <p className="mt-1 break-all font-mono text-[10px] text-slate-600">Certificate ID: {item.id}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
          <p className="mt-6 text-xs leading-6 text-slate-500">Certificate details are displayed as supplied. DigiSkills verification is available at <a className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-4 hover:text-cyan-200" href="https://digiskills.pk/verify" target="_blank" rel="noreferrer">digiskills.pk/verify</a>. Other verification links were not included in the supplied details.</p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-3"><Languages className="text-cyan-300" size={24} /><h2 className="text-2xl font-bold">Languages</h2></div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {languages.map((language) => <div key={language.name} className="rounded-xl border border-white/10 bg-white/[.035] p-4 text-center"><p className="font-semibold">{language.name}</p><p className="mt-1 text-xs text-slate-400">{language.level}</p></div>)}
            </div>
          </div>
          <div className="rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/10 to-blue-500/5 p-7">
            <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-300">What I’m working toward</p>
            <h2 className="mt-3 text-2xl font-bold">Learning by building.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">My focus is to keep strengthening my engineering fundamentals, build reliable products, and use AI thoughtfully to solve real business and community problems.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
