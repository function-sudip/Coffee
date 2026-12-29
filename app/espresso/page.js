
import Link from "next/link";

export const metadata = {
  title: "What Is Espresso? A Beginner's Guide",
  description:
    "Discover what espresso is, how it is made, its characteristics and how it differs from regular brewed coffee.",
  alternates: { canonical: "/espresso" },
};

export default function EspressoPage() {
  return (
    <main className="article-page">
      <header className="navbar">
        <Link className="logo" href="/">COFFEE<span>.</span></Link>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/coffee-beans">Beans</Link>
          <Link href="/coffee-brewing">Brewing</Link>
          <Link href="/espresso">Espresso</Link>
          <Link href="/coffee-history">History</Link>
        </nav>
      </header>

      <article className="article-content">
        <div className="breadcrumb">
          <Link href="/">Home</Link> / Espresso
        </div>

        <p className="eyebrow">COFFEE KNOWLEDGE / COFFEE BASICS</p>

        <h1>What Is Espresso? Everything You Need to Know</h1>

        <p className="article-lead">
          Espresso is a concentrated coffee beverage prepared by
          forcing hot water through finely ground coffee under
          pressure. It is the foundation of many popular coffee drinks.
        </p>

        <div className="article-image espresso-image"
          role="img" aria-label="Freshly prepared espresso coffee"
        />

        <section>
          <h2>How is espresso made?</h2>
          <p>
            Espresso is typically prepared using an espresso machine.
            Finely ground coffee is placed into a portafilter and
            compressed into an even bed before water is passed through
            it under pressure.
          </p>
          <p>
            The result is a small, concentrated coffee with a rich
            flavour and often a golden-brown foam layer called crema.
          </p>
        </section>

        <section>
          <h2>What is crema in espresso?</h2>
          <p>
            Crema is the thin foam that can form on the surface of
            freshly extracted espresso. It develops through the
            interaction of gases, oils and other compounds during
            extraction.
          </p>
        </section>

        <section>
          <h2>Espresso vs regular coffee</h2>
          <p>
            Espresso and regular brewed coffee use the same basic
            ingredient: roasted coffee beans. However, they differ
            in preparation, concentration and serving size.
          </p>
          <p>
            Espresso is prepared under pressure and served in a
            relatively small quantity. Filter coffee typically uses
            gravity and a larger volume of water.
          </p>
        </section>

        <section>
          <h2>Popular espresso-based drinks</h2>
          <ul>
            <li><strong>Americano:</strong> Espresso diluted with hot water.</li>
            <li><strong>Cappuccino:</strong> Espresso with steamed milk and milk foam.</li>
            <li><strong>Latte:</strong> Espresso with a larger quantity of steamed milk.</li>
            <li><strong>Macchiato:</strong> Espresso marked with a small amount of milk.</li>
            <li><strong>Mocha:</strong> Espresso combined with chocolate and milk.</li>
          </ul>
        </section>

        <section className="related">
          <h2>Continue learning</h2>
          <ul>
            <li><Link href="/coffee-beans">Types of Coffee Beans</Link></li>
            <li><Link href="/coffee-brewing">Coffee Brewing Methods</Link></li>
          </ul>
        </section>
      </article>

      <footer>
        <Link className="logo" href="/">COFFEE<span>.</span></Link>
        <p>Explore. Learn. Enjoy every cup.</p>
      </footer>
    </main>
  );
}
