import AliceCarouselLib from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { CATEGORIES } from "../../../public/data/categories";
import CategoryImage from "./CategoryImage";

const AliceCarousel = AliceCarouselLib.default || AliceCarouselLib;

export default function CategoryGrid() {
  const responsive = {
    0: { items: 2 },
    480: { items: 2 },
    640: { items: 3 },
    768: { items: 4 },
    1024: { items: 5 },
  };

  const items = CATEGORIES.map((category) => (
    <div key={category.id} className="px-2 h-full flex">
      <div className="group flex flex-col w-full h-full overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-sm hover:shadow-lg transition-all duration-300">
        <CategoryImage category={category} />

        {/* Equal-height details box */}
        <div className="p-3 flex-1 flex flex-col items-center justify-center text-center min-h-[76px] sm:min-h-[84px]">
          <p className="font-label uppercase text-xs sm:text-sm text-on-surface-variant">
            {category?.id}
          </p>
          <h3 className="font-heading text-sm sm:text-base font-semibold text-on-surface group-hover:text-secondary transition-colors duration-300 line-clamp-2">
            {category.label}
          </h3>
        </div>
      </div>
    </div>
  ));

  return (
    <div className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-xl font-heading text-secondary uppercase">
          Our Category
        </span>
        <h2 className="text-2xl md:text-4xl  capitalize">Shop by Category</h2>
        <div className="w-20 h-1 bg-secondary mx-auto mt-3 rounded-full"></div>
      </div>

      <div className="py-10">
        <AliceCarousel
          items={items}
          responsive={responsive}
          animationDuration={5000}
          disableButtonsControls={true}
          disableDotsControls={true}
          mouseTracking
          autoPlay={true}
          infinite={true}
          animationType={"fadeout"}
        />
      </div>
    </div>
  );
}
