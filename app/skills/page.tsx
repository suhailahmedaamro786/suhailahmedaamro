"use client";

import { Code, Server, Briefcase, MessageSquare } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code className="text-primary-600 dark:text-primary-400" size={32} />,
      skills: [
        { name: "HTML5" },
        { name: "CSS3" },
        { name: "Tailwind CSS" },
        { name: "React.js" },
        { name: "Next.js" },
        { name: "TypeScript" },
      ],
    },
    {
      title: "Backend & Tools",
      icon: <Server className="text-primary-600 dark:text-primary-400" size={32} />,
      skills: [
        { name: "Python" },
        { name: "Node.js" },
        { name: "Sanity CMS" },
        { name: "Streamlit" },
        { name: "MongoDB" },
        { name: "PostgreSQL (Neon)" },
        { name: "Google Colab" },
        { name: "Firebase" },
        { name: "Git & GitHub" },
        { name: "Vercel" },
        { name: "Docusaurus" },
      ],
    },
    {
      title: "Office & Professional",
      icon: <Briefcase className="text-primary-600 dark:text-primary-400" size={32} />,
      skills: [
        { name: "MS Word" },
        { name: "MS Excel" },
        { name: "MS PowerPoint" },
        { name: "MS Outlook" },
        { name: "Documentation" },
      ],
    },
    {
      title: "Soft Skills",
      icon: <MessageSquare className="text-primary-600 dark:text-primary-400" size={32} />,
      skills: [
        { name: "Communication" },
        { name: "Teamwork" },
        { name: "Problem Solving" },
        { name: "Time Management" },
        { name: "Adaptability" },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400">Technical toolkit</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Skills & <span className="gradient-text">Technologies</span>
            </h1>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Technologies and tools I have worked with, practiced and continue to develop.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Categories */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-10 rounded-2xl border border-primary-200 bg-primary-50 p-5 text-sm leading-6 text-primary-900 dark:border-primary-900 dark:bg-primary-950/40 dark:text-primary-100">
            Skill levels are not represented as percentages. This page focuses on tools and areas I have practiced and used in projects, while I continue improving my engineering fundamentals.
          </div>
          <div className="space-y-16">
            {skillCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="max-w-4xl mx-auto">
                <div className="flex items-center gap-3 mb-8">
                  {category.icon}
                  <h2 className="text-3xl font-bold">{category.title}</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Icons */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">
              Technologies I <span className="gradient-text">Work With</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {[
                { name: "React", emoji: "⚛️", color: "from-blue-400 to-cyan-500" },
                { name: "Next.js", emoji: "▲", color: "from-gray-700 to-gray-900" },
                { name: "TypeScript", emoji: "📘", color: "from-blue-500 to-blue-700" },
                { name: "Python", emoji: "🐍", color: "from-yellow-400 to-blue-500" },
                { name: "Node.js", emoji: "🟢", color: "from-green-500 to-green-700" },
                { name: "Tailwind", emoji: "🎨", color: "from-teal-400 to-cyan-500" },
                { name: "MongoDB", emoji: "🍃", color: "from-green-400 to-green-600" },
                { name: "PostgreSQL", emoji: "🐘", color: "from-blue-600 to-indigo-600" },
                { name: "Firebase", emoji: "🔥", color: "from-orange-400 to-yellow-500" },
                { name: "Sanity", emoji: "✨", color: "from-red-400 to-pink-500" },
                { name: "Vercel", emoji: "▲", color: "from-black to-gray-700" },
                { name: "Streamlit", emoji: "🚀", color: "from-red-500 to-pink-600" },
                { name: "Git", emoji: "📦", color: "from-orange-500 to-red-600" },
                { name: "GitHub", emoji: "🐙", color: "from-purple-600 to-indigo-700" },
                { name: "VS Code", emoji: "💻", color: "from-blue-600 to-blue-800" },
                { name: "Figma", emoji: "🎨", color: "from-purple-500 to-pink-500" },
                { name: "Docusaurus", emoji: "🦖", color: "from-green-400 to-emerald-600" },
                { name: "Stripe", emoji: "💳", color: "from-purple-600 to-indigo-600" },
                { name: "Neon", emoji: "⚡", color: "from-cyan-400 to-blue-500" },
                { name: "Clark", emoji: "📊", color: "from-orange-400 to-red-500" },
                { name: "MS Office", emoji: "📊", color: "from-blue-500 to-indigo-600" },
              ].map((tech, index) => (
                <div
                  key={index}
                  className="group bg-white dark:bg-gray-800 rounded-xl p-6 border-2 border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 cursor-pointer relative overflow-hidden"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  <div className="text-5xl mb-3 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">{tech.emoji}</div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-blue-500 transition-all duration-300">{tech.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
