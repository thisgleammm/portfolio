"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Home, LayoutGrid, User, Mail, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const COMMANDS = [
  { name: "Home", href: "/", icon: Home, desc: "Start of the line" },
  { name: "Projects", href: "/projects", icon: LayoutGrid, desc: "All eleven projects" },
  { name: "About", href: "/about", icon: User, desc: "Experience and studies" },
  { name: "Contact", href: "/contact", icon: Mail, desc: "Get in touch" },
];

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const router = useRouter();

  const filtered = COMMANDS.filter((cmd) =>
    cmd.name.toLowerCase().includes(search.toLowerCase()) ||
    cmd.desc.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = React.useCallback((href: string) => {
    setOpen(false);
    setSearch("");
    router.push(href);
  }, [router]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }

      if (!open) return;

      if (e.key === "Escape") {
        setOpen(false);
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          handleSelect(filtered[selectedIndex].href);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, selectedIndex, handleSelect]);

  return (
    <>
      <Button
        variant="ghost"
        size="lg"
        onClick={() => setOpen(true)}
        className="hidden xl:inline-flex"
        aria-label="Search pages"
        aria-keyshortcuts="Meta+K Control+K"
      >
        <Search aria-hidden="true" className="size-5" />
        <kbd className="font-sans">⌘K</kbd>
      </Button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-24 md:pt-32">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-background/85"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search pages"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="relative z-10 w-full max-w-lg border-[3px] border-foreground bg-background"
            >
              <div className="flex items-center gap-3 border-b-[3px] border-foreground px-5 py-4">
                <Search aria-hidden="true" className="size-5 shrink-0" />
                <input
                  type="text"
                  name="search"
                  autoComplete="off"
                  aria-label="Search pages"
                  placeholder="Go to a page…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedIndex(0);
                  }}
                  className="w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"
                  autoFocus
                />
                <kbd className="hidden font-sans text-sm text-muted-foreground sm:block">Esc</kbd>
              </div>

              <div className="max-h-80 overflow-y-auto" data-lenis-prevent="true">
                {filtered.length === 0 ? (
                  <p className="px-5 py-6 text-muted-foreground">No page matches “{search}”.</p>
                ) : (
                  filtered.map((cmd, index) => {
                    const Icon = cmd.icon;
                    return (
                      <button
                        key={cmd.name}
                        type="button"
                        onClick={() => handleSelect(cmd.href)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={cn(
                          "flex w-full items-center gap-4 px-5 py-3.5 text-left focus-visible:-outline-offset-3",
                          index === selectedIndex && "bg-primary text-primary-foreground"
                        )}
                      >
                        <Icon aria-hidden="true" className="size-5 shrink-0" />
                        <span className="font-semibold">{cmd.name}</span>
                        <span className={cn("ml-auto", index !== selectedIndex && "text-muted-foreground")}>{cmd.desc}</span>
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
