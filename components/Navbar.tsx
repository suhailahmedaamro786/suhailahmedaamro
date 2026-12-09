"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Github, Linkedin } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/90 shadow-sm shadow-slate-900/5 backdrop-blur-xl transition-colors duration-300 dark:border-gray-800/80 dark:bg-gray-900/90">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="group inline-flex items-center gap-2 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-500" aria-label="Suhail Ahmed Aamro — Home"><Image src="/sa-logo.svg" alt="SA — Suhail Ahmed Aamro" width={42} height={42} priority className="h-10 w-10 rounded-xl shadow-lg shadow-cyan-500/10 transition duration-300 group-hover:scale-105 group-hover:rotate-3 group-hover:shadow-cyan-500/30" /><span className="hidden text-sm font-bold tracking-wide text-gray-800 transition-colors group-hover:text-cyan-500 dark:text-gray-100 sm:inline">Suhail Ahmed <span className="text-cyan-500">Aamro</span></span></Link>

          <div className="hidden items-center space-x-5 md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}
                  className={`relative rounded-sm py-2 transition-all duration-300 hover:-translate-y-0.5 hover:text-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-500 dark:hover:text-primary-400 ${active ? "font-semibold text-primary-600 dark:text-primary-400" : "text-gray-700 dark:text-gray-300"}`}>
                  {link.label}
                </Link>
              );
            })}
            <div className="flex items-center space-x-3 border-l border-gray-200 pl-5 dark:border-gray-700">
              <a href="https://github.com/suhailahmedaamro786" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-gray-700 transition-colors hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400"><Github size={20} /></a>
              <a href="https://www.linkedin.com/in/suhail-ahmed-aamro-623863279/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-gray-700 transition-colors hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400"><Linkedin size={20} /></a>
              <ThemeToggle />
            </div>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button type="button" onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:text-gray-200 dark:hover:bg-gray-800"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen} aria-controls="mobile-navigation">
              {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        <div id="mobile-navigation" aria-label="Mobile navigation" hidden={!isMenuOpen} className="w-full border-t border-gray-200 py-4 dark:border-gray-800 md:hidden">
            <div className="grid gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 ${active ? "bg-primary-50 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300" : "text-gray-700 dark:text-gray-200"}`}>
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-4 border-t border-gray-200 px-3 pt-4 dark:border-gray-800">
              <a href="https://github.com/suhailahmedaamro786" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-gray-600 hover:text-primary-600 dark:text-gray-300"><Github size={20} /></a>
              <a href="https://www.linkedin.com/in/suhail-ahmed-aamro-623863279/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-gray-600 hover:text-primary-600 dark:text-gray-300"><Linkedin size={20} /></a>
            </div>
        </div>
      </div>
    </nav>
  );
}
