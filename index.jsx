import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import MotivoStandard from "@/components/home/MotivoStandard";
import BeforeAfter from "@/components/home/BeforeAfter";
import Packages from "@/components/home/Packages";
import PriceCalculator from "@/components/home/PriceCalculator";
import Reviews from "@/components/home/Reviews";
import Faq from "@/components/home/Faq";
import CtaBand from "@/components/CtaBand";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Motivo Auto Detailing — Mobile Car Detailing in Ottawa" },
      {
        name: "description",
        content:
          "Complete interior and exterior detailing, headlight restoration and mobile tire swaps. Mobile detailing across Ottawa, Kanata, Barrhaven, Nepean and Gatineau.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <MotivoStandard />
      <BeforeAfter />
      <Packages />
      <PriceCalculator />
      <Reviews />
      <Faq />
      <CtaBand />
    </>
  );
}