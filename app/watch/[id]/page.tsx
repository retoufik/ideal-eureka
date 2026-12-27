"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { SubHeader } from "@/components/sub-header";

interface AnimeData {
  mal_id: number;
  title: string;
  title_english?: string;
  title_japanese?: string;
  episodes?: number;
  status: string;
  rating?: string;
  score?: number;
  synopsis?: string;
  genres: Array<{mal_id: number, name: string}>;
  studios: Array<{mal_id: number, name: string}>;
  aired: {
    from?: string;
    to?: string;
  };
  images: {
    jpg: {
      image_url: string;
      large_image_url: string;
    };
  };
}

interface Episode {
  mal_id: number;
  title: string;
  title_japanese?: string;
  title_romanji?: string;
  aired?: string | null;
}

export default function Watch() {
    const router = useRouter();
    const params = useParams();
    const searchParams = useSearchParams();

    const animeTitle = Array.isArray(params.id) ? params.id[0] : params.id;
    const initialEpisode = searchParams.get('episode') || '1';

    const [animeData, setAnimeData] = useState<AnimeData | null>(null);
    const [episodes, setEpisodes] = useState<Episode[]>([]);
    const [currentEpisode, setCurrentEpisode] = useState<number>(parseInt(initialEpisode));
    const [loading, setLoading] = useState(true);
    const [loadingVideo, setLoadingVideo] = useState(false);

    // Function to normalize anime title for iframe URL
    const normalizeTitle = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '-')
            .trim();
    };

    // Generate iframe URL
    const getIframeUrl = () => {
        if (!animeTitle) return '';
        const normalizedTitle = normalizeTitle(animeTitle);
        return `https://2anime.xyz/embed/${normalizedTitle}-episode-${currentEpisode}`;
    };

    // Add function to convert anime title to URL-friendly format
    const formatAnimeTitle = (title: string): string => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/-+/g, '-') // Replace multiple hyphens with single
            .trim();
    };

    // Fetch anime data from Jikan API by searching for title
    useEffect(() => {
        async function fetchAnimeData() {
            if (!animeTitle) return;

            try {
                setLoading(true);

                // Search for anime by title
                const searchResponse = await axios.get(`${process.env.NEXT_PUBLIC_ANIME_SEARCH_API_URL || 'https://api.jikan.moe/v4/anime'}?q=${encodeURIComponent(animeTitle.replace(/-/g, ' '))}&limit=1`);

                if (searchResponse.data.data && searchResponse.data.data.length > 0) {
                    const anime = searchResponse.data.data[0];
                    setAnimeData(anime);

                    // Generate episode list based on total episodes
                    if (anime.episodes) {
                        const generatedEpisodes = Array.from({ length: anime.episodes }, (_, i) => ({
                            mal_id: i + 1,
                            title: `Episode ${i + 1}`,
                            aired: null
                        }));
                        setEpisodes(generatedEpisodes);
                    } else {
                        // Default to 1000 episodes if not specified (for long-running series)
                        const generatedEpisodes = Array.from({ length: 1000 }, (_, i) => ({
                            mal_id: i + 1,
                            title: `Episode ${i + 1}`,
                            aired: null
                        }));
                        setEpisodes(generatedEpisodes);
                    }
                } else {
                    // If no anime found, create a placeholder
                    setAnimeData({
                        mal_id: 0,
                        title: animeTitle.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                        episodes: 1000,
                        status: 'Unknown',
                        genres: [],
                        studios: [],
                        aired: {},
                        images: {
                            jpg: {
                                image_url: '',
                                large_image_url: ''
                            }
                        }
                    });

                    // Generate default episode list
                    const generatedEpisodes = Array.from({ length: 1000 }, (_, i) => ({
                        mal_id: i + 1,
                        title: `Episode ${i + 1}`,
                        aired: null
                    }));
                    setEpisodes(generatedEpisodes);
                }

                setLoading(false);
            } catch (error) {
                console.error("Error fetching anime data:", error);
                setLoading(false);
            }
        }

        fetchAnimeData();
    }, [animeTitle]);

    // Handle episode selection
    const handleEpisodeSelect = (episodeNumber: number) => {
        setCurrentEpisode(episodeNumber);
        setLoadingVideo(true);

        // Simulate brief loading for iframe
        setTimeout(() => {
            setLoadingVideo(false);
        }, 500);
    };

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
                <span
                    aria-hidden="true"
                    className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-foreground"
                />
                <p className="text-sm text-muted-foreground">Loading anime...</p>
            </div>
        );
    }

    if (!animeData) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-5 text-center">
                <h1 className="text-2xl font-extrabold tracking-tight">Anime not found</h1>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
                    We couldn&apos;t load this title. Try going back and picking another episode.
                </p>
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="mt-3 inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/85"
                >
                    Go Back
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <SubHeader />

            <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
                <div className="mb-6">
                    <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">
                        {animeData.title}
                    </h1>
                    <p className="mt-3 inline-flex items-center gap-2 font-mono text-sm font-medium uppercase tracking-[0.14em] text-accent">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Episode {currentEpisode}
                    </p>
                    {episodes[currentEpisode - 1]?.title && episodes[currentEpisode - 1]?.title !== `Episode ${currentEpisode}` && (
                        <p className="mt-1.5 text-base text-muted-foreground">
                            {episodes[currentEpisode - 1]?.title}
                        </p>
                    )}
                </div>

                <section aria-label="Video player" className="rounded-2xl border border-border bg-card p-2">
                    <div className="overflow-hidden rounded-xl bg-foreground">
                        {animeData && !loadingVideo ? (
                            <div className="aspect-video">
                                <iframe
                                    src={getIframeUrl()}
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    scrolling="no"
                                    allowFullScreen
                                    className="h-full w-full"
                                    title={`${animeData.title} Episode ${currentEpisode}`}
                                />
                            </div>
                        ) : (
                            <div className="flex aspect-video flex-col items-center justify-center gap-4 p-8 text-center text-background">
                                {loadingVideo ? (
                                    <>
                                        <span
                                            aria-hidden="true"
                                            className="h-10 w-10 animate-spin rounded-full border-2 border-background/25 border-t-background"
                                        />
                                        <div>
                                            <p className="text-lg font-semibold">Loading video...</p>
                                            <p className="mt-1 text-sm text-background/70">
                                                Please wait while we load Episode {currentEpisode}
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <p className="text-lg font-semibold">Loading Player...</p>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {/* Video Info */}
                <section aria-label="Now watching" className="mt-6 rounded-2xl border border-border bg-card p-6">
                    <h2 className="text-base font-bold tracking-tight">Now Watching</h2>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">
                        <strong className="font-semibold">{animeData.title}</strong> — Episode {currentEpisode}
                    </p>
                    <p className="mt-4 rounded-xl bg-muted px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                        <strong className="font-semibold text-foreground">Tip:</strong> Use the episode list below to navigate between episodes.
                    </p>
                </section>

                {/* Episode List */}
                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Episodes */}
                    <section
                        aria-labelledby="episodes-heading"
                        className="self-start rounded-2xl border border-border bg-card p-6 lg:col-span-2"
                    >
                        <h2 id="episodes-heading" className="text-lg font-bold tracking-tight sm:text-xl">
                            Episodes
                        </h2>
                        <div className="mt-5 grid max-h-96 grid-cols-3 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4 md:grid-cols-6">
                            {episodes && episodes.length > 0 ? (
                                episodes.map((episode, index) => {
                                    const isCurrent = currentEpisode === (index + 1);
                                    return (
                                        <button
                                            key={episode.mal_id}
                                            type="button"
                                            onClick={() => handleEpisodeSelect(index + 1)}
                                            aria-current={isCurrent ? "true" : undefined}
                                            className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-3 text-center transition-colors ${
                                                isCurrent
                                                    ? "border-foreground bg-foreground text-background"
                                                    : "border-border bg-background/60 text-foreground hover:border-foreground/30 hover:bg-muted"
                                            }`}
                                        >
                                            <span className="font-mono text-xs font-semibold">EP {index + 1}</span>
                                            {episode.title && episode.title !== `Episode ${index + 1}` && (
                                                <span
                                                    title={episode.title}
                                                    className={`w-full truncate text-[11px] ${
                                                        isCurrent ? "text-background/75" : "text-muted-foreground"
                                                    }`}
                                                >
                                                    {episode.title}
                                                </span>
                                            )}
                                            {isCurrent && (
                                                <span className="text-[10px] font-medium uppercase tracking-wider text-background/75">
                                                    Playing
                                                </span>
                                            )}
                                        </button>
                                    );
                                })
                            ) : (
                                <div className="col-span-full py-10 text-center text-sm text-muted-foreground">
                                    No episodes available
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Anime Info Sidebar */}
                    <aside
                        aria-labelledby="info-heading"
                        className="rounded-2xl border border-border bg-card p-6"
                    >
                        <h2 id="info-heading" className="text-lg font-bold tracking-tight sm:text-xl">
                            Anime Info
                        </h2>
                        <dl className="mt-4 flex flex-col divide-y divide-border text-sm">
                            {animeData.score && (
                                <div className="flex items-baseline justify-between gap-4 py-2.5">
                                    <dt className="text-muted-foreground">Score</dt>
                                    <dd className="font-medium text-foreground">{animeData.score}/10</dd>
                                </div>
                            )}
                            {animeData.episodes && (
                                <div className="flex items-baseline justify-between gap-4 py-2.5">
                                    <dt className="text-muted-foreground">Episodes</dt>
                                    <dd className="font-medium text-foreground">{animeData.episodes}</dd>
                                </div>
                            )}
                            {animeData.status && (
                                <div className="flex items-baseline justify-between gap-4 py-2.5">
                                    <dt className="text-muted-foreground">Status</dt>
                                    <dd className="font-medium text-foreground">{animeData.status}</dd>
                                </div>
                            )}
                            {animeData.rating && (
                                <div className="flex items-baseline justify-between gap-4 py-2.5">
                                    <dt className="text-muted-foreground">Rating</dt>
                                    <dd className="text-right font-medium text-foreground">{animeData.rating}</dd>
                                </div>
                            )}
                            {animeData.studios && animeData.studios.length > 0 && (
                                <div className="flex items-baseline justify-between gap-4 py-2.5">
                                    <dt className="text-muted-foreground">Studio</dt>
                                    <dd className="text-right font-medium text-foreground">{animeData.studios[0].name}</dd>
                                </div>
                            )}
                            {animeData.aired.from && (
                                <div className="flex items-baseline justify-between gap-4 py-2.5">
                                    <dt className="text-muted-foreground">Aired</dt>
                                    <dd className="font-medium text-foreground">
                                        {new Date(animeData.aired.from).getFullYear()}
                                    </dd>
                                </div>
                            )}
                        </dl>

                        {animeData.genres && animeData.genres.length > 0 && (
                            <div className="mt-5">
                                <h3 className="text-sm text-muted-foreground">Genres</h3>
                                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                                    {animeData.genres.map((genre) => (
                                        <li
                                            key={genre.mal_id}
                                            className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent"
                                        >
                                            {genre.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {animeData.synopsis && (
                            <div className="mt-5">
                                <h3 className="text-sm text-muted-foreground">Synopsis</h3>
                                <p className="mt-2 line-clamp-6 text-sm leading-relaxed text-foreground/80 text-pretty">
                                    {animeData.synopsis}
                                </p>
                            </div>
                        )}

                        {animeData.title_english && animeData.title_english !== animeData.title && (
                            <div className="mt-5">
                                <h3 className="text-sm text-muted-foreground">English Title</h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                                    {animeData.title_english}
                                </p>
                            </div>
                        )}

                        {animeData.title_japanese && (
                            <div className="mt-5">
                                <h3 className="text-sm text-muted-foreground">Japanese Title</h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                                    {animeData.title_japanese}
                                </p>
                            </div>
                        )}
                    </aside>
                </div>
            </main>
        </div>
    );
}
