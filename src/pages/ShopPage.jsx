import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductGrid from "../components/product/ProductGrid";

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const { setActiveCategory } = useStore();

  useEffect(() => {
    const categoryFromUrl = searchParams.get("category");
    if (categoryFromUrl) {
      setActiveCategory(categoryFromUrl);
    }
  }, [searchParams, setActiveCategory]);

  return (
    <div className="bg-page min-h-[70vh]">
      <div className="bg-brand py-10 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">
          Shop All Collections
        </h1>
        <p className="text-sm text-[#fdf8f2]/85 max-w-xl mx-auto">
          Browse sarees, matching suits, kids wear, girls dresses, school
          uniforms (ready-made &amp; cloth), and kids undergarments.
        </p>
      </div>
      <ProductGrid />
    </div>
  );
}
