import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import AskPortfolio from "./AskPortfolio";
import { HandArrow, LiveDot, ScrollText } from "./primitives";

const liveCount = projects.filter((p) => p.live).length;

function Chip({ mark, label, href, markClass }: { mark: React.ReactNode; label: string; href: string; markClass: string }) {
  return (
    <a href={href} target={href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer" className="inline-chip prose-link">
      <span className={`inline-chip-mark ${markClass}`}>{mark}</span>
      {label}
    </a>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const onScroll = () => setHint(window.scrollY < 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fade = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 10, filter: "blur(4px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="column relative pt-16 pb-24 md:pt-24 md:pb-36">
      <div className="grid gap-16 lg:grid-cols-[34rem_1fr] lg:gap-20">
        <div>
          <motion.h1 {...fade(0)} className="text-[28px] font-semibold leading-tight md:text-[32px]">
            {profile.name}
          </motion.h1>
          <motion.p {...fade(0.08)} className="text-[28px] leading-tight text-faint md:text-[32px]">
            {profile.role}
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-10 space-y-6 text-[19px] leading-[1.6] md:text-[20px]">
            <ScrollText>
              Hi! I'm Navdeep, an AI engineer at{" "}
              <Chip mark="E" label="Ekam Apps" href="#experience" markClass="bg-foreground text-background" /> in Gurugram. I
              build LLM products end to end, from the retrieval pipeline to the interface people actually touch.
            </ScrollText>
            <ScrollText>
              Right now I'm building an AI support agent, a conversational assistant and image-based product recognition for
              a Havells product-upgrade platform.
            </ScrollText>
            <ScrollText>
              Before that I built RAG systems with hybrid search, reranking and cited answers, and put {String(liveCount)}{" "}
              projects live on{" "}
              <Chip
                mark={
                  <svg viewBox="0 0 10 9" className="h-[0.5em] w-[0.5em]" fill="currentColor" aria-hidden>
                    <path d="M5 0 10 9H0z" />
                  </svg>
                }
                label="Vercel"
                href="#work"
                markClass="bg-foreground text-background"
              />. The code
              lives on{" "}
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-chip prose-link">
                <Github className="h-[0.9em] w-[0.9em]" />
                GitHub
              </a>{" "}
              and the rest of my story on{" "}
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-chip prose-link">
                <Linkedin className="h-[0.9em] w-[0.9em] text-[hsl(var(--ink-blue))]" />
                LinkedIn
              </a>
              .
            </ScrollText>
          </motion.div>

          <motion.div {...fade(0.32)} className="mt-10 flex flex-wrap items-center gap-2.5">
            <a href={`mailto:${profile.email}`} className="pill-dark">
              Get in touch
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="pill">
              Download CV
            </a>
            <span className="ml-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
              <LiveDot /> Open to relocation
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="mb-12 flex items-center gap-4 sm:gap-6 lg:justify-end">
            <motion.figure
              drag
              dragSnapToOrigin
              dragElastic={0.25}
              initial={false}
              animate={{ rotate: 3 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              whileDrag={{ rotate: -2, scale: 1.05, cursor: "grabbing" }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="w-[190px] shrink-0 cursor-grab touch-none select-none rounded-[22px] bg-card p-2 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_18px_40px_-16px_rgba(0,0,0,0.28)] sm:w-[220px]"
            >
              <img
                src="/navdeep.webp"
                alt="Navdeep Singh reading a book in a café"
                width={720}
                height={900}
                draggable={false}
                className="aspect-[4/5] w-full rounded-[16px] object-cover"
              />
            </motion.figure>
            <div className="order-first flex flex-col items-end lg:order-none lg:items-start">
              <span className="hand -rotate-6 text-[26px] leading-[1.05] text-muted-foreground">
                that's me,
                <br />
                usually mid&#8209;chapter
              </span>
              <HandArrow className="mt-1 h-9 w-14 -rotate-12 lg:-scale-x-100" />
            </div>
          </div>
          <div className="mb-2 flex items-end gap-1 pl-4 lg:-ml-6">
            <span className="hand -rotate-3 text-[26px] leading-none text-muted-foreground">
              curious? ask my portfolio
            </span>
            <HandArrow className="-mb-3 h-9 w-14" />
          </div>
          <AskPortfolio />
        </motion.div>
      </div>

      <AnimatePresence>
        {hint && (
          <motion.a
            href="#work"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 1.2 } }}
            exit={{ opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 text-sm text-muted-foreground md:flex"
          >
            Scroll to read more <ArrowDown className="animate-nudge h-4 w-4" />
          </motion.a>
        )}
      </AnimatePresence>
    </section>
  );
}
