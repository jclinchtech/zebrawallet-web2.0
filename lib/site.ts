import type { Metadata } from "next";
// Build-time and runtime metadata follow the explicitly configured public origin.
export const siteUrl = new URL(process.env.SITE_ORIGIN || "https://zebrawallet.org").origin;

type PageMetadataOptions = {
  // Keep the caller's exact title when it already leads with the brand name.
  exactTitle?: boolean;
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  options?: PageMetadataOptions
): Metadata {
  const fullTitle = options?.exactTitle ? title : `${title} | ZebraWallet`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      title: fullTitle,
      description,
      url: `${siteUrl}${path}`,
      type: "website",
      siteName: "ZebraWallet",
      images: [
        {
          url: "/social/zebrawallet-og.jpg",
          width: 1200,
          height: 630,
          alt: "ZebraWallet: Your money. Within reach.",
        },
      ],
    },
  };
}
