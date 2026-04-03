import Navbar from "@/components/layout/Navbar";
import ProdukClient from "./ProdukClient";
import { getProducts } from "@/lib/api";

export default async function ProdukPage() {
  const products = await getProducts();

  return (
    <main>
      <Navbar simple />

      <ProdukClient products={products} />
    </main>
  );
}
