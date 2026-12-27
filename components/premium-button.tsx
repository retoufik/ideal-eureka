export function PremiumButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`h-10 shrink-0 items-center justify-center rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-colors hover:bg-foreground/85 ${className}`}
    >
      Premium
    </button>
  );
}
