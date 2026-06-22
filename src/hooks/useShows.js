import { useState, useEffect, useMemo } from 'react';

/**
 * API endpoint — TVmaze public API (no key required).
 * Page 1 returns shows with IDs ~250–500, providing a rich variety.
 */
const API_URL = 'https://api.tvmaze.com/shows?page=1';

/**
 * Curated genre order — the most popular/marketable genres appear first
 * in the genre tab bar.
 */
const POPULAR_GENRES = [
  'Drama',
  'Comedy',
  'Action',
  'Sci-Fi',
  'Crime',
  'Thriller',
  'Romance',
  'Horror',
];

/**
 * useShows — Custom hook that fetches TV show data from TVmaze and
 * exposes derived state (genres, filtered results, featured show).
 *
 * @param {string} activeTab   — Currently selected genre tab.
 * @param {string} searchQuery — Current search input value.
 *
 * @returns {{
 *   shows:         Object[],
 *   loading:       boolean,
 *   error:         string|null,
 *   genres:        string[],
 *   filteredShows: Object[],
 *   featuredShow:  Object|null,
 * }}
 */
export default function useShows(activeTab, searchQuery) {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Fetch shows on mount ──
  useEffect(() => {
    const controller = new AbortController();

    const fetchShows = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Failed to fetch shows');
        }

        const data = await response.json();

        // Keep only shows with a poster image and a summary
        const validShows = data.filter(
          (show) => show.image?.medium && show.summary,
        );

        // Sort by rating descending so the best show is at index 0
        validShows.sort(
          (a, b) => (b.rating?.average || 0) - (a.rating?.average || 0),
        );

        setShows(validShows);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Error fetching data:', err);
          setError('Failed to load shows. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchShows();

    // Abort in-flight request on unmount (strict-mode safe)
    return () => controller.abort();
  }, []);

  // ── Derive available genre tabs ──
  const genres = useMemo(() => {
    if (!shows.length) return ['All'];

    const allGenres = new Set();
    shows.forEach((show) =>
      show.genres.forEach((genre) => allGenres.add(genre)),
    );

    const availablePopularGenres = POPULAR_GENRES.filter((g) =>
      allGenres.has(g),
    );

    return ['All', ...availablePopularGenres];
  }, [shows]);

  // ── Filter shows by genre + search ──
  const filteredShows = useMemo(() => {
    return shows.filter((show) => {
      const matchesGenre =
        activeTab === 'All' || show.genres.includes(activeTab);
      const matchesSearch = show.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesGenre && matchesSearch;
    });
  }, [shows, activeTab, searchQuery]);

  // ── Featured show (highest-rated) ──
  const featuredShow = shows.length > 0 ? shows[0] : null;

  return { shows, loading, error, genres, filteredShows, featuredShow };
}
