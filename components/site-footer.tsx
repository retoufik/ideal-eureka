const FOOTER_LINKS = ["DMCA", "Privacy", "Terms", "Contact"];

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            This site is for educational purposes only.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {FOOTER_LINKS.map((label) => (
              <a
                key={label}
                href="#"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
        <p className="border-t border-border/70 pt-6 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          © 2024 AnimeVault - All rights reserved
        </p>
      </div>
    </footer>
  );
}
