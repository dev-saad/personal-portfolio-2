"use client";

import { PORTFOLIO_DATA } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import { DURATION, EASE } from "@/lib/motion";
import { copyToClipboard } from "@/lib/utils";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Copy, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.micro, ease: EASE.smooth }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            key="cmd-panel"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: DURATION.hover, ease: EASE.editorial }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-bg text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Command label="Quick Portfolio Navigation">
              <div className="flex items-center border-b border-border px-4">
                <Command.Input
                  autoFocus
                  placeholder="Jump to a page, case study, or action..."
                  className="h-13 w-full bg-transparent font-sans text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  <X className="size-4" />
                </button>
              </div>

              <Command.List className="max-h-[60vh] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-sm text-ink-muted">
                  No matching pages or projects found.
                </Command.Empty>

                <Command.Group
                  heading="Navigation"
                  className="px-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted"
                >
                  {PORTFOLIO_DATA.navLinks.map((link) => (
                    <Command.Item
                      key={link.href}
                      onSelect={() => navigate(link.href)}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-surface"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="size-4 text-ink-muted" />
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Case Studies"
                  className="mt-2 px-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted"
                >
                  {PROJECTS.map((project) => (
                    <Command.Item
                      key={project.slug}
                      value={`${project.title} ${project.category} ${project.builtWith.join(" ")}`}
                      onSelect={() => navigate(`/work/${project.slug}`)}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-surface"
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{project.title}</span>
                        <span className="text-xs text-ink-muted">
                          {project.subtitle}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-ink-muted">
                        {project.year}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Actions"
                  className="mt-2 px-2 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted"
                >
                  <Command.Item
                    onSelect={async () => {
                      const ok = await copyToClipboard(PORTFOLIO_DATA.email);
                      setOpen(false);
                      if (ok) toast.success(`Copied ${PORTFOLIO_DATA.email}`);
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-surface"
                  >
                    <span>Copy Email ({PORTFOLIO_DATA.email})</span>
                    <Copy className="size-4 text-ink-muted" />
                  </Command.Item>

                  <Command.Item
                    onSelect={() => {
                      setTheme(resolvedTheme === "dark" ? "light" : "dark");
                      setOpen(false);
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-surface"
                  >
                    <span>Toggle Light / Dark Theme</span>
                    {resolvedTheme === "dark" ? (
                      <Sun className="size-4 text-ink-muted" />
                    ) : (
                      <Moon className="size-4 text-ink-muted" />
                    )}
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
