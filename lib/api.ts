import { mockProducts } from "./mock";

// 🔥 AUTO SWITCH (DEV = mock, PROD = API)
const USE_MOCK = process.env.NODE_ENV === "development";
// const USE_MOCK = false;

// 🔥 helper normalize image
function normalizeImage(image: string | null) {
  if (!image) return "/images/book.png";

  if (image.startsWith("http")) return image;

  return "/images/book.png";
}

export async function getProducts() {
  // ✅ DEV MODE → pakai mock otomatis
  if (USE_MOCK) {
    console.warn("⚠️ DEV MODE: menggunakan mock data");
    return mockProducts;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(process.env.API_URL!, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${process.env.API_TOKEN}`,
      },
      cache: "force-cache",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      console.error("API RESPONSE NOT OK:", res.status);
      throw new Error("API Error");
    }

    const json = await res.json();

    // 🔥 HANDLE STRUCTURE API
    const products = json?.data?.data;

    if (!products || !Array.isArray(products)) {
      console.error("INVALID API STRUCTURE:", json);
      throw new Error("Invalid API structure");
    }

    // 🔥 NORMALIZE DATA
    return products.map((item: any) => ({
      id: item.id,
      name: item.name || item.title || "Produk",
      price: item.price || 0,
      category: "islami",
      image: normalizeImage(item.image),
    }));
  } catch (error: any) {
    if (error.name === "AbortError") {
      console.error("⏱️ API TIMEOUT");
    }

    console.error("API ERROR:", error);
    console.warn("⚠️ fallback ke mock data");

    return mockProducts;
  }
}