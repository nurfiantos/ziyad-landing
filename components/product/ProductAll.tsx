"use client";

import { useState } from "react";
import ProductGrid from "./ProductGrid";

export default function ProductAll({ products }: any) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = ["islami", "anak", "sejarah"];

  const filtered = products.filter((item: any) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());

    const matchCategory = category === "all" || item.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="space-y-6">
      {/* 🔥 FILTER */}
      <div className="sticky top-[70px] z-40 bg-white pb-4 space-y-3">
        <input
          type="text"
          placeholder="Cari buku..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
        />

        <div className="flex gap-2 flex-wrap">
          {["all", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1 rounded-full text-sm ${
                category === cat ? "bg-primary text-white" : "bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 🔥 TITLE */}
      <h1 className="text-2xl font-bold">Semua Produk</h1>

      {/* 🔥 PER CATEGORY */}
      {categories.map((cat) => {
        const list = filtered.filter((item: any) => item.category === cat);

        if (list.length === 0) return null;

        return (
          <div key={cat}>
            <h2 className="text-lg font-semibold mb-3 capitalize">{cat}</h2>

            <ProductGrid products={list} />
          </div>
        );
      })}
    </div>
  );
}
