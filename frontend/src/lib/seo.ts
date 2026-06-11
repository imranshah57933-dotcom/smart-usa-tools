import type { Metadata } from "next";

const SITE_NAME = "Smart USA Tools";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://smartusatools.com";

export interface PageSEO {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
}

export function createMetadata({
  title,
  description,
  path,
  ogType = "website",
}: PageSEO): Metadata {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: ogType,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function getSiteUrl(): string {
  return SITE_URL;
}

export function getSiteName(): string {
  return SITE_NAME;
}
