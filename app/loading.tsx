import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {[...Array(10)].map((_, i) => (
        <Skeleton key={i} />
      ))}
    </div>
  );
}
