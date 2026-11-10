import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels, profile, projects, type Project, type ProjectCategory } from "@/data/portfolio";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import ProjectArt from "./ProjectArt";
import ProjectDialog from "./ProjectDialog";
import { HandArrow, LiveDot, Reveal, SectionLabel } from "./primitives";

type Filter = "all" | "live" | ProjectCategory;

// Gallery: featured first, then everything with a real screenshot.
const gallery = [
  ...projects.filter((p) => p.featured),
  ...projects.filter((p) => !p.featured && p.image),
];

const tilt = (i: number) => [-2.2, 1.6, -1.2, 2, -1.8, 1.2][i % 6];

function Card({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  return (
    <motion.button
      onClick={onOpen}
      initial={false}
      animate={{ rotate: tilt(i), y: 0 }}
      whileHover={{ rotate: 0, y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group block w-[78vw] shrink-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-[520px] lg:w-[600px] rounded-[28px]"
      aria-label={`Open ${p.title}`}
    >
      <div className="surface overflow-hidden rounded-[28px] p-4 sm:p-6">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-background shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_32px_-12px_rgba(0,0,0,0.18)]">
          {p.image ? (
            <img
              src={p.image}
              alt={`${p.title} screenshot`}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <ProjectArt project={p} />
          )}
          {p.live && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur">
              <LiveDot className="h-1.5 w-1.5" /> Live
            </span>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-2">
        <div>
          <p className="label">{p.title}</p>
          <p className="sublabel">{p.tagline}</p>
        </div>
        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </motion.button>
  );
}

/** Vertical scroll drives the card track sideways on desktop. */
function Gallery({ onOpen }: { onOpen: (p: Project) => void }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const dist = useRef(0);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  // Read the measured distance from a ref so the transform always uses the latest value.
  const x = useTransform(smooth, (v) => -v * dist.current);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      dist.current = Math.max(0, track.current.scrollWidth - window.innerWidth + 48);
      setDistance(dist.current);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div ref={outer} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-start gap-10 pl-5 pr-24 sm:pl-8 lg:pl-[max(3rem,calc((100vw-1120px)/2+3rem))]">
          {gallery.map((p, i) => (
            <Card key={p.slug} p={p} i={i} onOpen={() => onOpen(p)} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function SwipeGallery({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 pt-2 [scrollbar-width:none] sm:px-8">
      {gallery.map((p, i) => (
        <div key={p.slug} className="snap-center">
          <Card p={p} i={i} onOpen={() => onOpen(p)} />
        </div>
      ))}
    </div>
  );
}

const Row = forwardRef<HTMLLIElement, { p: Project; onOpen: () => void }>(function Row({ p, onOpen }, ref) {
  return (
    <motion.li
      ref={ref}
      layout
      id={`project-${p.slug}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="scroll-mt-24"
    >
      <button
        onClick={onOpen}
        className="row-link group w-full text-left outline-none focus-visible:bg-muted md:grid-cols-[13rem_1fr_auto_4.5rem_1rem]"
      >
        <span className="label">
          {p.title}
          {p.live && <LiveDot className="ml-2 h-1.5 w-1.5 -translate-y-px" />}
        </span>
        <span className="sublabel">{p.tagline}</span>
        <span className="hidden gap-1.5 lg:flex">
          {p.stack.slice(0, 3).map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </span>
        <span className="hidden text-right text-sm tabular-nums text-muted-foreground md:block">
          {p.date.replace(/.*(\d{4})$/, "$1")}
        </span>
        <ArrowUpRight className="hidden h-4 w-4 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground md:block" />
      </button>
    </motion.li>
  );
});

export default function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const isMobile = useIsMobile();
  const reduce = useReducedMotion();

  // Deep links (e.g. from the Ask widget) should never land on a filtered-out row.
  useEffect(() => {
    const onHash = () => location.hash.startsWith("#project-") && setFilter("all");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "live", label: "Live" },
    ...(Object.keys(categoryLabels) as ProjectCategory[]).map((c) => ({ id: c as Filter, label: categoryLabels[c] })),
  ];
  const count = (f: Filter) =>
    projects.filter((p) => (f === "all" ? true : f === "live" ? !!p.live : p.category === f)).length;
  const shown = projects.filter((p) => (filter === "all" ? true : filter === "live" ? !!p.live : p.category === filter));

  return (
    <section id="work" className="section pt-8">
      <div className="column">
        <SectionLabel
          aside={
            <span className="hand hidden -rotate-2 items-end gap-1 text-[24px] leading-none text-muted-foreground md:flex">
              {isMobile ? "swipe" : "keep scrolling"} — click any card
              <HandArrow className="h-8 w-12 rotate-[70deg]" />
            </span>
          }
        >
          Selected work
        </SectionLabel>
      </div>

      {isMobile || reduce ? <SwipeGallery onOpen={setOpen} /> : <Gallery onOpen={setOpen} />}

      <div className="column mt-16 md:mt-24">
        <Reveal className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="label">Every project</h3>
            <p className="sublabel">
              {projects.length} projects, {projects.filter((p) => p.live).length} of them live. Open one for details and a
              live preview.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors",
                  filter === f.id ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {f.label}
                <span className="text-[11px] tabular-nums opacity-60">{count(f.id)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="border-b border-border">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <Row key={p.slug} p={p} onOpen={() => setOpen(p)} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link inline-flex items-center gap-1 text-sm"
          >
            More on github.com/{profile.githubHandle} <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
