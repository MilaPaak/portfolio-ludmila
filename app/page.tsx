import Image from "next/image";

export default function Home() {
  const hardSkills = [
    "HTML",
    "CSS",
    "SCSS / Sass",
    "Tailwind CSS",
    "Bootstrap",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "jQuery",
    "C#",
    "ASP.NET",
    "Razor Pages",
    "MVC",
    "Git",
    "Azure DevOps",
    "REST APIs",
    "WordPress",
    "CMS Development",
    "E-Commerce",
    "Responsive Webdesign",
  ];

  const softSkills = [
    "Strukturierte Arbeitsweise",
    "Selbstständigkeit",
    "Kreativität",
    "Lernbereitschaft",
    "Belastbarkeit",
    "Eigenverantwortung",
  ];

  const projects = [
  {
    title: "E-Commerce & Kundenprojekte",
    text: "Mitwirkung an der Umsetzung zahlreicher E-Commerce- und Webprojekte für verschiedene Kunden. Fokus auf Frontend-Entwicklung, UI/UX Optimierung, responsive Design und technische Integration im ASP.NET Umfeld.",
    link: "https://www.lms-sport.de/referenzen/"
  },
  {
    title: "Frontend-Projekte im ASP.NET Umfeld",
    text: "Entwicklung und Anpassung moderner Weboberflächen mit ASP.NET, Razor Pages, JavaScript und SCSS. Umsetzung dynamischer Komponenten und Optimierung der Benutzerfreundlichkeit.",
  },
  {
    title: "UI / UX & Webdesign",
    text: "Konzeption und Gestaltung benutzerfreundlicher Interfaces mit Fokus auf Struktur, visuelle Qualität und optimale User Experience – von der Idee bis zur Umsetzung.",
  },
];

  const experience = [
    {
      title: "Frontend Developerin",
      period: "8+ Jahre Erfahrung",
      text: "Langjährige Erfahrung in der Entwicklung moderner Frontends mit Fokus auf Webtechnologien, sauberen Code, responsive Layouts und benutzerfreundliche Oberflächen.",
    },
    {
      title: "Grafikerin / Mediengestalterin",
      period: "5 Jahre Erfahrung",
      text: "Fundierte Erfahrung in Gestaltung, visueller Kommunikation und digitalem Design mit einem sicheren Gespür für Layout, Typografie und Benutzerführung.",
    },
    {
      title: "Technik trifft Design",
      period: "Mein Profil",
      text: "Ich verbinde technisches Know-how mit gestalterischer Erfahrung und entwickle dadurch Webseiten, die funktional, modern und visuell überzeugend sind.",
    },
  ];

  return (
    <main className="font-body min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-heading text-lg tracking-tight">
            Ludmila Paak
          </a>

          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#ueber-mich" className="transition hover:text-white">
              Über mich
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#erfahrung" className="transition hover:text-white">
              Erfahrung
            </a>
            <a href="#projekte" className="transition hover:text-white">
              Projekte
            </a>
            <a href="#kontakt" className="transition hover:text-white">
              Kontakt
            </a>
          </nav>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.35),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.25),transparent_30%)]" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.3fr_0.7fr] md:items-center md:py-28">
          <div>
            <p className="mb-4 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1 text-sm text-slate-300">
              8+ Jahre Frontend · 5 Jahre Design
            </p>

            <h1 className="font-heading text-4xl leading-tight sm:text-6xl">
              Frontend Developerin <br />
              <span className="text-indigo-400">mit Design-DNA</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
              Frontend Developerin mit über 8 Jahren Erfahrung in moderner
              Webentwicklung sowie 5 Jahren Erfahrung im Bereich Grafikdesign
              und Mediengestaltung. Ich verbinde technisches Know-how mit einem
              starken Gespür für Design, Struktur und User Experience.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projekte"
                className="rounded-2xl bg-indigo-500 px-6 py-3 font-medium text-white transition hover:bg-indigo-400"
              >
                Projekte ansehen
              </a>
              <a
                href="#kontakt"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
              >
                Kontakt
              </a>
            </div>

          </div>

          <div className="flex justify-center md:justify-end">
            <div className="group relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 via-cyan-400/20 to-emerald-400/30 blur-2xl opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />

              <div className="relative h-72 w-72 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/30 transition duration-500 group-hover:-translate-y-2 group-hover:shadow-indigo-500/20 sm:h-80 sm:w-80">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 opacity-70" />

                <Image
                  src="/profilbild-lp.jpg"
                  alt="Profilbild von Ludmila Paak"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1"
                  priority
                />
                <div className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ueber-mich" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-indigo-300">
              Über mich
            </p>
            <h2 className="font-heading text-3xl">
              Frontend, Design und Nutzererlebnis
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              Ich entwickle moderne und benutzerfreundliche Webanwendungen mit
              Fokus auf klare Strukturen, responsive Umsetzung und sauberen
              Code. Durch meinen Hintergrund im Design bringe ich zusätzlich
              ein sicheres Gespür für visuelle Qualität und Benutzerführung mit.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/20">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-emerald-300">
              Mein Schwerpunkt
            </p>
            <h2 className="font-heading text-3xl">
              Microsoft Stack, Frontend und UI
            </h2>
            <p className="mt-5 leading-8 text-slate-300">
              Besonders wohl fühle ich mich in der Frontend-Entwicklung mit
              Technologien wie TypeScript, React, Next.js sowie im ASP.NET-Umfeld
              mit C# und Razor Pages. Ich arbeite gerne strukturiert,
              lösungsorientiert und mit Blick auf ein professionelles
              Endergebnis.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-indigo-300">
            Skills
          </p>
          <h2 className="font-heading text-3xl">Technologien und Kenntnisse</h2>

          <div className="mt-8">
            <h3 className="font-heading mb-4 text-lg text-slate-200">
              Hard Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {hardSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-100 transition hover:scale-105 hover:bg-indigo-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className="font-heading mb-4 text-lg text-slate-200">
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-100 transition hover:scale-105 hover:bg-emerald-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="erfahrung" className="mx-auto max-w-6xl px-6 py-20">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-emerald-300">
          Erfahrung
        </p>
        <h2 className="font-heading text-3xl">Mein Profil in Kürze</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {experience.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-sm text-slate-400">{item.period}</p>
              <h3 className="font-heading mt-2 text-xl">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projekte" className="mx-auto max-w-6xl px-6 py-20">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-indigo-300">
          Projekte
        </p>
        <h2 className="font-heading text-3xl">Ausgewählte Arbeiten</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="cursor-pointer rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-2 hover:bg-white/10 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <h3 className="font-heading text-xl">{project.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{project.text}</p>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  className="mt-4 inline-block text-indigo-400 hover:underline"
                >
                  Referenzen ansehen →
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="kontakt" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-emerald-500/10 p-8">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-slate-300">
            Kontakt
          </p>
          <h2 className="font-heading text-3xl">Lass uns ins Gespräch kommen</h2>
          <p className="mt-5 max-w-2xl leading-8 text-slate-300">
            Ich freue mich über die Möglichkeit, mich persönlich vorzustellen
            und mehr über spannende Aufgaben und Perspektiven zu erfahren.
          </p>

          <p className="mt-4 text-sm text-slate-400">
            Verfügbar für neue Projekte und spannende Herausforderungen
          </p>

          <div className="mt-8 space-y-3 text-slate-200">
            <p>E-Mail: l.paak@gmx.net</p>
            <p>XING: xing.com/profile/Ludmila_Paak</p>
            <p>Standort: Deutschland</p>
          </div>
        </div>
      </section>
    </main>
  );
}