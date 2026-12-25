import CategoryGrid from "../components/home/CategoryGrid";
import FAQs from "../components/home/FAQs";
import HeroBanner from "../components/home/HeroBanner";
import UniformBanner from "../components/home/UniformBanner";
import WhyToBuyUs from "../components/home/WhyToBuyUs";
import ProductGrid from "../components/product/ProductGrid";

export default function HomePage() {
  return (
    <div>
      <HeroBanner />

      <CategoryGrid />
      {/* <ProductGrid /> */}
      <UniformBanner />
      <WhyToBuyUs />
      <FAQs />
    </div>
  );
}
