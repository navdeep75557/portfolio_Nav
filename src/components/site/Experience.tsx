import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { education, experience } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { LiveDot, Reveal, SectionLabel } from "./primitives";

const years = (period: string) => {
  const [a, b] = period.replace(/[A-Za-z]{3}\s/g, "").replace("Present", "Now").split(/\s*–\s*/);
  return !b || a === b ? a : `${a} – ${b}`;
};

export default function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="section">
      <div className="column">
        <div className="grid gap-10 lg:grid-cols-[34rem_1fr] lg:gap-20">
          <div>
            <SectionLabel>Experience</SectionLabel>
            <Reveal>
              <ul className="border-b border-border">
                {experience.map((r, i) => {
                  const isOpen = open === i;
                  return (
                    <li key={r.company}>
                      <button
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="row-link group w-full grid-cols-[1fr_auto_1rem] text-left outline-none focus-visible:bg-muted sm:grid-cols-[9rem_1fr_auto_1rem]"
                      >
                        <span className="label flex items-center gap-2">
                          {r.company}
                          {r.current && <LiveDot className="h-1.5 w-1.5" />}
                        </span>
                        <span className="sublabel hidden sm:block">{r.title}</span>
                        <span className="text-sm tabular-nums text-muted-foreground">{years(r.period)}</span>
                        <Plus
                          className={cn(
                            "h-4 w-4 text-faint transition-transform duration-300 group-hover:text-foreground",
                            isOpen && "rotate-45 text-foreground",
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pb-6 sm:pl-[9rem] sm:ml-6">
                              <p className="sublabel mb-3 sm:hidden">{r.title}</p>
                              <ul className="grid gap-2.5">
                                {r.points.map((p) => (
                                  <li key={p} className="text-[15px] leading-relaxed text-muted-foreground">
                                    {p}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {r.stack.map((s) => (
                                  <span key={s} className="tag">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          <div>
            <SectionLabel>Education</SectionLabel>
            <Reveal>
              <div className="row-link grid-cols-[1fr_auto] border-b">
                <span className="label">{education.school}</span>
                <span className="text-sm tabular-nums text-muted-foreground">{years(education.period)}</span>
                <span className="sublabel col-span-2">
                  {education.degree} · {education.grade}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
