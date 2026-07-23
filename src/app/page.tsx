import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import Process from "@/components/sections/DevelopementProcess"
import type { Metadata } from "next";
import Industries from "@/components/sections/Industries";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Technologies from "@/components/sections/Technologies";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Desai Systems | Software Development Company",

  description:
    "Desai Systems provides custom software development, web development, mobile app development, AI solutions, cloud services, UI/UX design, CRM, ERP, CMS, SaaS, and enterprise application development.",

  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main>
      <Hero/>
      <Services/>
      <WhyChooseUs/>
      <Process/>
      <Industries/>
      <FeaturedProjects/>
      <Technologies/>
      <FAQ/>
      <CTA/>
      <Footer/>
    </main>
  );
}