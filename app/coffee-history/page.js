
import Link from "next/link";

export const metadata = {
  title: "History of Coffee: From Ethiopia to the World",
  description:
    "Explore the history of coffee, from its early association with Ethiopia to its spread across the Middle East, Europe and the world.",
  alternates: { canonical: "/coffee-history" },
};

export default function CoffeeHistoryPage() {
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
          <Link href="/">Home</Link> / Coffee History
        </div>

        <p className="eyebrow">COFFEE KNOWLEDGE / COFFEE CULTURE</p>

        <h1>The History of Coffee: From Ethiopia to the World</h1>

        <p className="article-lead">
          Coffee has travelled across continents, cultures and
          generations. Today, it is one of the world's most
          recognised beverages, but its history began centuries ago.
        </p>

        <div className="article-image history-image"
          role="img" aria-label="Traditional coffee preparation"
        />

        <section>
          <h2>Where did coffee originate?</h2>
          <p>
            The coffee plant Coffea arabica is native to the
            highlands of Ethiopia. Ethiopia is widely recognised
            as an important centre in the early history of coffee.
          </p>
          <p>
            Stories about a goat herder named Kaldi discovering
            coffee are popular in coffee culture, but they are
            legends rather than verified historical accounts.
          </p>
        </section>

        <section>
          <h2>Coffee spreads to the Arabian Peninsula</h2>
          <p>
            Coffee cultivation and consumption became established
            in Yemen, where coffee developed an important place
            in social and religious life.
          </p>
          <p>
            Coffee drinking subsequently spread throughout the
            wider Middle East.
          </p>
        </section>

        <section>
          <h2>Coffee houses in Europe</h2>
          <p>
            Coffee houses became popular in several European
            cities during the seventeenth century. They became
            places for conversation, business, news and discussion.
          </p>
        </section>

        <section>
          <h2>Coffee becomes a global industry</h2>
          <p>
            European colonial trade and the expansion of coffee
            cultivation helped establish coffee plantations
            across tropical regions, including parts of Asia,
            Africa and the Americas.
          </p>
          <p>
            Today, coffee is grown in many countries and supports
            millions of people involved in farming, processing,
            transportation, roasting and retail.
          </p>
        </section>

        <section>
          <h2>Coffee today</h2>
          <p>
            Modern coffee culture includes traditional brewing,
            specialty coffee, espresso-based drinks and innovative
            preparation techniques.
          </p>
          <p>
            Despite all these changes, coffee remains an important
            part of everyday life and social culture around the world.
          </p>
        </section>

        <section className="related">
          <h2>Explore more coffee guides</h2>
          <ul>
            <li><Link href="/coffee-beans">Types of Coffee Beans</Link></li>
            <li><Link href="/coffee-brewing">Coffee Brewing Methods</Link></li>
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
