import { useEffect } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  Briefcase,
  Copy,
  FileDown,
  FolderGit2,
  Github,
  Hash,
  Linkedin,
  Mail,
  Moon,
  Phone,
  Rocket,
  Sun,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { profile, projects } from "@/data/portfolio";
import { navItems } from "./Navbar";

export default function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const go = (fn: () => void) => () => {
    setOpen(false);
    // let the dialog close before scrolling / navigating
    setTimeout(fn, 60);
  };
  const scrollTo = (id: string) => go(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  const open_ = (url: string) => go(() => window.open(url, "_blank", "noopener,noreferrer"));

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Jump to a section, open a project, copy email…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {navItems.map((n) => (
            <CommandItem key={n.id} onSelect={scrollTo(n.id)}>
              <Hash className="mr-2 h-4 w-4" />
              {n.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Live projects">
          {projects
            .filter((p) => p.live)
            .map((p) => (
              <CommandItem key={p.slug} value={`${p.title} ${p.tagline}`} onSelect={open_(p.live!)}>
                <Rocket className="mr-2 h-4 w-4" />
                {p.title}
                <span className="ml-2 truncate text-xs text-muted-foreground">{p.tagline}</span>
              </CommandItem>
            ))}
        </CommandGroup>
        <CommandGroup heading="Source code">
          {projects
            .filter((p) => !p.live && p.github)
            .map((p) => (
              <CommandItem key={p.slug} value={`${p.title} code`} onSelect={open_(p.github!)}>
                <FolderGit2 className="mr-2 h-4 w-4" />
                {p.title}
              </CommandItem>
            ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem
            onSelect={go(() => {
              navigator.clipboard?.writeText(profile.email).then(
                () => toast.success("Email copied", { description: profile.email }),
                () => toast.error("Couldn't copy — " + profile.email),
              );
            })}
          >
            <Copy className="mr-2 h-4 w-4" />
            Copy email
          </CommandItem>
          <CommandItem onSelect={go(() => (window.location.href = `mailto:${profile.email}`))}>
            <Mail className="mr-2 h-4 w-4" />
            Send an email
          </CommandItem>
          <CommandItem value="call phone" onSelect={go(() => (window.location.href = profile.phoneHref))}>
            <Phone className="mr-2 h-4 w-4" />
            Call {profile.phone}
          </CommandItem>
          <CommandItem onSelect={open_(profile.resume)}>
            <FileDown className="mr-2 h-4 w-4" />
            Open CV (PDF)
          </CommandItem>
          <CommandItem onSelect={open_(profile.linkedin)}>
            <Linkedin className="mr-2 h-4 w-4" />
            LinkedIn
          </CommandItem>
          <CommandItem onSelect={open_(profile.github)}>
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </CommandItem>
          <CommandItem onSelect={scrollTo("experience")}>
            <Briefcase className="mr-2 h-4 w-4" />
            Current role
          </CommandItem>
          <CommandItem onSelect={go(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}>
            {resolvedTheme === "dark" ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
            Switch to {resolvedTheme === "dark" ? "light" : "dark"} theme
            <CommandShortcut>T</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
