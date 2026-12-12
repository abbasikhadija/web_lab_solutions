// Week 12 Homework — homepage built with React Bootstrap.
// Our own layout is split into 4 components; they use the library's components inside.
import SiteNavbar from "./components/SiteNavbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import SiteFooter from "./components/SiteFooter";

function App() {
  return (
    <>
      <SiteNavbar />
      <main>
        <Hero />
        <Features />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
