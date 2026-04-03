"use client";

import { useEffect, useState } from "react";
import ProductGrid from "@/components/product/ProductGrid";
import Link from "next/link";

const categories = ["semua", "islami", "anak", "sejarah"];

export default function ProductSection({ products }: any) {
  const safeProducts = Array.isArray(products) ? products : [];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("semua");
  const [page, setPage] = useState(1);

  const limit = 5;

  // =============================
  // FILTER
  // =============================
  const filtered = safeProducts.filter((item: any) => {
    const matchSearch =
      item?.name?.toLowerCase().includes(search.toLowerCase()) ?? false;

    const matchCategory = category === "semua" || item?.category === category;

    return matchSearch && matchCategory;
  });

  // =============================
  // PAGINATION
  // =============================
  const totalPage = Math.ceil(filtered.length / limit);

  const paginated = filtered.slice((page - 1) * limit, page * limit);

  // =============================
  // RANGE PAGE (MARKETPLACE STYLE)
  // =============================
  const getPages = () => {
    const pages: number[] = [];

    let start = Math.max(1, page - 2);
    let end = start + 4;

    if (end > totalPage) {
      end = totalPage;
      start = Math.max(1, end - 4);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pages = getPages();

  // =============================
  // HANDLE PAGE
  // =============================
  const changePage = (p: number) => {
    setPage(p);

    document.getElementById("produk")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // reset page saat filter berubah
  useEffect(() => {
    setPage(1);
  }, [search, category]);

  return (
    <section id="produk" className="px-6 md:px-12 py-10">
      {/* =============================
          STICKY SEARCH + CATEGORY
      ============================= */}
      <div className="sticky top-[70px] bg-white z-40 pb-4">
        {/* SEARCH */}
        <input
          type="text"
          placeholder="Cari buku..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border px-4 py-2 rounded mb-3"
        />

        {/* CATEGORY */}
        <div className="flex items-center gap-3 flex-wrap">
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

      {/* =============================
          HEADER
      ============================= */}
      <div className="flex justify-between items-center mt-6 mb-4">
        <h2 className="text-xl font-bold">Produk</h2>

        <Link href="/produk" className="text-green-600 font-medium">
          Lihat Semua
        </Link>
      </div>

      {/* =============================
          GRID
      ============================= */}
      <ProductGrid products={paginated} />

      {/* =============================
          PAGINATION
      ============================= */}
      <div className="flex justify-center mt-8 gap-2 flex-wrap">
        {/* PREV */}
        <button
          onClick={() => changePage(page - 1)}
          disabled={page === 1}
          className="px-3 py-1 border rounded"
        >
          Prev
        </button>

        {/* NUMBER */}
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => changePage(p)}
            className={`px-3 py-1 border rounded ${
              page === p ? "bg-green-600 text-white" : ""
            }`}
          >
            {p}
          </button>
        ))}

        {/* NEXT */}
        <button
          onClick={() => changePage(page + 1)}
          disabled={page === totalPage}
          className="px-3 py-1 border rounded"
        >
          Next
        </button>
      </div>
    </section>
  );
}
