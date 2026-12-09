import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Suhail Ahmed Aamro",
  description: "Explore 13 portfolio projects, selected case studies, technology stacks and live demos by Suhail Ahmed Aamro.",
  openGraph: {
    title: "Projects | Suhail Ahmed",
    description: "Selected software projects with live demos and technology details.",
    type: "website",
  },
};

const projects = [
  {
    title: "D-Pizza — Online Restaurant Website",
    description: "Restaurant website showcasing menu categories and helping customers place orders through WhatsApp, without forcing customers to create accounts.",
    tech: ["Next.js", "React", "Sanity CMS", "WhatsApp"],
    category: "Restaurant / E-Commerce",
    liveUrl: "https://www.d-pizza.shop/",
    image: "/image.png",
  },
  {
    title: "Education Hub",
    description: "Educational platform bringing learning resources, articles and job or internship opportunities together in one accessible website.",
    tech: ["Next.js", "React", "TypeScript", "Vercel"],
    category: "Education Platform",
    liveUrl: "https://education-hub-dusky.vercel.app/",
    image: "/education-hub.png",
  },
  {
    title: "Dadu Chamber of Commerce & Industry (DCCID)",
    description: "A digital platform for the Dadu Chamber of Commerce & Industry, presenting chamber information and supporting the local business community.",
    tech: ["Next.js", "React", "TypeScript", "Vercel"],
    category: "Business / Chamber Platform",
    liveUrl: "https://dccid.vercel.app/",
    image: "/dccid.png",
  },
  {
    title: "Aspire Health International — Nursing Education & Licensure",
    description: "An international nursing education and admissions platform for Gulf nursing and NCLEX-RN preparation, with online applications, application tracking, administrative governance and an AI voice guide.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "AI Voice Assistant"],
    category: "Healthcare / Education Platform",
    liveUrl: "https://aspire-health-international.vercel.app/",
    image: "/aspire-health-ai-guide.jpeg",
  },
  {
    title: "SK Perfumes — Luxury Fragrances E-Commerce",
    description: "A luxury fragrance storefront with product catalogues, product details, persistent cart and wishlist, and WhatsApp checkout for customers in Pakistan.",
    tech: ["React 19", "TypeScript", "Tailwind CSS", "Vite", "WhatsApp"],
    category: "E-Commerce / Retail",
    liveUrl: "https://perfume-two-sigma.vercel.app/",
    image: "/sk-perfumes.jpg",
  },

  {
    title: "NPSD School ERP",
    description: "Multi-portal school management platform for student, teacher and admin workflows, including admissions, attendance, results, digital ID cards and role-based access.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "QR"],
    category: "School ERP / SaaS",
    liveUrl: "https://student-portal-chi-navy.vercel.app/",
    image: "/NPSD School ERP.svg",
    portalLinks: [
      { label: "Student Portal", url: "https://student-portal-chi-navy.vercel.app/" },
      { label: "Teacher Portal", url: "https://npsd-teacher.vercel.app/" },
      { label: "Admin Portal", url: "https://npsd-admin-dashboard.vercel.app/" },
    ],
  },
  {
    title: "University AI Assistant",
    description: "Conversational assistant concept for university information and academic guidance, presented through a responsive web interface.",
    tech: ["Next.js", "TypeScript", "AI", "Tailwind CSS"],
    category: "AI Application",
    liveUrl: "https://aamro-university-agent.vercel.app/",
    image: "/NEXT.JS/University Assistant.png",
  },
  {
    title: "Physical AI & Humanoid Robotics Platform",
    description: "Structured learning and documentation website focused on Physical AI, robotics concepts and humanoid systems.",
    tech: ["Next.js", "TypeScript", "Documentation", "Vercel"],
    category: "AI / Documentation",
    liveUrl: "https://book-skp-claude.vercel.app/",
    image: "/NEXT.JS/physical AI & Humanoid Robotics.png",
  },
  {
    title: "E-Commerce Book Store",
    description: "Online bookstore experience with a product catalogue and e-commerce shopping workflows.",
    tech: ["Next.js", "TypeScript", "Sanity CMS", "Tailwind CSS"],
    category: "E-Commerce",
    liveUrl: "https://final-hackthoon-2-ska-git-main-suhailahmedaamros-projects.vercel.app/",
    image: "/NEXT.JS/E-Commerce website.png",
  },
  {
    title: "NJV School Management System",
    description: "Web-based school workflow project focused on student registration and school administration tasks.",
    tech: ["Next.js", "TypeScript", "Database", "Tailwind CSS"],
    category: "Management System",
    liveUrl: "https://njv-school.vercel.app/",
    image: "/NEXT.JS/NJV Form.png",
  },
  {
    title: "GDP Dashboard",
    description: "Interactive economic data dashboard for exploring country comparisons and historical GDP trends.",
    tech: ["Python", "Streamlit", "Pandas", "Plotly"],
    category: "Python Application",
    liveUrl: "https://gdp-dashboard-uskmsgizln.streamlit.app/",
    image: "/PY/GDP.png",
  },
  {
    title: "Python Projects Collection",
    description: "A collection of interactive Python utilities and mini-projects presented in a single Streamlit application.",
    tech: ["Python", "Streamlit", "Pandas", "Plotly"],
    category: "Python Application",
    liveUrl: "https://suhailahmedaamro-python-projects-projects-60ybw3.streamlit.app/",
    image: "/PY/Multiple Projects.png",
  },
  {
    title: "Personal Library Manager",
    description: "Book catalogue and reading tracker with collection statistics and data visualizations.",
    tech: ["Python", "Streamlit", "Pandas", "Plotly"],
    category: "Python Application",
    liveUrl: "https://suhailahmedaamro-library-manager-py-library-manager-txxaiw.streamlit.app/",
    image: "/PY/Personal Library Manger.png",
  },
];

