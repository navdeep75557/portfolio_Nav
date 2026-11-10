import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useTheme } from "next-themes";
import { Moon, Search, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useActiveSection } from "./primitives";
import CommandPalette from "./CommandPalette";

export const navItems = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
const ids = navItems.map((n) => n.id);

/** Floating dock that appears once the visitor starts scrolling. */
export default function Navbar() {
  const [shown, setShown] = useState(false);
  const [palette, setPalette] = useState(false);
  const active = useActiveSection(ids);
  const { resolvedTheme, setTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");

  // "t" toggles theme when not typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(el.tagName) || el.isContentEditable) return;
      if (e.key === "t") setTheme(resolvedTheme === "dark" ? "light" : "dark");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resolvedTheme, setTheme]);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-foreground/80"
        aria-hidden
      />

      {/* top-right utilities, always available */}
      <div className="fixed right-4 top-4 z-50 flex items-center gap-1 sm:right-6 sm:top-6">
        <button
          onClick={() => setPalette(true)}
          className="flex h-9 items-center gap-2 rounded-full bg-card/80 px-3 text-sm text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
          aria-label="Search the site"
        >
          <Search className="h-4 w-4" />
          <kbd className="hidden text-xs sm:inline">Ctrl K</kbd>
        </button>
        <button
          onClick={toggleTheme}
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-card/80 text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
          aria-label="Toggle dark mode"
          title="Toggle dark mode (T)"
        >
          <Sun className="h-4 w-4 scale-100 transition-transform dark:scale-0" />
          <Moon className="absolute h-4 w-4 scale-0 transition-transform dark:scale-100" />
        </button>
      </div>

      <AnimatePresence>
        {shown && (
          <motion.nav
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4"
            aria-label="Sections"
          >
            <ul className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-border bg-background/85 p-1 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl [scrollbar-width:none]">
              {navItems.map((n) => (
                <li key={n.id} className={cn("shrink-0", n.id === "top" && "hidden sm:block")}>
                  <a
                    href={`#${n.id}`}
                    className={cn(
                      "relative block rounded-full px-3 py-1.5 text-sm transition-colors",
                      active === n.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active === n.id && (
                      <motion.span
                        layoutId="dock-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <CommandPalette open={palette} setOpen={setPalette} />
    </>
  );
}
