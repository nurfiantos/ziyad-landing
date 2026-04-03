import ProductCard from "./ProductCard";

export default function ProductGrid({ products }: any) {
  const safe = Array.isArray(products) ? products : [];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {safe.map((item: any, index: number) => (
        <ProductCard key={item.id} product={item} index={index} />
      ))}
    </div>
  );
}
