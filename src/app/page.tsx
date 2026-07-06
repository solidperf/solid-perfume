import Hero from "@/components/Hero";
import WhySolid from "@/components/WhySolid";
import Collection from "@/components/Collection";
import SpecialOffer from "@/components/SpecialOffer";
import HowToOrder from "@/components/HowToOrder";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { getPerfumes } from "@/lib/perfumes";

export default function Home() {
  const perfumes = getPerfumes();

  return (
    <main className="pb-24 md:pb-0">
      <Hero />
      <WhySolid />
      <Collection perfumes={perfumes} />
      <SpecialOffer />
      <HowToOrder />
      <Reviews />
      <FAQ />
      <Footer />
    </main>
  );
}
