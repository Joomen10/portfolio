import { Briefcase, CalendarDays, BookOpen, ExternalLink } from "lucide-react";
import { experiences } from "../data/experience";

const Experience = () => (
  <section
    id="Experience"
    aria-labelledby="experience-heading"
    className="relative px-[5%] pb-20 text-white md:pb-28 lg:px-[10%]"
  >
    <div className="mx-auto max-w-6xl">
      <header className="mb-10 text-center sm:mb-14">
        <h2
          id="experience-heading"
          className="inline-block bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-3xl font-bold text-transparent md:text-5xl"
        >
          Experience
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
          Building data tools, machine learning systems, and insights across gaming,
          energy, healthcare, and retail.
        </p>
      </header>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-[9px] top-8 w-px bg-gradient-to-b from-[#6366f1]/70 via-[#a855f7]/40 to-transparent sm:left-[13px]"
        />
        <ol className="relative space-y-6 sm:space-y-8">
          {experiences.map((experience) => (
            <li key={experience.id} className="relative pl-8 sm:pl-12">
              <span
                aria-hidden="true"
                className="absolute left-0 top-9 flex h-5 w-5 items-center justify-center rounded-full border border-indigo-400/40 bg-[#030014] sm:left-1"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#6366f1] to-[#a855f7]" />
              </span>
  
              <article
                aria-labelledby={`experience-${experience.id}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-colors duration-300 hover:border-indigo-400/30 hover:bg-white/[0.05] sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#a855f7]/40 to-transparent"
                />
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                    <div
                      aria-hidden="true"
                      className={`flex h-11 shrink-0 items-center justify-center sm:h-14 ${["centene", "radisen"].includes(experience.id) ? "w-20 sm:w-24" : "w-11 sm:w-14"}`}
                    >
                      <img
                        src={`/logos/${experience.id}.${["louis-vuitton", "radisen"].includes(experience.id) ? "svg" : "png"}`}
                        alt=""
                        width="40"
                        height="40"
                        loading="lazy"
                        className={`object-contain ${experience.id === "louis-vuitton" ? "invert" : ""} ${["centene", "radisen"].includes(experience.id) ? "h-8 w-16 sm:w-20" : "h-8 w-8 sm:h-10 sm:w-10"}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <h3
                        id={`experience-${experience.id}`}
                        className="text-xl font-semibold tracking-tight text-white sm:text-2xl"
                      >
                        {experience.company}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-indigo-300 sm:text-base">
                        {experience.role}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {experience.team}
                      </p>
                    </div>
                  </div>
                  {experience.period && (
                    <p className="flex shrink-0 items-center gap-2 text-xs text-slate-400 sm:text-sm lg:pt-1">
                      <CalendarDays aria-hidden="true" className="h-4 w-4 text-indigo-400" />
                      {experience.period}
                    </p>
                  )}
                </div>
  
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-slate-200">
                    <Briefcase aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                    {experience.focus}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3 text-sm leading-7 text-slate-300">
                        <span aria-hidden="true" className="mt-3 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
  
                {experience.publication && (
                  <aside aria-label="Research publication" className="mt-6 rounded-xl bg-indigo-500/10 p-5">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300"><BookOpen aria-hidden="true" className="h-4 w-4" /> Published research</p>
                    <h4 className="mt-3 text-sm font-medium leading-relaxed text-white">{experience.publication.title}</h4>
                    <p className="mt-2 text-xs leading-6 text-slate-400">{experience.publication.journal}<br />{experience.publication.contribution}</p>
                    <div className="mt-3 flex flex-wrap gap-5 text-sm text-indigo-300">
                      <a href={experience.publication.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">View publication <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" /></a>
                      <a href={experience.publication.fullText} target="_blank" rel="noopener noreferrer" className="hover:text-white">Read full paper</a>
                    </div>
                  </aside>
                )}
                <ul aria-label={`${experience.company} technologies`} className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <li key={technology} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs leading-5 text-indigo-200">
                      {technology}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default Experience;
