export default function ResumeSection() {
  const experiences = [
    {
      role: "Software Engineer L2",
      company: "Codinova Technologies",
      period: "Jul 2025 - Present - Hybrid",
      bullets: [
        "Maintained and enhanced 2 production-grade web applications built with Next.js and Vue.js.",
        "Developed and delivered 15+ new features and enhancements across education and SaaS platforms.",
        "Maintained backend services built with Payload CMS, MongoDB, and PostgreSQL, ensuring scalability and reliability.",
        "Integrated and enhanced 20+ REST API endpoints to support new business requirements.",
        "Improved search functionality by implementing and maintaining Elasticsearch for large-scale datasets.",
        "Collaborated with cross-functional teams to resolve production issues, optimize performance, and deliver regular feature releases."
      ]
    },
    {
      role: "Full Stack Developer",
      company: "Excellence Technologies Pvt Ltd",
      period: "May 2023 - Jun 2025 - In Office",
      bullets: [
        "Built 3 production-ready web applications from scratch using Vue.js, Nuxt.js, React, and Laravel.",
        "Maintained and enhanced 2 existing enterprise applications by implementing new features and resolving production issues.",
        "Improved application performance through code optimization, API enhancements, and efficient state management.",
        "Developed 30+ reusable UI components and integrated 25+ REST APIs across multiple client projects.",
        "Implemented multilingual support, authentication flows, and responsive user interfaces for global users.",

      ]
    }
  ];

  const education = [
    {
      school: "Dr. A. P. J. Abdul Kalam Technical University, Lucknow",
      program: "MCA",
      period: "2023 - 2025 - Ghaziabad",
    },
    {
      school: "Mahatma Jyotiba Phule Rohilkhand University, Bareilly  ",
      program: "BCA",
      period: "2019 - 2022 - Bijnor",
    },
  ];

  return (
    <section className="flex pb-10 text-white animate-pageFade">
      <div className="max-w-4xl mx-auto px-6 w-full">
        {/* Technical Skills */}
        <div className="mt-6 mb-20">
          <h2 className="text-3xl font-semibold mb-8 tracking-tight">
            Technical Skills
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 transition-transform duration-200 hover:scale-[1.02]">
              <h3 className="text-sm font-semibold text-white">Languages</h3>
              <p className="text-sm text-neutral-400 mt-2">
                Html, Css, JavaScript, TypeScript
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 transition-transform duration-200 hover:scale-[1.02]">
              <h3 className="text-sm font-semibold text-white">Frameworks</h3>
              <p className="text-sm text-neutral-400 mt-2">
                React.js, Next.js, Vue.js, Nuxt.js, Inertia.js
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 transition-transform duration-200 hover:scale-[1.02]">
              <h3 className="text-sm font-semibold text-white">
                Developer Tools
              </h3>
              <p className="text-sm text-neutral-400 mt-2">
                Git, VS Code, Firebase
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 px-5 py-4 transition-transform duration-200 hover:scale-[1.02]">
              <h3 className="text-sm font-semibold text-white">Libraries</h3>
              <p className="text-sm text-neutral-400 mt-2">
                Redux, Tailwind CSS, Styled Components
              </p>
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="mb-24">
          <h2 className="text-3xl font-semibold mb-8 tracking-tight">
            Experience
          </h2>

          <div className="relative">
            <ul className="space-y-10">
              {experiences.map((exp, index) => {
                const left = index % 2 === 0;
                const isFirst = index === 0;
                const isLast = index === experiences.length - 1;
                const dotPositionClass = isFirst
                  ? "top-6"
                  : isLast
                    ? "bottom-6"
                    : "top-1/2 -translate-y-1/2";
                return (
                  <li key={exp.role} className="relative">
                    {!isFirst && (
                      <div className="absolute left-1/2 -top-5 bottom-1/2 hidden w-px -translate-x-1/2 bg-neutral-700 md:block" />
                    )}
                    {!isLast && (
                      <div className="absolute left-1/2 top-1/2 -bottom-5 hidden w-px -translate-x-1/2 bg-neutral-700 md:block" />
                    )}
                    {isFirst && (
                      <div className="absolute left-1/2 top-6 -bottom-5 hidden w-px -translate-x-1/2 bg-neutral-700 md:block" />
                    )}
                    {isLast && (
                      <div className="absolute left-1/2 -top-5 bottom-6 hidden w-px -translate-x-1/2 bg-neutral-700 md:block" />
                    )}
                    <div
                      className={`absolute left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.35)] md:block ${dotPositionClass}`}
                    />
                    <div className="grid gap-6 md:grid-cols-2">
                      <div
                        className={
                          left
                            ? "md:pr-8 md:text-right"
                            : "md:col-start-2 md:pl-8"
                        }
                      >
                        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 px-6 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:scale-[1.02]">
                          <h3 className="text-lg font-semibold text-white">
                            {exp.role}
                          </h3>
                          <p className="text-sm text-neutral-300 mt-1">
                            {exp.company}
                          </p>
                          <p className="text-xs text-neutral-400 mt-1">
                            {exp.period}
                          </p>
                          <p className="mt-4 text-neutral-400 text-sm leading-relaxed">
                            {exp.bullets.join(" ")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Education */}
        <div>
          <h2 className="text-3xl font-semibold mb-8 tracking-tight">
            Education
          </h2>

          <div className="relative">
            <ul className="space-y-10">
              {education.map((edu, index) => {
                const left = index % 2 === 0;
                const isFirst = index === 0;
                const isLast = index === education.length - 1;
                const dotPositionClass = isFirst
                  ? "top-6"
                  : isLast
                    ? "bottom-6"
                    : "top-1/2 -translate-y-1/2";
                return (
                  <li key={edu.school} className="relative">
                    {!isFirst && (
                      <div className="absolute left-1/2 -top-5 bottom-1/2 hidden w-px -translate-x-1/2 bg-neutral-700 md:block" />
                    )}
                    {!isLast && (
                      <div className="absolute left-1/2 top-1/2 -bottom-5 hidden w-px -translate-x-1/2 bg-neutral-700 md:block" />
                    )}
                    {isFirst && (
                      <div className="absolute left-1/2 top-6 -bottom-5 hidden w-px -translate-x-1/2 bg-neutral-700 md:block" />
                    )}
                    {isLast && (
                      <div className="absolute left-1/2 -top-5 bottom-6 hidden w-px -translate-x-1/2 bg-neutral-700 md:block" />
                    )}
                    <div
                      className={`absolute left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.35)] md:block ${dotPositionClass}`}
                    />
                    <div className="grid gap-6 md:grid-cols-2">
                      <div
                        className={
                          left
                            ? "md:pr-8 md:text-right"
                            : "md:col-start-2 md:pl-8"
                        }
                      >
                        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 px-6 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:scale-[1.02]">
                          <h3 className="text-lg font-semibold text-white">
                            {edu.school}
                          </h3>
                          <p className="text-sm text-neutral-300 mt-1">
                            {edu.program}
                          </p>
                          <p className="text-xs text-neutral-400 mt-1">
                            {edu.period}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => window.open("/UmarResume.pdf", "_blank")}
            className="flex items-center gap-2 px-8 py-2 border border-neutral-700 rounded-md hover:bg-white hover:text-black transition min-w-[180px] justify-center"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.458 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.542 7c-1.274 4.057-5.065 7-9.542 7S3.732 16.057 2.458 12z"
              />
              <circle cx="12" cy="12" r="3" />
            </svg>
            View Resume
          </button>
        </div>
      </div>
    </section>
  );
}
