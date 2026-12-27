import Link from "next/link";
import { DuneMark } from "@/components/icons";

export function Wordmark() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-2.5 rounded-lg text-foreground"
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground text-background">
        <DuneMark className="h-5 w-5" />
      </span>
      <span className="text-[17px] font-extrabold tracking-tight">AnimeVault</span>
    </Link>
  );
}
