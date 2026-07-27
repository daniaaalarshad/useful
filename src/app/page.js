import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { tools } from "@/lib/tools";
import { getSiteUrl, siteDescription, siteName } from "@/lib/site";

export const metadata = {
  title: "Free Online Utilities",
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteName} — Free Online Utilities`,
    description: siteDescription,
    url: "/",
  },
};

export default function Home() {
  const siteUrl = getSiteUrl();

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    description: siteDescription,
  };

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteName} collection`,
    itemListElement: tools.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${siteUrl}/tools/${tool.slug}`,
      description: tool.description,
    })),
  };

  return (
    <main className="page">
      <JsonLd data={websiteLd} />
      <JsonLd data={itemListLd} />
      <div className="atmosphere" aria-hidden="true" />
      <div className="page-shell home">
        <header className="hero">
          <p className="brand">Useful tools</p>
          <h1 className="hero-line">Small utilities, ready when you need them.</h1>
          <p className="hero-copy">
            Free online converters and helpers for files, images, QR codes, units,
            currency, and quick network checks — no install required.
          </p>
        </header>

        <section className="tool-list" aria-label="Available tools">
          <ol>
            {tools.map((tool) => (
              <li key={tool.slug}>
                <Link href={`/tools/${tool.slug}`} className="tool-row">
                  <span className="tool-index">
                    {String(tool.number).padStart(2, "0")}
                  </span>
                  <span className="tool-meta">
                    <span className="tool-name">{tool.name}</span>
                    <span className="tool-desc">{tool.description}</span>
                  </span>
                  <span className="tool-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
