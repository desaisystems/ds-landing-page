import type { Metadata } from "next";

const siteUrl = "https://desaisystems.com";

type SocialMetadataOptions = {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
};

export function createSocialMetadata({
  title,
  description,
  url,
  type = "website",
  publishedTime,
  authors,
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> {
  const image = new URL("/social-image", siteUrl);
  image.searchParams.set("title", title);
  image.searchParams.set("description", description);
  const imageUrl = image.toString();

  return {
    openGraph: {
      type,
      locale: "en_US",
      url,
      siteName: "Desai Systems",
      title,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
      images: [
        {
          url: imageUrl,
          alt: `${title} | Desai Systems`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@desaisystems",
      images: [imageUrl],
    },
  };
}
