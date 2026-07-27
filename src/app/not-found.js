import Link from "next/link";
import { tools } from "@/lib/tools";

export const metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="page">
      <div className="page-shell tool-page">
        <p className="tool-number">404</p>
        <h1 className="tool-title">Page not found</h1>
        <p className="tool-lead">
          That link does not match a tool. Try one of these instead.
        </p>
        <ul className="related-tools">
          {tools.slice(0, 6).map((tool) => (
            <li key={tool.slug}>
              <Link href={`/tools/${tool.slug}`}>
                <span className="related-name">{tool.name}</span>
                <span className="related-desc">{tool.description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="back-link">
          ← Back to all tools
        </Link>
      </div>
    </main>
  );
}
