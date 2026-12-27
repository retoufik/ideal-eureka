"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { PlayIcon, StarIcon } from "@/components/icons";
import { SubHeader } from "@/components/sub-header";

export default function AnimeDetails() {
    const params = useParams();
    const [data, setData] = useState<any>(null);
    const [cast, setCast] = useState<any>(null);
    const [episodes, setEpisodes] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(()=> {
        async function fetchData() {
            try {
                axios.get(`${process.env.NEXT_PUBLIC_ANIME_DETAIL_API_URL}/${params.id}`)
                .then(response => {
                    setData(response.data.data);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching data:", error);
                    setLoading(false);
                });
                axios.get(`${process.env.NEXT_PUBLIC_ANIME_CHARACTER_API_URL}${params.id}/characters`)
                .then(response => {
                    setCast(response.data.data);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching data:", error);
                    setLoading(false);
                });
                axios.get(`${process.env.NEXT_PUBLIC_ANIME_LIST_API_URL}/${params.id}/episodes`)
                .then(response => {
                    setEpisodes(response.data.data);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching data:", error);
                    setLoading(false);
                });
            }
            catch (error) {
                console.error("Error fetching data:", error);
                setLoading(false);
            }
        }
        fetchData();
    }, [params.id]);

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
                <span
                    aria-hidden="true"
                    className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-foreground"
                />
                <p className="text-sm text-muted-foreground">Loading...</p>
            </div>
        );
    }

    const isAiring =
        data?.status === "Finished Airing" || data?.status === "Currently Airing";

    return (
        <div className="min-h-screen">
            <SubHeader />

            <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-8">
                    {/* Left Column - Image and Basic Info */}
                    <div className="order-2 flex flex-col gap-6 lg:order-1">
                        <section
                            aria-label="Anime overview"
                            className="rounded-2xl border border-border bg-card p-5"
                        >
                            <div className="relative overflow-hidden rounded-xl border border-border bg-muted">
                                <img
                                    src={data?.images?.jpg?.large_image_url || data?.images?.jpg?.image_url}
                                    alt={data?.title || "Anime poster"}
                                    className="aspect-[3/4] w-full object-cover"
                                />
                                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 font-mono text-xs font-medium text-foreground backdrop-blur-sm">
                                    <StarIcon className="h-3 w-3 text-accent" />
                                    {data?.score || "N/A"}
                                </span>
                                <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground backdrop-blur-sm">
                                    Free
                                </span>
                            </div>

                            <dl className="mt-4 divide-y divide-border">
                                <div className="flex items-center justify-between gap-4 py-3">
                                    <dt className="text-sm text-muted-foreground">Score</dt>
                                    <dd className="inline-flex items-center gap-1.5 text-sm font-semibold">
                                        <StarIcon className="h-3.5 w-3.5 text-accent" />
                                        {data?.score || "N/A"}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between gap-4 py-3">
                                    <dt className="text-sm text-muted-foreground">Episodes</dt>
                                    <dd className="text-sm font-semibold">{data?.episodes || "N/A"}</dd>
                                </div>
                                <div className="flex items-center justify-between gap-4 py-3">
                                    <dt className="text-sm text-muted-foreground">Status</dt>
                                    <dd>
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                                                isAiring
                                                    ? "border-accent/25 bg-accent/10 text-accent"
                                                    : "border-border bg-muted text-muted-foreground"
                                            }`}
                                        >
                                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                                            {data?.status || "N/A"}
                                        </span>
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between gap-4 py-3">
                                    <dt className="text-sm text-muted-foreground">Year</dt>
                                    <dd className="text-sm font-semibold">{data?.year || "N/A"}</dd>
                                </div>
                                <div className="flex items-center justify-between gap-4 py-3">
                                    <dt className="text-sm text-muted-foreground">Duration</dt>
                                    <dd className="text-sm font-semibold">{data?.duration || "N/A"}</dd>
                                </div>
                            </dl>
                        </section>

                        {/* Main Characters */}
                        {cast && cast.length > 0 && (
                            <section
                                aria-labelledby="characters-heading"
                                className="rounded-2xl border border-border bg-card p-5"
                            >
                                <h2 id="characters-heading" className="text-base font-bold tracking-tight">
                                    Main Characters
                                </h2>
                                <ul className="mt-4 flex flex-col gap-3">
                                    {cast?.filter((character: any) => character.role === "Main").slice(0, 4).map((character: any, index: number) => (
                                        <li key={index} className="flex items-center gap-3">
                                            <img
                                                src={character.character.images.jpg.image_url}
                                                alt={character.character.name}
                                                className="h-11 w-11 shrink-0 rounded-full border border-border object-cover"
                                            />
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-foreground">
                                                    {character.character.name}
                                                </p>
                                                <p className="text-xs capitalize text-muted-foreground">
                                                    {character.role}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </div>

                    {/* Right Column - Details and Episodes */}
                    <div className="order-1 lg:order-2">
                        <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                            <h1 className="text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">
                                {data?.title}
                            </h1>
                            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                                {data?.synopsis}
                            </p>

                            <div className="mt-7">
                                <button
                                    type="button"
                                    onClick={() => router.push(`/watch/${data?.title}?episode=1`)}
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/85"
                                >
                                    <PlayIcon className="h-3 w-3" />
                                    Watch Now
                                </button>
                            </div>

                            {/* Episodes Grid */}
                            {episodes && episodes.length > 0 && (
                                <section
                                    aria-labelledby="episodes-heading"
                                    className="mt-10 border-t border-border pt-8"
                                >
                                    <h2 id="episodes-heading" className="text-lg font-bold tracking-tight sm:text-xl">
                                        Episodes
                                    </h2>
                                    <div className="mt-5 grid max-h-96 grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2 md:grid-cols-3">
                                        {episodes?.map((episode: any, index: number) => (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() => router.push(`/watch/${data?.title}?episode=${episode.mal_id}`)}
                                                className="rounded-xl border border-border bg-background/60 p-4 text-left transition-colors hover:border-foreground/30 hover:bg-muted"
                                            >
                                                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                                                    Episode {episode.mal_id}
                                                </p>
                                                <p className="mt-1.5 line-clamp-2 text-sm font-medium leading-snug text-foreground">
                                                    {episode.title}
                                                </p>
                                                {episode.aired && (
                                                    <p className="mt-2 text-xs text-muted-foreground">
                                                        {new Date(episode.aired).toLocaleDateString()}
                                                    </p>
                                                )}
                                                {episode.score && (
                                                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">
                                                        <StarIcon className="h-3 w-3 text-accent" />
                                                        {episode.score}
                                                    </p>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </article>
                    </div>
                </div>
            </main>
        </div>
    );
}
