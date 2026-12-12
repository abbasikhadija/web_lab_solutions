// Homework — debounced TV show search (TVMaze public API, no key needed).
// Debounce = wait until the user STOPS typing for 500ms before fetching.
// All four UI states: loading, error, empty, results.
import { useState, useEffect } from "react";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Effect 1: debounce. Every keystroke starts a 500ms timer;
  // the cleanup cancels the previous timer, so only the last one finishes.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  // Effect 2: fetch when the debounced value changes
  useEffect(() => {
    if (debouncedQuery === "") {
      setResults([]);
      return;
    }

    const controller = new AbortController(); // lets us cancel the request
    setLoading(true);
    setError("");

    fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(debouncedQuery)}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => setResults(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message); // ignore our own cancel
      })
      .finally(() => setLoading(false));

    // Cleanup: abort the old request if a new search starts
    return () => controller.abort();
  }, [debouncedQuery]);

  return (
    <div>
      <h2>Show search (debounced)</h2>
      <input
        type="search"
        placeholder="Type a show name, e.g. friends"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && debouncedQuery && results.length === 0 && <p>No shows found.</p>}

      <ul className="user-list">
        {results.map((item) => (
          <li key={item.show.id}>
            <strong>{item.show.name}</strong>
            {item.show.premiered && <span> ({item.show.premiered.slice(0, 4)})</span>}
            <div className="muted">{item.show.genres.join(", ")}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MovieSearch;
