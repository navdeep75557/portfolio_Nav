import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { certificationCount, certifications, credentialUrl, profile, type CertTopic } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, SectionLabel } from "./primitives";

const topics: ("All" | CertTopic)[] = ["All", "AI & LLMs", "Engineering", "Algorithms", "Professional"];
const INITIAL = 8;

export default function Certifications() {
  const [topic, setTopic] = useState<(typeof topics)[number]>("All");
  const [expanded, setExpanded] = useState(false);

  const filtered = certifications.filter((c) => topic === "All" || c.topic === topic);
  const list = expanded ? filtered : filtered.slice(0, INITIAL);

  return (
    <section id="certifications" className="section">
      <div className="column">
        <SectionLabel
          aside={
            <a
              href={`${profile.linkedin}/details/certifications/`}
              target="_blank"
              rel="noopener noreferrer"
              className="prose-link text-sm"
            >
              All on LinkedIn
            </a>
          }
        >
          Certifications
        </SectionLabel>

        <Reveal className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p className="measure text-[19px] leading-relaxed">
            <span className="font-semibold">{certificationCount}</span> courses and certificates, mostly in generative AI,
            from IBM, DeepLearning.AI, Google Cloud, Vanderbilt and others.{" "}
            <span className="text-muted-foreground">Most rows link to the credential.</span>
          </p>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter certifications by topic">
            {topics.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={topic === t}
                onClick={() => {
                  setTopic(t);
                  setExpanded(false);
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors",
                  topic === t ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {t}
                <span className="text-[11px] tabular-nums opacity-60">
                  {t === "All" ? certifications.length : certifications.filter((c) => c.topic === t).length}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="border-b border-border">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((c) => {
              const url = credentialUrl(c);
              const inner = (
                <>
                  <span className="label">{c.title}</span>
                  <span className="sublabel">{c.issuer}</span>
                  <span className="hidden text-right text-sm tabular-nums text-muted-foreground md:block">
                    {c.date?.replace(/.*(\d{4})$/, "$1") ?? ""}
                  </span>
                  <ArrowUpRight
                    className={cn(
                      "hidden h-4 w-4 transition-all md:block",
                      url ? "text-faint group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" : "opacity-0",
                    )}
                  />
                </>
              );
              const cls = "row-link group md:grid-cols-[1fr_16rem_4rem_1rem]";
              return (
                <motion.li
                  layout
                  key={c.title + c.issuer}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        {filtered.length > INITIAL && (
          <div className="mt-6">
            <button onClick={() => setExpanded((v) => !v)} className="pill text-sm">
              {expanded ? "Show fewer" : `Show all ${filtered.length}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
