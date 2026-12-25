import {
  ArrowBigRight,
  ArrowBigRightDashIcon,
  ArrowRight,
  AwardIcon,
} from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="relative bg-linear-to-br from-primary via-maroon to-[#056f1c] text-on-primary overflow-hidden">
      <div
        className="absolute inset-0 opacity-25 bg-[radial-gradient(#E6C677_1px,transparent_1px)] bg-size-[24px_24px]
        "
        // style="background-image: radial-gradient(#E6C677 1px, transparent 1px); background-size: 24px 24px;"
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-secondary/50 border border-secondary-container text-on-primary font-label px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm">
              <AwardIcon /> Trusted Family Clothing Shop
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
              Tradition Meets Comfort for the{" "}
              <span className="text-secondary-container italic">
                Entire Family
              </span>
            </h1>
            <p className="text-cream/85 font-heading tracking-wider  text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              From exquisite silk sarees and matching salwar suits to adorable
              kids wear, girls party dresses, soft cotton undergarments, and
              both <strong>ready-made & unstitched school uniforms</strong>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#catalog"
                className="w-full font-heading tracking-wider sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary-container text-on-secondary hover:bg-secondary  font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95"
              >
                Shop Collection <ArrowRight />
              </a>
              {/* <a
                href="#school-uniforms"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-cream/30 text-white font-semibold px-7 py-3.5 rounded-full transition-all"
              >
                <i className="fa-solid fa-ruler-combined"></i> School Uniforms &
                Fabrics
              </a> */}
            </div>

            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/15 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-secondary-container">
                  100%
                </p>
                <p className="text-xs font-label mt-0.5">Quality Fabrics</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-secondary-container">
                  50+
                </p>
                <p className="text-xs font-label mt-0.5">School Patterns</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-secondary-container">
                  ₹199+
                </p>
                <p className="text-xs font-label mt-0.5">Everyday Prices</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-secondary-container aspect-4/5 bg-primary">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
                  alt="Silk Saree Collection"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 text-center">
                <p className="text-gold-light font-serif font-bold text-lg">
                  Ready-made & Unstitched
                </p>
                <p className="text-xs text-cream/80">Suits & School Uniforms</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-secondary-container text-on-surface rounded-2xl p-4 text-center shadow-lg">
                <p className="font-bold text-sm uppercase tracking-wider font-label">
                  Kids Special
                </p>
                <p className="font-serif font-bold text-lg">
                  Dresses & Soft Innerwear
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/30 aspect-[4/5] bg-maroon-dark">
                <img
                  src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80"
                  alt="Festive Ethnic Wear"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  onerror="this.src='https://placehold.co/400x500/581212/E6C677?text=Suits+%26+Kids'"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
