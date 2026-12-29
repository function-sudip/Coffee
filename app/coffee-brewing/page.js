
import Link from "next/link";

export const metadata = {
  title: "Coffee Brewing Methods: 5 Popular Ways to Brew Coffee",
  description:
    "Learn about five popular coffee brewing methods, including French press, pour-over, espresso, AeroPress and cold brew.",
  alternates: { canonical: "/coffee-brewing" },
};

const methods = [
  {
    name: "French Press",
    description:
      "French press coffee is made by steeping ground coffee in hot water before separating the grounds using a metal mesh filter. It produces a full-bodied cup with more natural coffee oils.",
  },
  {
    name: "Pour Over",
    description:
      "Pour-over coffee involves pouring hot water over ground coffee in a filter. The water passes through the coffee and drips into a serving vessel. It offers control over brewing and produces a clean cup.",
  },
  {
    name: "Espresso",
    description:
      "Espresso is prepared by forcing hot water through finely ground coffee under pressure. It produces a concentrated coffee beverage with a distinctive flavour and crema.",
  },
  {
    name: "AeroPress",
    description:
      "The AeroPress uses air pressure to push brewed coffee through a filter. It is compact, portable and allows experimentation with different brewing recipes.",
  },
  {
    name: "Cold Brew",
    description:
      "Cold brew is made by steeping coffee grounds in cold or room-temperature water for an extended period. It generally produces a smooth, less acidic-tasting beverage.",
  },
];

export default function BrewingPage() {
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
          <Link href="/">Home</Link> / Coffee Brewing
        </div>

        <p className="eyebrow">COFFEE KNOWLEDGE / BREWING GUIDE</p>

        <h1>5 Popular Coffee Brewing Methods Explained</h1>

        <p className="article-lead">
          The way coffee is brewed can significantly influence its
          flavour, aroma, strength and texture. Discover five popular
          methods and how they work.
        </p>

        <div className="article-image brewing-image"
          role="img" aria-label="Coffee being prepared using a brewing method"
        />

        <section>
          <h2>What are coffee brewing methods?</h2>
          <p>
            Coffee brewing methods describe the different techniques
            used to extract flavour from roasted and ground coffee
            beans using water.
          </p>
          <p>
            Factors such as water temperature, brewing time, grind
            size and coffee-to-water ratio affect the final cup.
          </p>
        </section>

        {methods.map((method, index) => (
          <section key={method.name}>
            <h2>{index + 1}. {method.name}</h2>
            <p>{method.description}</p>
          </section>
        ))}

        <section>
          <h2>Which coffee brewing method is best?</h2>
          <p>
            There is no single best brewing method. French press
            produces a fuller-bodied drink, while pour-over offers
            a cleaner cup. Espresso is concentrated, and cold brew
            is prepared using a longer cold-water extraction.
          </p>
        </section>

        <section className="related">
          <h2>Related coffee guides</h2>
          <ul>
            <li><Link href="/coffee-beans">Types of Coffee Beans</Link></li>
            <li><Link href="/espresso">What Is Espresso?</Link></li>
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
