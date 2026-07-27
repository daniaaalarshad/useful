import Link from "next/link";
import { tools } from "@/lib/tools";
import { siteName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="site-footer-brand">{siteName}</p>
        <p className="site-footer-copy">
          Free browser utilities for conversion, QR codes, and quick checks.
        </p>
        <nav className="site-footer-nav" aria-label="All tools">
          <ul>
            {tools.map((tool) => (
              <li key={tool.slug}>
                <Link href={`/tools/${tool.slug}`}>{tool.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
