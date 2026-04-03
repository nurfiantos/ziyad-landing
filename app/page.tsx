import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import PromoSection from "@/components/sections/PromoSection";
import ProductSection from "@/components/sections/ProductSection";
import BestSellerSection from "@/components/sections/BestSellerSection";
import AboutSection from "@/components/sections/AboutSection";
import { getProducts } from "@/lib/api";

export default async function HomePage() {
  let products = [];

  try {
    products = await getProducts();
  } catch (e) {
    console.log("error:", e);
  }

  return (
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <PromoSection />

      <section id="produk">
        <ProductSection products={products || []} />
      </section>

      <BestSellerSection products={products || []} />

      <section id="tentang">
        <AboutSection />
      </section>
    </>
  );
}
