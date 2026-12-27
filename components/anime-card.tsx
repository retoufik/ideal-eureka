import Link from "next/link";
import { CheckIcon, PlayIcon, StarIcon } from "@/components/icons";

type AnimeCardData = {
  mal_id?: number;
  title?: string;
  images?: {
    jpg?: {
      image_url?: string;
      large_image_url?: string;
    };
  };
  score?: number | null;
  episodes?: number | null;
  type?: string | null;
};

export function AnimeCard({ anime }: { anime: AnimeCardData }) {
  const poster =
    anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || "";

  return (
    <Link href={`/anime-details/${anime.mal_id}`} className="group block rounded-xl">
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-border bg-muted">
        <img
          src={poster}
          alt={anime.title || "Anime poster"}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/0 to-foreground/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-background/90 px-2 py-0.5 font-mono text-[11px] font-medium text-foreground backdrop-blur-sm">
          <StarIcon className="h-3 w-3 text-accent" />
          {anime.score || "N/A"}
        </span>
        <span className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-1.5 items-center justify-center gap-1.5 rounded-full bg-background px-4 py-2 text-xs font-semibold text-foreground opacity-0 shadow-sm transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <PlayIcon className="h-3 w-3" />
          Watch now
        </span>
      </div>

      <div className="mt-3">
        <h4 className="line-clamp-2 text-sm font-semibold leading-snug text-foreground text-pretty">
          {anime.title}
        </h4>
        <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
          <span className="truncate">
            {anime.type || "TV"} · {anime.episodes || "?"} EP
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-accent">
            <CheckIcon className="h-3 w-3" />
            Available
          </span>
        </div>
      </div>
    </Link>
  );
}
