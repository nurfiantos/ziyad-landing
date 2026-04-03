"use client";

import Image from "next/image";
import { useCart } from "@/src/context/CartContext";

export default function ProductCard({ product, index }: any) {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <div className="border rounded-lg p-2 bg-white h-full flex flex-col">
      <div className="relative aspect-[3/4] rounded overflow-hidden">
        <Image
          src={product.image || "/images/book.png"}
          alt={product.name}
          fill
          priority={index < 2} // 🔥 LCP FIX
          sizes="(max-width:768px) 50vw, 20vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col flex-1 justify-between mt-2">
        <h3 className="text-xs line-clamp-2 min-h-[32px]">{product.name}</h3>

        <p className="text-green-600 font-bold text-sm">
          Rp {product.price.toLocaleString("id-ID")}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-2 bg-orange-500 text-white text-xs py-1 rounded"
        >
          + Keranjang
        </button>
      </div>
    </div>
  );
}
