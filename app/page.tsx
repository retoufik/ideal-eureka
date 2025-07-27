"use client";

import { useEffect, useState } from 'react';
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Home() {
  const [data, setData] = useState<any[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const router = useRouter();

  // Search function
  const handleSearch = async (term: string) => {
    if (!term.trim()) {
      // If search term is empty, fetch top anime
      fetchTopAnime(1);
      setSearchTerm('');
      return;
    }

    setIsSearching(true);
    setSearchTerm(term);
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_ANIME_SEARCH_API_URL}?q=${encodeURIComponent(term)}&limit=25`);
      setData(response.data.data || []);
      setHasNextPage(false); // Search results don't have pagination in this implementation
      setCurrentPage(1);
    } catch (error) {
      console.error('Error searching anime:', error);
      setData([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Fetch top anime function
  const fetchTopAnime = async (page: number) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_ANIME_LIST_API_URL}?page=${page}`);

      if (page === 1) {
        setData(response.data.data);
      } else {
        setData(prevData => [...prevData, ...response.data.data]);
      }

      setHasNextPage(response.data.pagination.has_next_page);
    } catch (error) {
      console.error('Error fetching data:', error);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
      {/* Header with piracy-style navigation */}
      <header className="bg-black/80 backdrop-blur-sm border-b border-red-900/30 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-red-500">
                🏴‍☠️ AnimeVault
              </h1>
              <div className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Home</a>
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Latest</a>
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Popular</a>
                <a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Genres</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search anime..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch(searchTerm);
                    }
                  }}
                  className="bg-gray-800 text-white px-4 py-2 pr-10 rounded-lg border border-gray-700 focus:border-red-500 focus:outline-none w-64"
                />
                <button
                  onClick={() => handleSearch(searchTerm)}
                  className="absolute right-2 top-1.5 text-gray-400 hover:text-red-400 transition-colors p-1"
                >
                  {isSearching ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                  ) : (
                    <span>🔍</span>
                  )}
                </button>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors">
                ⚡ Premium
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500">
            🔥 UNLIMITED ANIME
          </h2>
          <p className="text-gray-300 text-xl mb-6">Stream thousands of anime episodes for FREE</p>
          <div className="flex justify-center space-x-4 text-sm text-gray-400">
            <span className="flex items-center"><span className="text-green-400 mr-1">✓</span> No Registration</span>
            <span className="flex items-center"><span className="text-green-400 mr-1">✓</span> HD Quality</span>
            <span className="flex items-center"><span className="text-green-400 mr-1">✓</span> Fast Servers</span>
            <span className="flex items-center"><span className="text-green-400 mr-1">✓</span> No Ads</span>
          </div>
        </div>

        <main>
          {data && data.length > 0 ? (
            <>
              {/* Featured Section */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                  🎯 Featured Anime <span className="ml-2 text-red-500 text-sm">HOT</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {data.slice(0, 6).map((element, index) => (
                    <div
                      key={index}
                      onClick={() => router.push(`/anime-details/${element.mal_id}`)}
                      className="group relative bg-gray-800/50 backdrop-blur-sm rounded-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 border border-gray-700/50 hover:border-red-500/50"
                    >
                      <div className="aspect-[3/4] overflow-hidden relative">
                        <img
                          src={element.images?.jpg?.large_image_url || element.images?.jpg?.image_url}
                          alt={element.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                          {element.score || 'N/A'}⭐
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold text-sm">
                            🎬 WATCH NOW
                          </button>
                        </div>
                      </div>
                      <div className="p-3">
                        <h3 className="font-bold text-white mb-1 line-clamp-2 text-sm group-hover:text-red-400 transition-colors">
                          {element.title}
                        </h3>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                          <span>{element.type || 'TV'}</span>
                          <span className="text-green-400">✓ Available</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* All Anime Grid */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                  {searchTerm ? (
                    <>🔍 Search Results for "{searchTerm}" <span className="ml-2 text-gray-400 text-sm">({data.length} found)</span></>
                  ) : (
                    <>📺 All Anime <span className="ml-2 text-gray-400 text-sm">({data.length} titles)</span></>
                  )}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  {data.map((element, index) => (
                    <div
                      key={index}
                      onClick={() => router.push(`/anime-details/${element.mal_id}`)}
                      className="group relative bg-gray-800/30 backdrop-blur-sm rounded-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 border border-gray-700/30 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/20"
                    >
                      <div className="aspect-[3/4] overflow-hidden relative">
                        <img
                          src={element.images?.jpg?.large_image_url || element.images?.jpg?.image_url}
                          alt={element.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                          {element.episodes || '?'} EP
                        </div>
                        <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                          {element.score || 'N/A'}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <button className="w-full bg-red-600 hover:bg-red-700 text-white py-1.5 rounded text-xs font-semibold">
                            ▶ WATCH
                          </button>
                        </div>
                      </div>
                      <div className="p-3">
                        <h3 className="font-semibold text-white mb-1 line-clamp-2 text-sm group-hover:text-red-400 transition-colors">
                          {element.title}
                        </h3>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                          <span>{element.type || 'TV'}</span>
                          <span className="text-green-400">●</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600 mx-auto mb-4"></div>
                <h2 className="text-2xl font-bold text-white mb-2">Loading...</h2>
                <p className="text-gray-400 text-lg">Fetching the best anime for you...</p>
              </div>
            </div>
          )}

          {hasNextPage && !searchTerm && (
            <div className="text-center mt-12">
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:from-red-700 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg border border-red-500/50"
              >
                🔥 Load More Anime
              </button>
            </div>
          )}

          {searchTerm && (
            <div className="text-center mt-12">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setCurrentPage(1);
                  fetchTopAnime(1);
                }}
                className="px-8 py-4 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg border border-gray-500/50"
              >
                🏠 Back to Top Anime
              </button>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-16 border-t border-gray-800 pt-8">
          <div className="text-center text-gray-400">
            <p className="mb-4">⚠️ This site is for educational purposes only</p>
            <div className="flex justify-center space-x-6 text-sm">
              <a href="#" className="hover:text-red-400 transition-colors">DMCA</a>
              <a href="#" className="hover:text-red-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-red-400 transition-colors">Terms</a>
              <a href="#" className="hover:text-red-400 transition-colors">Contact</a>
            </div>
            <p className="mt-4 text-xs">© 2024 AnimeVault - All rights reserved</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

