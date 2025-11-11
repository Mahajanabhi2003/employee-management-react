import React from "react";

/**
 * AboutPage.jsx
 * Single-file React component for a modern About page.
 * - TailwindCSS classes (no imports required here)
 * - Default export component
 * - Accepts props to customize name, role, bio, avatar, links, and skills
 */

export default function AboutPage({
  name = "Abhishek Mahajan",
  role = "Full‑Stack Developer",
  location = "Nagpur, India",
  avatar = "https://via.placeholder.com/320",
  bio = `I build clean, accessible web apps and tools. I love turning complex problems into simple,
  elegant solutions. Outside of code I enjoy reading, fitness, and learning new technologies.`,
  highlights = [
    "5+ years building web apps",
    "Open-source contributor",
    "Experience with React, Django, and cloud deployments",
  ],
  skills = ["React", "JavaScript", "TypeScript", "Django", "PostgreSQL", "Docker"],
  social = [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Twitter", href: "https://twitter.com/" },
  ],
}) {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 py-12 px-6 sm:px-12 lg:px-24">
      <article className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
        <header className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 items-center">
          <div className="md:col-span-1 flex justify-center">
            <img
              src={avatar}
              alt={`${name} avatar`}
              className="w-40 h-40 rounded-full object-cover ring-4 ring-offset-2 ring-gray-100 shadow-sm"
            />
          </div>

          <div className="md:col-span-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">{name}</h1>
            <p className="mt-2 text-lg text-indigo-600 font-medium">{role} — <span className="text-gray-600">{location}</span></p>

            <p className="mt-4 text-gray-700 leading-relaxed whitespace-pre-line">{bio}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 text-sm font-medium hover:shadow-md"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </header>

        <section className="border-t border-gray-100 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold">About</h2>
            <p className="mt-3 text-gray-600 leading-relaxed">
              {`I focus on creating delightful user experiences with robust backend systems. I enjoy collaborating with
              product and design teams to ship well-tested features and iterate fast.`}
            </p>

            <div className="mt-6">
              <h3 className="text-md font-medium text-gray-800">Quick highlights</h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-indigo-500/90" aria-hidden />
                    <span className="text-gray-700">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-md font-medium text-gray-800">Experience snapshot</h3>
              <div className="mt-4 space-y-4">
                <div className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                  <p className="text-sm text-gray-600">Built end-to-end features for user-facing dashboards, including analytics and role-based access.</p>
                </div>

                <div className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                  <p className="text-sm text-gray-600">Automated CI/CD pipelines and containerized services for resilient deployments.</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-md font-medium text-gray-800">Call to action</h3>
              <p className="mt-2 text-gray-600">Interested in collaborating? <a href="#contact" className="text-indigo-600 font-semibold">Let’s talk</a>.</p>
            </div>
          </div>

          <aside className="p-6 bg-white rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-md font-semibold">Skills</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="px-3 py-1 rounded-full text-sm bg-gray-100 border border-gray-200">{s}</span>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-800">Contact</h4>
              <address className="not-italic mt-2 text-gray-600 text-sm">
                <div>{location}</div>
                <div className="mt-2">
                  <a href="mailto:you@example.com" className="underline">you@example.com</a>
                </div>
              </address>
            </div>
          </aside>
        </section>

        <footer className="p-6 text-center text-sm text-gray-500 border-t border-gray-100">© {new Date().getFullYear()} {name}. Built with care.</footer>
      </article>
    </main>
  );
}
