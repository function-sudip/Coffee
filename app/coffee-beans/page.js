
import Link from "next/link";
import { ArticleSchema } from "../components/StructuredData";

export const metadata = {
    title: "Types of Coffee Beans: Arabica, Robusta and More",
    description:
        "Discover the four main types of coffee beans: Arabica, Robusta, Liberica and Excelsa. Learn about their origins, characteristics and flavours.",
    alternates: {
        canonical: "/coffee-beans",
    },
    openGraph: {
        title: "Types of Coffee Beans: Complete Guide",
        description:
            "Learn about Arabica, Robusta, Liberica and Excelsa coffee beans.",
        type: "article",
    },
};

const beans = [
    {
        name: "Arabica",
        subtitle: "The world's most popular coffee bean",
        description:
            "Arabica coffee (Coffea arabica) is widely cultivated and valued for its complex flavour and aroma. It often has a smoother taste with fruity, floral or sweet notes.",
        origin:
            "Arabica originated in the highlands of Ethiopia and is now cultivated in many coffee-growing regions.",
    },
    {
        name: "Robusta",
        subtitle: "Strong, bold and full-bodied",
        description:
            "Robusta coffee (Coffea canephora) is known for its stronger, more bitter flavour and generally higher caffeine content than Arabica. It is commonly used in espresso blends and instant coffee.",
        origin:
            "Robusta is native to tropical regions of central and western sub-Saharan Africa.",
    },
    {
        name: "Liberica",
        subtitle: "A distinctive and unusual coffee variety",
        description:
            "Liberica coffee (Coffea liberica) has a distinctive aroma and flavour that can include woody, smoky and fruity characteristics. Its beans are generally larger and more irregularly shaped.",
        origin:
            "Liberica originated in western and central Africa and is also cultivated in Southeast Asia.",
    },
    {
        name: "Excelsa",
        subtitle: "A distinctive flavour profile",
        description:
            "Excelsa is a coffee type historically classified separately. It is now generally classified botanically as Coffea liberica var. dewevrei. It is known for its unusual tart, fruity flavour profile.",
        origin:
            "Excelsa is associated particularly with Southeast Asian coffee-growing regions.",
    },
];

export default function CoffeeBeans() {
    return (
        <main className="article-page">
            <ArticleSchema
                title="Types of Coffee Beans: A Complete Beginner's Guide"
                description="Discover Arabica, Robusta, Liberica and Excelsa coffee beans."
                path="/coffee-beans"
            />
            <header className="navbar">
                <Link className="logo" href="/">
                    COFFEE<span>.</span>
                </Link>

                <nav>
                    <Link href="/">Home</Link>
                    <Link href="/coffee-beans">Coffee Beans</Link>
                    <Link href="/coffee-brewing">Brewing</Link>
                    <Link href="/espresso">Espresso</Link>
                    <Link href="/coffee-history">History</Link>
                </nav>
            </header>

            <article className="article-content">
                <div className="breadcrumb">
                    <Link href="/">Home</Link> / Coffee Beans
                </div>

                <p className="eyebrow">COFFEE KNOWLEDGE / BEAN GUIDE</p>

                <h1>Types of Coffee Beans: A Complete Beginner's Guide</h1>

                <p className="article-lead">
                    Coffee comes in different varieties, each with its own
                    flavour, aroma, characteristics and growing conditions.
                    Understanding these differences can help you discover the
                    coffee that suits your taste.
                </p>

                <div className="article-image" role="img"
                    aria-label="Roasted coffee beans"
                />

                <p className="image-caption">
                    Coffee beans have different characteristics depending on
                    their botanical variety and growing conditions.
                </p>

                <section>
                    <h2>What are the main types of coffee beans?</h2>
                    <p>
                        Four commonly discussed coffee types are Arabica,
                        Robusta, Liberica and Excelsa. They differ in botanical
                        classification, flavour characteristics and cultivation.
                    </p>

                    <div className="contents">
                        <strong>In this article</strong>
                        <ol>
                            {beans.map((bean, index) => (
                                <li key={bean.name}>
                                    <a href={`#bean-${index + 1}`}>{bean.name}</a>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {beans.map((bean, index) => (
                    <section id={`bean-${index + 1}`} key={bean.name}>
                        <h2>{index + 1}. {bean.name} Coffee</h2>
                        <h3>{bean.subtitle}</h3>
                        <p>{bean.description}</p>
                        <p>{bean.origin}</p>
                    </section>
                ))}

                <section>
                    <h2>Which coffee bean should you choose?</h2>
                    <p>
                        Your choice depends on your taste preferences and
                        preferred brewing method. Arabica is a popular starting
                        point for those who enjoy complex and aromatic coffee.
                        Robusta is worth exploring if you prefer a stronger,
                        more intense flavour.
                    </p>
                    <p>
                        There is no universally best coffee bean. Experimenting
                        with different varieties is a good way to discover
                        your preferences.
                    </p>
                </section>

                <section className="related">
                    <h2>Continue exploring coffee</h2>
                    <ul>
                        <li><Link href="/coffee-brewing">Coffee Brewing Methods</Link></li>
                        <li><Link href="/espresso">What Is Espresso Coffee?</Link></li>
                        <li><Link href="/coffee-history">History of Coffee</Link></li>
                    </ul>
                </section>
            </article>

            <footer>
                <Link className="logo" href="/">COFFEE<span>.</span></Link>
                <p>Explore. Learn. Enjoy every cup.</p>
                <small>© 2026 Coffee Knowledge</small>
            </footer>
        </main>
    );
}
