import { useState } from "react";

export default function CategoryImage({ category }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className="relative aspect-square shrink-0 w-full overflow-hidden rounded-t-xl
      bg-linear-to-br from-primary  to-[#056f1c] p-2"
    >
      {!imageError ? (
        <img
          src={category.image}
          alt={category.label}
          loading="lazy"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover rounded-lg group-hover:scale-110 transition-transform duration-500"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <span className="text-center text-base sm:text-lg font-semibold text-white font-label drop-shadow-md line-clamp-3">
            {category.label}
          </span>
        </div>
      )}
    </div>
  );
}
