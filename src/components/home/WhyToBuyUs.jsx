import { WHYTOBUYUS } from "../../../public/data/whyToBuyUs";

export default function WhyToBuyUs() {
  return (
    <section className="py-14 sm:py-16 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-heading font-bold text-primary">
          Why Shop With Us?
        </h2>
        <p className="text-on-surface-variant mt-2">
          A better shopping experience for the whole family.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {WHYTOBUYUS.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="text-center p-6 rounded-xl bg-surface-container-low hover:bg-secondary-container transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-center mb-4">
                <div className="p-4 rounded-full bg-primary text-on-primary">
                  <Icon size={28} />
                </div>
              </div>

              <h3 className="text-lg font-semibold text-on-surface mb-2">
                {item.label}
              </h3>

              <p className="text-sm text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
