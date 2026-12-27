import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function StrokeIcon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </StrokeIcon>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </StrokeIcon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </StrokeIcon>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 5.6a.8.8 0 0 1 1.22-.68l10 6.4a.8.8 0 0 1 0 1.36l-10 6.4A.8.8 0 0 1 8 18.4V5.6Z" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 3.6 14.6 9l5.9.85-4.3 4.15 1.02 5.9L12 17l-5.22 2.9L7.8 14 3.5 9.85 9.4 9 12 3.6Z" />
    </svg>
  );
}

export function DuneMark(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="16.5" cy="7.5" r="2.2" fill="currentColor" stroke="none" />
      <path d="M3 14.5c2.8-3.4 5.6-3.4 8.4 0s5.6 3.4 9.6 0" />
      <path d="M3 19c2.8-2.8 5.6-2.8 8.4 0s5.6 2.8 9.6 0" opacity={0.55} />
    </svg>
  );
}
