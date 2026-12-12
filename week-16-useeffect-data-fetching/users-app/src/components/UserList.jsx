// Topic 2 + Activity C + practice Activities 1, 2, 3
// Four UI branches: loading -> error -> empty -> list
import { useState, useEffect } from "react";
import UserDetails from "./UserDetails";

const API_URL = "https://api.mydummyapi.com/users";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(""); // Activity C
  const [favorites, setFavorites] = useState([]); // Activity 2: ids of favourite users
  const [selectedId, setSelectedId] = useState(null); // Activity 3

  // Fetch ONCE when the component mounts ([] dependency)
  useEffect(() => {
    let ignore = false; // cleanup flag: don't set state after unmount

    fetch(API_URL)
      .then((res) => {
        // fetch does NOT throw on 404/500, so check res.ok ourselves
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!ignore) setUsers(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // Cleanup runs on unmount (and before the effect re-runs)
    return () => {
      ignore = true;
    };
  }, []);

  // Activity 1 — delete = filter out that user (immutable update)
  function handleDelete(id) {
    setUsers(users.filter((u) => u.id !== id));
    if (selectedId === id) setSelectedId(null);
  }

  // Activity 2 — toggle favourite: add the id if missing, remove it if present
  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((f) => f !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  // Activity C — DERIVED data: filter during render, don't store in state
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  // 1. loading  2. error  (early returns)
  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div>
      <h2>Users ({favorites.length} favourites)</h2>
      <input
        type="search"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 3. empty */}
      {filteredUsers.length === 0 && <p>No users found.</p>}

      {/* 4. list */}
      <ul className="user-list">
        {filteredUsers.map((u) => (
          <li key={u.id}>
            <button type="button" className="link" onClick={() => setSelectedId(u.id)}>
              <strong>{u.name}</strong>
            </button>{" "}
            - {u.email}
            <div className="muted">{u.address}</div>
            <button type="button" onClick={() => toggleFavorite(u.id)}>
              {favorites.includes(u.id) ? "★ Favourite" : "☆ Favourite"}
            </button>
            <button type="button" onClick={() => handleDelete(u.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {/* Activity 3: details panel fetches ONE user when selectedId changes */}
      {selectedId !== null && <UserDetails userId={selectedId} onClose={() => setSelectedId(null)} />}
    </div>
  );
}

export default UserList;
