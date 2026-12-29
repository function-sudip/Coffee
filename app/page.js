
const articles = [
  {
    number: "01",
    category: "COFFEE BEANS",
    title: "Understanding the Different Types of Coffee Beans",
    description:
      "Discover Arabica, Robusta, Liberica, and Excelsa, and what makes each variety different.",
    link: "/coffee-beans",
  },
  {
    number: "02",
    category: "BREWING GUIDE",
    title: "A Beginner's Guide to Coffee Brewing Methods",
    description:
      "Explore popular ways to brew coffee, from French press to pour-over.",
    link: "/coffee-brewing",
  },
  {
    number: "03",
    category: "COFFEE BASICS",
    title: "What Is Espresso Coffee?",
    description:
      "Learn what espresso is, how it is prepared, and how it differs from regular coffee.",
    link: "/espresso",
  },
  {
    number: "04",
    category: "COFFEE CULTURE",
    title: "The History and Origins of Coffee",
    description:
      "Explore the journey of coffee from its early origins to the modern coffee shop.",
    link: "/coffee-history",
  },
];

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <a className="logo" href="/">COFFEE<span>.</span></a>

        <nav>
          <a href="/">Home</a>
          <a href="/coffee-beans">Coffee Beans</a>
          <a href="/coffee-brewing">Brewing</a>
          <a href="/espresso">Espresso</a>
          <a href="/coffee-history">History</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">YOUR GUIDE TO THE WORLD OF COFFEE</p>
          <h1>Discover the art of <em>coffee.</em></h1>
          <p className="hero-description">
            From the origins of coffee beans to the perfect brewing
            method, explore everything you need to know about coffee.
          </p>
          <a href="/coffee-beans" className="primary-button">
            Explore Coffee →
          </a>
        </div>

        <div className="hero-image" role="img" aria-label="Freshly brewed coffee in a ceramic cup" />
      </section>

      <section className="intro">
        <p className="eyebrow">A WORLD IN EVERY CUP</p>
        <h2>More than just a morning ritual.</h2>
        <p>
          Coffee is a story of agriculture, culture, science, and
          craftsmanship. Whether you are a beginner or a coffee
          enthusiast, there is always something new to discover.
        </p>
      </section>

      <section className="articles">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE & LEARN</p>
            <h2>Explore the world of coffee</h2>
          </div>
          <span>OUR GUIDES / 2026</span>
        </div>

        <div className="article-grid">
          {articles.map((article) => (
            <article className="article-card" key={article.number}>
              <span className="article-number">{article.number}</span>
              <p className="eyebrow">{article.category}</p>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <a href={article.link}>Read article →</a>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <a className="logo" href="/">COFFEE<span>.</span></a>
        <p>Explore. Learn. Enjoy every cup.</p>
        <small>© 2026 Coffee Knowledge</small>
      </footer>
    </main>
  );
}
