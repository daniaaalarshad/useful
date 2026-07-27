import Link from "next/link";
import { getRelatedTools } from "@/lib/tools";

export function ToolSeoContent({ tool }) {
  const related = getRelatedTools(tool);

  return (
    <div className="tool-seo">
      <section className="tool-seo-block" aria-labelledby="howto-heading">
        <h2 id="howto-heading">{tool.howToTitle}</h2>
        <ol className="tool-howto">
          {tool.howToSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="tool-seo-block" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Frequently asked questions</h2>
        <div className="tool-faq-list">
          {tool.faqs.map((faq) => (
            <div key={faq.question} className="tool-faq-item">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 ? (
        <section className="tool-seo-block" aria-labelledby="related-heading">
          <h2 id="related-heading">Related tools</h2>
          <ul className="related-tools">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/tools/${item.slug}`}>
                  <span className="related-name">{item.name}</span>
                  <span className="related-desc">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
