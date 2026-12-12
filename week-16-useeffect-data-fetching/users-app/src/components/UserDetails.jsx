// Activity 3 — select a user, show details from https://api.mydummyapi.com/users/:id
// [userId] dependency: the effect re-runs every time a different user is selected.
import { useState, useEffect } from "react";

function UserDetails({ userId, onClose }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    fetch(`https://api.mydummyapi.com/users/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!ignore) setUser(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // If the user clicks another name quickly, ignore the OLD response
    return () => {
      ignore = true;
    };
  }, [userId]);

  return (
    <aside className="details">
      <button type="button" onClick={onClose}>Close</button>
      {loading && <p>Loading user...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && user && (
        <>
          <img src={user.avatar} alt={`Avatar of ${user.name}`} width="80" height="80" />
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Address: {user.address}</p>
          <p>ID: {user.id}</p>
        </>
      )}
    </aside>
  );
}

export default UserDetails;
