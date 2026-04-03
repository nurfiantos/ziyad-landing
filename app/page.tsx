import { getProducts } from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import ProductSection from "@/components/sections/ProductSection";
import BestSellerSection from "@/components/sections/BestSellerSection";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  sold?: number;
};

export default async function HomePage() {
  // ✅ FIX TYPE
  let products: Product[] = [];

  try {
    products = await getProducts();
  } catch (error) {
    console.error("ERROR FETCH:", error);
  }

  return (
    <main>
      <Navbar />

      <ProductSection products={products} />

      <BestSellerSection products={products} />
    </main>
  );
}
