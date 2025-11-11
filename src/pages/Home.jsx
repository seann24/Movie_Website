import Moviecard from "../components/moviecard";
import { searchMovies, getPopularMovies } from "../services/api";
import useDebounce from "../services/debounce";
import "../css/Home.css";
import { useState, useEffect, useCallback } from "react";

function Home() {
  const [searchQuery, setSearchQuery] = useState(""); //query term
  const [movies, setMovies] = useState([]); //results
  const [error, setError] = useState(null); //error state
  const [loading, setLoading] = useState(true); //loading state

  const debouncedQuery = useDebounce(searchQuery, 500);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load movies");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  useEffect(() => {
    // Real-time: Search as user types (debounced)
    if (!debouncedQuery.trim()) return;
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const searchResults = await searchMovies(debouncedQuery);
        setMovies(searchResults);
        setError(null);
      } catch (err) {
        setError("Failed to search movies...");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [debouncedQuery]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  const columns = 4;

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
      {error && <div className="error-message"> {error}</div>}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <>
          {searchQuery.trim() && (
            <h2 className="search-results">
              Search Results for: {searchQuery}
            </h2>
          )}

          <div className="movies-grid">
            {movies.map((movie) => (
              <Moviecard movie={movie} key={movie.id} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
