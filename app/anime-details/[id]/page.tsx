"use client";

import { useEffect, useState } from 'react';
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import Image from 'next/image';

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
        return <div>Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
            {/* Header */}
            <header className="bg-black/80 backdrop-blur-sm border-b border-red-900/30 sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => router.back()}
                                className="text-red-500 hover:text-red-400 transition-colors flex items-center space-x-2"
                            >
                                <span>←</span>
                                <span>Back</span>
                            </button>
                            <h1 className="text-xl font-bold text-red-500">🏴‍☠️ AnimeVault</h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-400 text-sm">🔥 Free Streaming</span>
                            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors text-sm">
                                ⚡ Premium
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Image and Basic Info */}
                    <div className="lg:col-span-1">
                        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-700/50">
                            <div className="relative">
                                <img
                                    src={data?.images?.jpg?.large_image_url || data?.images?.jpg?.image_url}
                                    alt={data?.title}
                                    className="w-full rounded-lg mb-6 shadow-md"
                                />
                                <div className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-full font-bold text-sm">
                                    {data?.score || 'N/A'} ⭐
                                </div>
                                <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                                    🔥 FREE
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg border border-gray-600/30">
                                    <span className="font-semibold text-gray-300">Score:</span>
                                    <span className="text-yellow-400 font-bold">⭐ {data?.score || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg border border-gray-600/30">
                                    <span className="font-semibold text-gray-300">Episodes:</span>
                                    <span className="text-blue-400 font-bold">{data?.episodes || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg border border-gray-600/30">
                                    <span className="font-semibold text-gray-300">Status:</span>
                                    <span className={`font-bold px-2 py-1 rounded text-sm ${
                                        data?.status === 'Finished Airing' ? 'bg-green-600/20 text-green-400 border border-green-500/30' :
                                        data?.status === 'Currently Airing' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' :
                                        'bg-gray-600/20 text-gray-400 border border-gray-500/30'
                                    }`}>
                                        {data?.status || 'N/A'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg border border-gray-600/30">
                                    <span className="font-semibold text-gray-300">Year:</span>
                                    <span className="text-purple-400 font-bold">{data?.year || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg border border-gray-600/30">
                                    <span className="font-semibold text-gray-300">Duration:</span>
                                    <span className="text-indigo-400 font-bold">{data?.duration || 'N/A'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Main Characters */}
                        {cast && cast.length > 0 && (
                            <div className="bg-white rounded-xl shadow-xl p-6 mt-6 hover:shadow-2xl transition-shadow duration-300">
                                <h2 className="text-xl font-bold mb-4 text-gray-800">Main Characters</h2>
                                <div className="space-y-4">
                                    {cast?.filter((character: any) => character.role === "Main").slice(0, 4).map((character: any, index: any) => (
                                        <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                            <img
                                                src={character.character.images.jpg.image_url}
                                                alt={character.character.name}
                                                className="w-12 h-12 rounded-full object-cover shadow-md"
                                            />
                                            <div>
                                                <p className="font-semibold text-gray-800">{character.character.name}</p>
                                                <p className="text-sm text-blue-600 capitalize">{character.role}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Details and Episodes */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                            <h1 className="text-3xl font-bold mb-4 text-gray-800">{data?.title}</h1>
                            <p className="text-gray-600 leading-relaxed mb-6">{data?.synopsis}</p>

                            <div className="mb-6">
                                <button
                                    onClick={() => router.push(`/watch/${data?.title}?episode=1`)}
                                    className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg font-semibold text-lg"
                                >
                                    🎬 Watch Now
                                </button>
                            </div>

                            {/* Episodes Grid */}
                            {episodes && episodes.length > 0 && (
                                <div>
                                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Episodes</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                                        {episodes?.map((episode: any, index: any) => (
                                            <div
                                                key={index}
                                                onClick={() => router.push(`/watch/${data?.title}?episode=${episode.mal_id}`)}
                                                className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg cursor-pointer hover:from-blue-50 hover:to-blue-100 transition-all duration-200 shadow-sm hover:shadow-md border border-gray-200"
                                            >
                                                <p className="font-bold text-blue-600 mb-2">Episode {episode.mal_id}</p>
                                                <p className="text-sm text-gray-700 mb-2 line-clamp-2">{episode.title}</p>
                                                {episode.aired && (
                                                    <p className="text-xs text-gray-500 mb-1">📅 {new Date(episode.aired).toLocaleDateString()}</p>
                                                )}
                                                {episode.score && (
                                                    <p className="text-xs text-yellow-600 font-semibold">⭐ {episode.score}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
