import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Children, isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
  y = 14,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Small grey heading that opens each section. */
export function SectionLabel({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <Reveal className="mb-8 flex items-baseline justify-between gap-4">
      <h2 className="text-[15px] font-medium text-muted-foreground">{children}</h2>
      {aside}
    </Reveal>
  );
}

/**
 * Prose whose words darken from faint to full ink as the paragraph scrolls
 * through the viewport. Strings are split into words; elements (links, chips)
 * are revealed as a single unit.
 */
export function ScrollText({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.55"] });

  const units: ReactNode[] = [];
  Children.toArray(children).forEach((child) => {
    if (typeof child === "string") {
      child.split(/(\s+)/).forEach((w) => w && units.push(w));
    } else if (isValidElement(child)) {
      units.push(child);
    }
  });
  const words = units.filter((u) => typeof u !== "string" || u.trim()).length;

  let i = 0;
  return (
    <p ref={ref} className={className}>
      {units.map((u, k) => {
        if (typeof u === "string" && !u.trim()) return u;
        const idx = i++;
        if (reduce) return <span key={k}>{u}</span>;
        return (
          <Word key={k} progress={scrollYProgress} range={[idx / words, (idx + 1) / words]}>
            {u}
          </Word>
        );
      })}
    </p>
  );
}

function Word({ children, progress, range }: { children: ReactNode; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.4, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

export function LiveDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex h-2 w-2", className)}>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-50" />
      <span className="relative inline-flex h-full w-full rounded-full bg-live" />
    </span>
  );
}

/** Hand-drawn arrow for the handwritten notes. */
export function HandArrow({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 50"
      fill="none"
      className={cn("h-10 w-16 text-muted-foreground", flip && "-scale-x-100", className)}
      aria-hidden
    >
      <path
        d="M4 8 C 20 4, 52 6, 64 36"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M54 32 L 65 38 L 70 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
