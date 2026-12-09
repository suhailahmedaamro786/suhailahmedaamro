import type { Metadata } from "next";
import { Mail, Phone, MapPin, Briefcase, MessageCircle, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Suhail Ahmed Aamro",
  description: "Contact Suhail Ahmed Aamro and SK DEV TEAM in Dadu, Pakistan about websites, software, e-commerce, dashboards and AI projects.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Suhail Ahmed Aamro", description: "Get in touch about a software, web development or AI project.", url: "/contact", type: "website" },
};

const contactOptions = [
  {
    title: "Email",
    detail: "suhailahmedaamro786@gmail.com",
    href: "mailto:suhailahmedaamro786@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    title: "Phone / WhatsApp",
    detail: "+92 315 3558383",
    href: "https://wa.me/923153558383",
    icon: Phone,
    external: true,
  },
];

export default function Contact() {
  return (
    <div className="min-h-screen">
      <section className="section-padding relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800">
        <div className="container-custom relative mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">
            SK DEV TEAM · Dadu, Sindh
          </p>
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">
            Let's <span className="gradient-text">Connect</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-700 dark:text-gray-300">
            Have a website, software or AI project in mind? Share your idea and
            requirements. You can reach me directly through email or WhatsApp.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-8">
            <h2 className="mb-2 text-2xl font-bold">Contact Details</h2>
            <p className="mb-6 text-sm leading-6 text-gray-600 dark:text-gray-300">
              Choose the channel that works best for your project enquiry.
            </p>

            <div className="space-y-4">
              {contactOptions.map(({ title, detail, href, icon: Icon, external }) => (
                <a
                  key={title}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={`${title}: ${detail}`}
                  className="group flex min-w-0 items-center gap-4 rounded-xl border border-gray-200 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-400 hover:bg-primary-50 dark:border-gray-700 dark:hover:bg-gray-700"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-primary-300">
                    <Icon size={21} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{title}</span>
                    <span className="block break-all text-sm text-gray-600 dark:text-gray-300">
                      {detail}
                    </span>
                  </span>
                  <ExternalLink className="ml-auto shrink-0 text-gray-400 transition-colors group-hover:text-primary-600" size={16} />
                </a>
              ))}

              <div className="flex items-center gap-4 rounded-xl border border-transparent p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-gray-700 dark:text-primary-300">
                  <MapPin size={21} />
                </span>
                <span>
                  <span className="block font-semibold">Location</span>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Dadu, Sindh, Pakistan
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-primary-700 to-blue-800 p-7 text-white shadow-lg sm:p-10">
            <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Briefcase size={30} />
            </span>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-blue-100">
              Let's discuss your idea
            </p>
            <h2 className="mb-4 text-3xl font-bold">What can we build together?</h2>
            <p className="mb-6 leading-7 text-blue-100">
              Website development, e-commerce, dashboards, school management
              systems, custom web applications and AI-powered workflows.
            </p>
            <div className="mb-7 flex items-start gap-3 text-sm leading-6 text-blue-100">
              <MessageCircle className="mt-0.5 shrink-0" size={18} />
              Send a short description of your project, its goals and the features
              you need.
            </div>
            <a
              href="https://wa.me/923153558383?text=Hi%20Suhail%2C%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-primary-700 transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <MessageCircle size={18} />
              Message on WhatsApp
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
