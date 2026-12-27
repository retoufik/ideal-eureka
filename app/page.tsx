"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { AnimeCard } from "@/components/anime-card";
import { Dunes } from "@/components/dunes";
import { CheckIcon, PlayIcon, SearchIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const PERKS = ["No registration", "HD quality", "Fast servers", "No ads"];

export default function Home() {
  const [data, setData] = useState<any[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Search function
  const handleSearch = async (term: string) => {
    if (!term.trim()) {
      // If search term is empty, fetch top anime
      fetchTopAnime(1);
      setSearchTerm("");
      return;
    }

    setIsSearching(true);
    setSearchTerm(term);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_ANIME_SEARCH_API_URL}?q=${encodeURIComponent(term)}&limit=25`
      );
      setData(response.data.data || []);
      setHasNextPage(false); // Search results don't have pagination in this implementation
      setCurrentPage(1);
    } catch (error) {
      console.error("Error searching anime:", error);
      setData([]);
    } finally {
      setIsSearching(false);
      setHasLoaded(true);
    }
  };

  // Fetch top anime function
  const fetchTopAnime = async (page: number) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_ANIME_LIST_API_URL}?page=${page}`
      );

      if (page === 1) {
        setData(response.data.data);
      } else {
        setData((prevData) => [...prevData, ...response.data.data]);
      }

      setHasNextPage(response.data.pagination.has_next_page);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setHasLoaded(true);
    }
  };

  useEffect(() => {
    // this effect runs once on mount and everytime the user click next-page
    if (!searchTerm) {
      fetchTopAnime(currentPage);
      // to ensure the page is always scrolled to the top
      window.scrollTo(0, 0);
    }
  }, [currentPage]); // Fixed: Added currentPage dependency

  const backToTopAnime = () => {
    setSearchTerm("");
    setCurrentPage(1);
    fetchTopAnime(1);
  };

  return (
    <div className="min-h-screen">
      <SiteHeader
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearch={handleSearch}
        isSearching={isSearching}
      />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden border-b border-border">
        <Dunes />
        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-36 pt-14 sm:px-8 sm:pb-48 sm:pt-20">
          <p className="inline-flex items-center rounded-full border border-border bg-card/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Free streaming
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Unlimited anime
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            Stream thousands of anime episodes for free.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2.5">
            {PERKS.map((perk) => (
              <li key={perk} className="inline-flex items-center gap-2 text-sm text-foreground/90">
                <CheckIcon className="h-4 w-4 text-accent" />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        {data && data.length > 0 ? (
          <div className="flex flex-col gap-16">
            {/* Featured Section */}
            <section aria-labelledby="featured-heading">
              <div className="mb-6 flex items-center gap-3">
                <h3 id="featured-heading" className="text-xl font-bold tracking-tight sm:text-2xl">
                  Featured Anime
                </h3>
                <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Hot
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {data.slice(0, 6).map((element, index) => (
                  <AnimeCard key={element.mal_id ?? index} anime={element} />
                ))}
              </div>
            </section>

            {/* All Anime Grid */}
            <section aria-labelledby="all-heading">
              <div className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 id="all-heading" className="text-xl font-bold tracking-tight sm:text-2xl">
                  {searchTerm ? <>Search results for “{searchTerm}”</> : "All Anime"}
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {searchTerm ? `${data.length} found` : `${data.length} titles`}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {data.map((element, index) => (
                  <AnimeCard key={element.mal_id ?? index} anime={element} />
                ))}
              </div>
            </section>
          </div>
        ) : hasLoaded ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center">
            <SearchIcon className="h-8 w-8 text-muted-foreground" />
            <h2 className="text-xl font-bold tracking-tight">
              {searchTerm ? <>No anime found for “{searchTerm}”</> : "No anime found"}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
              Try a different title, or head back to the top anime list.
            </p>
            <button
              type="button"
              onClick={backToTopAnime}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground/85"
            >
              Back to Top Anime
            </button>
          </div>
        ) : (
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center">
            <span
              aria-hidden="true"
              className="h-10 w-10 animate-spin rounded-full border-2 border-border border-t-foreground"
            />
            <h2 className="text-xl font-bold tracking-tight">Loading...</h2>
            <p className="text-sm text-muted-foreground">Fetching the best anime for you...</p>
          </div>
        )}

        {hasNextPage && !searchTerm && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setCurrentPage(currentPage + 1)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/85"
            >
              <PlayIcon className="h-3 w-3" />
              Load More Anime
            </button>
          </div>
        )}

        {searchTerm && data.length > 0 && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={backToTopAnime}
              className="inline-flex items-center justify-center rounded-full border border-border bg-card px-8 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
            >
              Back to Top Anime
            </button>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
