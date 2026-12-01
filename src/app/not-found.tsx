import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Footer from "@/components/sections/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { createSocialMetadata } from "@/lib/seo";
import { siteCopy } from "@/data/content/shared";


const title = siteCopy["app_not_found"]["value_title_001"];
const description = siteCopy["app_not_found"]["value_description_002"];

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: false,
    follow: false,
  },
  ...createSocialMetadata({
    title,
    description,
    url: "https://desaisystems.com/404",
  }),
};

export default function NotFound() {
  return (
    <>
      <main>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: siteCopy["app_not_found"]["text_004"] },
          ]}
        />
        <div className="flex min-h-[60vh] items-center py-16">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-semibold text-[var(--ds-systems)]">{siteCopy["app_not_found"]["text_003"]}</p>
              <h1 className="mt-4 text-4xl font-extrabold text-[var(--ds-desai)] sm:text-5xl">
                {siteCopy["app_not_found"]["text_004"]}</h1>
              <p className="mt-5 leading-7 text-gray-600">
                {siteCopy["app_not_found"]["text_005"]}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <ButtonLink
                  href="/services"
                  size="sm"
                >
                  {siteCopy["app_not_found"]["text_006"]}</ButtonLink>
                <ButtonLink
                  href="/contact-us"
                  variant="outline"
                  size="sm"
                >
                  {siteCopy["app_not_found"]["text_007"]}</ButtonLink>
              </div>
            </div>
          </Container>
        </div>
      </main>
      <Footer />
    </>
  );
}
