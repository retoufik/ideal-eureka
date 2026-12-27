"use client";

import { SearchIcon } from "@/components/icons";
import { PremiumButton } from "@/components/premium-button";
import { Wordmark } from "@/components/wordmark";

type SiteHeaderProps = {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  onSearch: (term: string) => void;
  isSearching: boolean;
};

const NAV_LINKS = [
  { label: "Home", href: "/", current: true },
  { label: "Latest", href: "#", current: false },
  { label: "Popular", href: "#", current: false },
  { label: "Genres", href: "#", current: false },
];

export function SiteHeader({
  searchTerm,
  onSearchTermChange,
  onSearch,
  isSearching,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-8">
          <Wordmark />
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={link.current ? "page" : undefined}
                className={
                  link.current
                    ? "text-sm font-semibold text-foreground"
                    : "text-sm text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              onSearch(searchTerm);
            }}
            className="relative"
          >
            <label htmlFor="anime-search" className="sr-only">
              Search anime
            </label>
            <input
              id="anime-search"
              type="search"
              placeholder="Search anime..."
              value={searchTerm}
              onChange={(event) => onSearchTermChange(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.nativeEvent.isComposing &&
                  event.keyCode !== 229
                ) {
                  event.preventDefault();
                  onSearch(searchTerm);
                }
              }}
              className="h-10 w-36 rounded-full border border-border bg-card pl-4 pr-10 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none focus:ring-4 focus:ring-accent/15 sm:w-60"
            />
            <button
              type="submit"
              aria-label="Search anime"
              className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {isSearching ? (
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-foreground"
                />
              ) : (
                <SearchIcon className="h-4 w-4" />
              )}
            </button>
          </form>
          <PremiumButton className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}