export default function Projects() {
  const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
  return (
    <div className="min-h-screen">
      <section className="section-padding bg-gradient-to-br from-primary-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">Selected work</p>
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">My <span className="gradient-text">Projects</span></h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-700 dark:text-gray-300">A curated showcase of completed and deployed web applications, AI tools, education platforms, management systems and Python projects. Open a live demo to explore each project.</p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm dark:border-gray-700 dark:bg-gray-800/80">
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{projects.length}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Portfolio projects</p>
            </div>
            <div className="rounded-xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm dark:border-gray-700 dark:bg-gray-800/80">
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{categories.length - 1}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Project categories</p>
            </div>
            <div className="rounded-xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm dark:border-gray-700 dark:bg-gray-800/80">
              <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">Live</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Demo links available</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding bg-slate-950 text-white">
        <div className="container-custom">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Selected case studies</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">How I approach real project work</h2>
            <p className="mt-4 leading-7 text-slate-300">A closer look at the problem space, implementation focus and user-facing capabilities of selected portfolio projects. Details are limited to the features represented in each project description.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[.07]">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">01 · Restaurant / Ordering</span>
              <h3 className="mt-3 text-xl font-bold">D-Pizza</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">Project need:</strong> Give customers a simple way to explore restaurant menu categories and start an order without creating an account.</p>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">Implementation focus:</strong> A restaurant website with menu presentation and WhatsApp-based order handoff.</p>
              <div className="mt-4 flex flex-wrap gap-2">{["Next.js","React","Sanity CMS","WhatsApp"].map((tag) => <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-cyan-100">{tag}</span>)}</div>
              <a href="https://www.d-pizza.shop/" target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-cyan-300 hover:text-white">Explore live project <ExternalLink size={15}/></a>
            </article>
            <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[.07]">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">02 · Healthcare / Education</span>
              <h3 className="mt-3 text-xl font-bold">Aspire Health International</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">Project need:</strong> Present nursing education, admissions and licensure preparation information in one digital platform.</p>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">Implementation focus:</strong> Online applications, application tracking, administrative workflows and an AI voice guide.</p>
              <div className="mt-4 flex flex-wrap gap-2">{["Next.js","TypeScript","Supabase","PostgreSQL","AI voice"].map((tag) => <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-cyan-100">{tag}</span>)}</div>
              <a href="https://aspire-health-international.vercel.app/" target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-cyan-300 hover:text-white">Explore live project <ExternalLink size={15}/></a>
            </article>
            <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[.07]">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">03 · Retail / E-Commerce</span>
              <h3 className="mt-3 text-xl font-bold">SK Perfumes</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">Project need:</strong> Present a fragrance catalogue with a convenient shopping experience for customers.</p>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">Implementation focus:</strong> Product details, persistent cart and wishlist, and WhatsApp checkout.</p>
              <div className="mt-4 flex flex-wrap gap-2">{["React 19","TypeScript","Tailwind CSS","Vite","WhatsApp"].map((tag) => <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-cyan-100">{tag}</span>)}</div>
              <a href="https://perfume-two-sigma.vercel.app/" target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-cyan-300 hover:text-white">Explore live project <ExternalLink size={15}/></a>
            </article>
            <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[.07]">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">04 · School ERP</span>
              <h3 className="mt-3 text-xl font-bold">NPSD School ERP</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">Project need:</strong> Organize school workflows for students, teachers and administrators through separate portals.</p>
              <p className="mt-3 text-sm leading-6 text-slate-300"><strong className="text-white">Implementation focus:</strong> Admissions, attendance, results, digital ID cards and role-based access across portal experiences.</p>
              <div className="mt-4 flex flex-wrap gap-2">{["Next.js","TypeScript","Supabase","PostgreSQL","QR"].map((tag) => <span key={tag} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-cyan-100">{tag}</span>)}</div>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a href="https://student-portal-chi-navy.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-cyan-300 hover:text-white">Student ↗</a>
                <a href="https://npsd-teacher.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-cyan-300 hover:text-white">Teacher ↗</a>
                <a href="https://npsd-admin-dashboard.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-cyan-300 hover:text-white">Admin ↗</a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">Project Gallery</h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Browse the work by category and open the live demos.</p>
            </div>
            <span className="rounded-full border border-primary-200 px-3 py-1 text-sm font-medium text-primary-700 dark:border-primary-800 dark:text-primary-300">{projects.length} projects</span>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.title} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-950/10 dark:border-gray-700 dark:bg-gray-800" style={{ animation: `fadeInUp .5s ease-out ${index * .04}s both` }}>
              {project.image ? (
                <div className="relative h-52 w-full overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <Image src={project.image} alt={`${project.title} project preview`} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
                </div>
              ) : (
                <div className="flex h-52 w-full items-center justify-center border-b border-dashed border-gray-300 bg-gray-50 text-sm text-gray-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-400">
                  Real project screenshot coming soon
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">{project.category}</span>
                <h2 className="mb-3 mt-2 text-xl font-bold">{project.title}</h2>
                <p className="mb-4 text-sm leading-6 text-gray-600 dark:text-gray-400">{project.description}</p>
                <div className="mb-5 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs dark:bg-gray-700">{tech}</span>)}</div>
                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 text-sm"><ExternalLink size={16} /> Live Demo</a>
                  {project.portalLinks?.map((portal) => <a key={portal.label} href={portal.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-primary-200 px-3 py-1.5 text-xs text-primary-700 transition-colors hover:bg-primary-50 dark:border-primary-800 dark:text-primary-300 dark:hover:bg-gray-700">{portal.label} ↗</a>)}
                </div>
              </div>
            </article>
          ))}
          </div>
        </div>
      </section>
    </div>
  );
}
