"use client";

import { useState } from "react";
import ProductGrid from "@/components/product/ProductGrid";
import Input from "@/components/ui/Input";
import Link from "next/link";

const categories = ["semua", "islami", "anak", "sejarah"];

export default function ProdukClient({ products }: any) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("semua");

  const filtered = (products || []).filter((item: any) => {
    const matchSearch =
      item?.name?.toLowerCase().includes(search.toLowerCase()) ?? false;

    const matchCategory = category === "semua" || item?.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <section className="px-6 md:px-12 py-10 min-h-screen">
      {/* BACK */}
      <Link href="/" className="text-sm text-green-600 mb-4 inline-block">
        ← Kembali ke Beranda
      </Link>

      {/* STICKY FILTER */}
      <div className="sticky top-[70px] z-40 bg-gray-50 pb-4">
        <Input
          placeholder="Cari semua buku..."
          value={search}
          onChange={(e: any) => setSearch(e.target.value)}
        />

        <div className="flex items-center gap-3 flex-wrap mt-4">
          <span className="text-sm font-medium text-gray-600">Kategori:</span>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full text-sm ${
                category === cat ? "bg-green-600 text-white" : "bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <h1 className="text-xl font-bold mt-6 mb-4">Semua Produk</h1>

      <ProductGrid products={filtered} />
    </section>
  );
}
