"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import { CommandPalette } from "@/components/command-palette";
import { LiveChatWidget } from "@/components/live/live-chat";
import { Robot } from "@/components/track";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

function MobileMenu({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const { isSignedIn } = useUser();

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-background xl:hidden" data-lenis-prevent="true">
      <nav aria-label="Menu" className="relative flex min-h-full flex-col justify-center gap-9 py-24 pl-20 pr-5">
        <span aria-hidden="true" className="absolute inset-y-0 left-[31px] w-[var(--tape)] -translate-x-1/2 bg-foreground" />
        {[{ name: "Home", href: "/" }, ...NAV_LINKS].map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              aria-current={isActive ? "page" : undefined}
              className="relative w-fit text-[2.5rem] font-extrabold leading-none tracking-tight hover:text-link-hover"
            >
              {isActive && (
                <Robot className="absolute -left-[49px] top-1/2 w-[calc(var(--tape)*2.4+10px)] -translate-x-1/2 -translate-y-1/2 rotate-90" />
              )}
              {link.name}
            </Link>
          );
        })}
        {!isSignedIn && (
          <SignInButton mode="modal">
            <Button size="cta" className="mt-2 w-fit">Log in</Button>
          </SignInButton>
        )}
      </nav>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const closeMenu = React.useCallback(() => setIsMenuOpen(false), []);
  const { isSignedIn } = useUser();

  // On the home page the bar stays clear until the top of the "l" has left the screen, so it never cuts the letter.
  const fillAt = pathname === "/" ? 80 : 24;

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > fillAt);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [fillAt]);

  return (
    <>
      <header
        style={{ "--fill-at": `${fillAt}px` } as React.CSSProperties}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
          isScrolled || isMenuOpen ? "bg-background" : "nav-fill"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 lg:px-10">
          <Link href="/" className="text-lg font-extrabold tracking-tight hover:text-link-hover">
            Gleam
          </Link>

          <div className="flex items-center gap-1 xl:gap-2">
            <nav aria-label="Main" className="mr-2 hidden items-center gap-7 xl:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="font-semibold decoration-[3px] underline-offset-8 hover:text-link-hover aria-[current=page]:underline"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <LiveChatWidget />
            <CommandPalette />
            <ThemeToggle />
            {isSignedIn ? (
              <UserButton />
            ) : (
              <SignInButton mode="modal">
                <Button variant="ghost" size="lg" className="hidden sm:inline-flex">Log in</Button>
              </SignInButton>
            )}
            <Button
              variant="ghost"
              size="icon-lg"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="xl:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </Button>
          </div>
        </div>
      </header>

      {isMenuOpen && <MobileMenu onClose={closeMenu} />}
    </>
  );
}
