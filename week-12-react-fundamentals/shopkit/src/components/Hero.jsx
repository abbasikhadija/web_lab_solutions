// Activity C — JSX with variables and className
function Hero() {
  // Change these variables and save: the page updates (HMR)
  const headline = "Gear up for the new semester";
  const subtext = "Keyboards, mice and more for student developers.";
  const discount = 20;

  return (
    <section className="hero">
      <h2>{headline}</h2>
      <p>{subtext}</p>
      {/* An expression inside {} — a ternary picks one of two values */}
      <p>{discount > 0 ? `Save ${discount}% this week!` : "Check back soon for deals."}</p>
    </section>
  );
}

export default Hero;
