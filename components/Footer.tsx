import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail, Phone, MapPin, MessageCircle, ArrowUpRight, FileText } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />
      <div className="container-custom relative px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="Suhail Ahmed Aamro — Home" className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500">
              <Image src="/sa-logo.svg" alt="SA monogram" width={48} height={48} className="h-12 w-12 rounded-xl shadow-lg shadow-cyan-500/10 transition duration-300 group-hover:scale-105 group-hover:rotate-3" />
              <span className="text-lg font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">Suhail Ahmed <span className="gradient-text">Aamro</span></span>
            </Link>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
              Full-stack development and AI engineering portfolio. Building practical digital products as Founder of SK DEV TEAM.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[.16em] text-cyan-700 dark:text-cyan-300">SK DEV TEAM · Dadu, Pakistan</p>
            <a href="/Suhail_Ahmed_Aamro_Resume_Updated.pdf" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 px-4 py-2.5 text-sm font-semibold text-cyan-700 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-500/10 dark:text-cyan-300">
              <FileText size={17} /> View updated resume <ArrowUpRight size={15} />
            </a>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[.18em] text-slate-900 dark:text-white">Explore</h3>
            <ul className="mt-5 space-y-3">
              {links.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300">{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[.18em] text-slate-900 dark:text-white">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex min-w-0 items-start gap-3"><Mail size={18} className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-400" /><a href="mailto:suhailahmedaamro786@gmail.com" className="break-all transition-colors hover:text-cyan-600 dark:hover:text-cyan-300">suhailahmedaamro786@gmail.com</a></li>
              <li className="flex items-center gap-3"><Phone size={18} className="shrink-0 text-cyan-600 dark:text-cyan-400" /><a href="tel:+923153558383" className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-300">+92 315 3558383</a></li>
              <li className="flex items-center gap-3"><MapPin size={18} className="shrink-0 text-cyan-600 dark:text-cyan-400" /><span>Dadu, Sindh, Pakistan</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-5 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500 dark:text-slate-500">© {currentYear} Suhail Ahmed Aamro. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="https://github.com/suhailahmedaamro786" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full border border-slate-200 p-2.5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:hover:text-cyan-300"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/suhail-ahmed-aamro-623863279/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full border border-slate-200 p-2.5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:hover:text-cyan-300"><Linkedin size={18} /></a>
            <a href="https://wa.me/923153558383" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="rounded-full border border-slate-200 p-2.5 transition duration-300 hover:-translate-y-1 hover:border-green-400 hover:text-green-600 dark:border-slate-700 dark:hover:text-green-300"><MessageCircle size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
