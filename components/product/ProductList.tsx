"use client";

import { useState } from "react";
import ProductGrid from "./ProductGrid";

export default function ProductList({ products }: any) {
  const safeProducts = Array.isArray(products) ? products : [];

  const [search, setSearch] = useState("");

  const filtered = safeProducts.filter((item: any) =>
    item?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <input
        placeholder="Cari buku..."
        className="w-full border px-4 py-2 rounded"
        onChange={(e) => setSearch(e.target.value)}
      />

      <ProductGrid products={filtered} loading={false} />
    </div>
  );
}
