import Link from "next/link";
import { notFound } from "next/navigation";
import { CurrencyConverter } from "@/components/CurrencyConverter";
import { DocxToPdfConverter } from "@/components/DocxToPdfConverter";
import { ImageToPdfConverter } from "@/components/ImageToPdfConverter";
import { ImageToWebpConverter } from "@/components/ImageToWebpConverter";
import { IpChecker } from "@/components/IpChecker";
import { JsonLd } from "@/components/JsonLd";
import { PdfToImageConverter } from "@/components/PdfToImageConverter";
import { QrCodeMaker } from "@/components/QrCodeMaker";
import { ToolSeoContent } from "@/components/ToolSeoContent";
import { UnitConverter } from "@/components/UnitConverter";
import { VideoToAudioConverter } from "@/components/VideoToAudioConverter";
import { getSiteUrl, siteName } from "@/lib/site";
import { getToolBySlug, tools } from "@/lib/tools";

const unitKinds = {
  "length-converter": "length",
  "weight-converter": "weight",
  "temperature-converter": "temperature",
};

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: "Tool not found",
      robots: { index: false, follow: true },
    };
  }

  const url = `/tools/${tool.slug}`;

  return {
    title: tool.seoTitle,
    description: tool.seoDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: tool.seoTitle,
      description: tool.seoDescription,
      url,
      type: "website",
      siteName,
    },
    twitter: {
      card: "summary_large_image",
      title: tool.seoTitle,
      description: tool.seoDescription,
    },
  };
}

export default async function ToolPage({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const unitKind = unitKinds[slug];
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/tools/${tool.slug}`;

  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: pageUrl,
    description: tool.seoDescription,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    isPartOf: {
      "@type": "WebSite",
      name: siteName,
      url: siteUrl,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tool.name,
        item: pageUrl,
      },
    ],
  };

  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: tool.howToTitle,
    description: tool.seoDescription,
    step: tool.howToSteps.map((text, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `Step ${index + 1}`,
      text,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="page">
      <JsonLd data={appLd} />
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={howToLd} />
      <JsonLd data={faqLd} />
      <div className="page-shell tool-page">
        <Link href="/" className="back-link">
          ← All tools
        </Link>

        <p className="tool-number">Tool {String(tool.number).padStart(2, "0")}</p>
        <h1 className="tool-title">{tool.name}</h1>
        <p className="tool-lead">{tool.description}</p>

        {slug === "docx-to-pdf" ? <DocxToPdfConverter /> : null}
        {slug === "image-to-pdf" ? <ImageToPdfConverter /> : null}
        {slug === "check-ip" ? <IpChecker /> : null}
        {slug === "video-to-audio" ? <VideoToAudioConverter /> : null}
        {slug === "qr-code-maker" ? <QrCodeMaker /> : null}
        {slug === "pdf-to-image" ? <PdfToImageConverter /> : null}
        {slug === "image-to-webp" ? <ImageToWebpConverter /> : null}
        {unitKind ? <UnitConverter key={unitKind} kind={unitKind} /> : null}
        {slug === "currency-converter" ? <CurrencyConverter /> : null}

        <ToolSeoContent tool={tool} />
      </div>
    </main>
  );
}
