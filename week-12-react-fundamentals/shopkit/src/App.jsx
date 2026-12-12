// App.jsx — the ROOT component. It stacks other components like LEGO blocks.
// Activities A–D: Header -> Hero -> three ProductCards -> Footer
import Header from "./components/Header";
import Hero from "./components/Hero";
import Greeting from "./components/Greeting";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

function App() {
  // A Fragment <>...</> groups siblings without adding an extra <div>
  return (
    <>
      <Header />
      <main className="container">
        <Greeting />
        <Hero />
        <h2>Featured</h2>
        {/* Same component used three times. All look the same today —
            props (Week 14) will make each card different. */}
        <div className="grid">
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
