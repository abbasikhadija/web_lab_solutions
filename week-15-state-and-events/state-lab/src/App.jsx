// Week 15 — one app with tabs. The selected tab is itself a piece of state.
import { useState } from "react";
import BrokenCounter from "./components/BrokenCounter";
import Counter from "./components/Counter";
import SignupForm from "./components/SignupForm";
import Catalogue from "./components/Catalogue";
import TodoApp from "./components/TodoApp";
import MultiStepForm from "./components/MultiStepForm";

const tabs = ["Counter", "Signup", "Catalogue", "To-do", "Multi-step"];

function App() {
  const [tab, setTab] = useState("Counter");

  return (
    <main className="container">
      <h1>State and Events</h1>
      <nav className="tabs">
        {tabs.map((t) => (
          <button key={t} type="button" className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </nav>

      {tab === "Counter" && (
        <>
          <BrokenCounter />
          <Counter />
        </>
      )}
      {tab === "Signup" && <SignupForm />}
      {tab === "Catalogue" && <Catalogue />}
      {tab === "To-do" && <TodoApp />}
      {tab === "Multi-step" && <MultiStepForm />}
    </main>
  );
}

export default App;
