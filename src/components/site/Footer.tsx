import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="column flex flex-col items-center justify-between gap-3 border-t border-border pt-8 pb-28 text-sm text-muted-foreground sm:flex-row">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p className="hidden md:block">
        <kbd className="rounded-md bg-muted px-1.5 py-0.5 text-xs">Ctrl K</kbd> to jump anywhere ·{" "}
        <kbd className="rounded-md bg-muted px-1.5 py-0.5 text-xs">T</kbd> for dark mode
      </p>
    </footer>
  );
}
