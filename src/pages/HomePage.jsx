import CategoryGrid from "../components/home/CategoryGrid";
import FAQs from "../components/home/FAQs";
import FeateuredProducts from "../components/home/FeaturedProducts";
import HeroBanner from "../components/home/HeroBanner";
import UniformBanner from "../components/home/UniformBanner";
import WhyToBuyUs from "../components/home/WhyToBuyUs";

export default function HomePage() {
  return (
    <div>
      <HeroBanner />

      <CategoryGrid />
      <FeateuredProducts />
      <UniformBanner />
      <WhyToBuyUs />
      <FAQs />
    </div>
  );
}
