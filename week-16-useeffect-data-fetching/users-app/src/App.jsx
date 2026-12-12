// Week 16 — useEffect and data fetching. Tabs switch between the exercises.
import { useState } from "react";
import TitleCounter from "./components/TitleCounter";
import CartTotals from "./components/CartTotals";
import UserList from "./components/UserList";
import MovieSearch from "./components/MovieSearch";

const tabs = ["Users", "Title effect", "Derived cart", "Show search"];

function App() {
  const [tab, setTab] = useState("Users");

  return (
    <main className="container">
      <h1>useEffect Lab</h1>
      <nav className="tabs">
        {tabs.map((t) => (
          <button key={t} type="button" className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </nav>

      {tab === "Users" && <UserList />}
      {tab === "Title effect" && <TitleCounter />}
      {tab === "Derived cart" && <CartTotals />}
      {tab === "Show search" && <MovieSearch />}
    </main>
  );
}

export default App;
