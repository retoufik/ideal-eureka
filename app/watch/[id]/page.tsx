"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from "next/navigation";
import axios from 'axios';
import { useSearchParams } from 'next/navigation';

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
            <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-4"></div>
                    <div className="text-xl text-white">Loading anime...</div>
                </div>
            </div>
        );
    }

    if (!animeData) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
                <div className="text-center">
                    <div className="text-6xl mb-4">❌</div>
                    <div className="text-xl text-red-400">Anime not found</div>
                    <button
                        onClick={() => router.back()}
                        className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6">
                    <button
                        onClick={() => router.back()}
                        className="mb-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                        ← Back
                    </button>
                    <h1 className="text-4xl font-bold mb-2 text-white">{animeData.title}</h1>
                    <p className="text-xl text-blue-400 font-semibold">Episode {currentEpisode}</p>
                    {episodes[currentEpisode - 1]?.title && episodes[currentEpisode - 1]?.title !== `Episode ${currentEpisode}` && (
                        <p className="text-lg text-gray-300 mt-1">{episodes[currentEpisode - 1]?.title}</p>
                    )}
                </div>

            <div className="mb-8">
                <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-700">
                    {animeData && !loadingVideo ? (
                        <div className="aspect-video">
                            <iframe
                                src={getIframeUrl()}
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                allowFullScreen
                                className="w-full h-full"
                                title={`${animeData.title} Episode ${currentEpisode}`}
                            />
                        </div>
                    ) : (
                        <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                            <div className="text-white text-center p-8">
                                {loadingVideo ? (
                                    <>
                                        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-4"></div>
                                        <div className="text-2xl mb-2 font-semibold">Loading video...</div>
                                        <div className="text-lg opacity-75">Please wait while we load Episode {currentEpisode}</div>
                                    </>
                                ) : (
                                    <>
                                        <div className="text-6xl mb-4">🎬</div>
                                        <div className="text-2xl mb-2 font-semibold">Loading Player...</div>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Video Info */}
            <div className="mb-8">
                <div className="bg-gradient-to-r from-purple-900 to-blue-900 rounded-xl shadow-lg p-6 border border-purple-700">
                    <h3 className="text-2xl font-bold mb-4 text-white flex items-center">
                        🎬 Now Watching
                    </h3>
                    <p className="text-purple-200 mb-2">
                        <strong>{animeData.title}</strong> - Episode {currentEpisode}
                    </p>
                    <div className="bg-purple-800 bg-opacity-50 rounded-lg p-4">
                        <p className="text-purple-100 text-sm">
                            💡 <strong>Tip:</strong> Use the episode list below to navigate between episodes
                        </p>
                    </div>
                </div>
            </div>

            {/* Episode List */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Episodes */}
                <div className="lg:col-span-2">
                    <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
                        <h2 className="text-2xl font-bold mb-4 text-white">📺 Episodes</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 max-h-96 overflow-y-auto">
                            {episodes && episodes.length > 0 ? (
                                episodes.map((episode, index) => (
                                    <button
                                        key={episode.mal_id}
                                        onClick={() => handleEpisodeSelect(index + 1)}
                                        className={`p-3 rounded-lg border-2 text-center transition-all duration-200 ${
                                            currentEpisode === (index + 1)
                                                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-500 shadow-lg transform scale-105'
                                                : 'bg-gray-700 border-gray-600 text-white hover:border-blue-400 hover:bg-gray-600 hover:shadow-md hover:transform hover:scale-105'
                                        }`}
                                    >
                                        <div className="font-bold text-sm">EP {index + 1}</div>
                                        {episode.title && episode.title !== `Episode ${index + 1}` && (
                                            <div className="text-xs mt-1 truncate" title={episode.title}>
                                                {episode.title}
                                            </div>
                                        )}
                                        {currentEpisode === (index + 1) && (
                                            <div className="text-xs mt-1 opacity-90">▶ Playing</div>
                                        )}
                                    </button>
                                ))
                            ) : (
                                <div className="col-span-full text-center py-8 text-gray-400">
                                    <div className="text-4xl mb-2">📺</div>
                                    <div>No episodes available</div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Anime Info Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
                        <h2 className="text-2xl font-bold mb-4 text-white">ℹ️ Anime Info</h2>
                        <div className="space-y-2 text-sm text-gray-300">
                            {animeData.score && (
                                <div><strong className="text-white">Score:</strong> {animeData.score}/10</div>
                            )}
                            {animeData.episodes && (
                                <div><strong className="text-white">Episodes:</strong> {animeData.episodes}</div>
                            )}
                            {animeData.status && (
                                <div><strong className="text-white">Status:</strong> {animeData.status}</div>
                            )}
                            {animeData.rating && (
                                <div><strong className="text-white">Rating:</strong> {animeData.rating}</div>
                            )}
                            {animeData.studios && animeData.studios.length > 0 && (
                                <div><strong className="text-white">Studio:</strong> {animeData.studios[0].name}</div>
                            )}
                            {animeData.aired.from && (
                                <div><strong className="text-white">Aired:</strong> {new Date(animeData.aired.from).getFullYear()}</div>
                            )}
                        </div>

                        {animeData.genres && animeData.genres.length > 0 && (
                            <div className="mt-4">
                                <strong className="block mb-2 text-white">Genres:</strong>
                                <div className="flex flex-wrap gap-1">
                                    {animeData.genres.map((genre) => (
                                        <span
                                            key={genre.mal_id}
                                            className="px-2 py-1 bg-blue-600 text-blue-100 text-xs rounded"
                                        >
                                            {genre.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {animeData.synopsis && (
                            <div className="mt-4">
                                <strong className="block mb-2 text-white">Synopsis:</strong>
                                <p className="text-sm text-gray-300 line-clamp-6">
                                    {animeData.synopsis}
                                </p>
                            </div>
                        )}

                        {animeData.title_english && animeData.title_english !== animeData.title && (
                            <div className="mt-4">
                                <strong className="block mb-2 text-white">English Title:</strong>
                                <p className="text-sm text-gray-300">
                                    {animeData.title_english}
                                </p>
                            </div>
                        )}

                        {animeData.title_japanese && (
                            <div className="mt-4">
                                <strong className="block mb-2 text-white">Japanese Title:</strong>
                                <p className="text-sm text-gray-300">
                                    {animeData.title_japanese}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}
