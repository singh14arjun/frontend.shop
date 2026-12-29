import { ForwardIcon, LocationEdit, Timeline, Verified } from "lucide-react";
import { STORE_CONFIG } from "../config/storeConfig";
import { IoMdArrowForward, IoMdTime } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";
import { CATEGORIES } from "../../public/data/categories";
import { useNavigate } from "react-router-dom";
const banner1 = "/images/Banner.png";
export default function AboutUs() {
  const navigate = useNavigate();
  return (
    <div>
      <section className="bg-primary/20 border-b border-light-outline-variant py-14 sm:py-16 ">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 lg:grid-cols-12 flex items-center">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              Est. 2000 · {STORE_CONFIG?.address}
            </span>
            <p className="font-heading text-4xl ">
              Three Decades of Dressing Indian Families
            </p>
            <p className="font-body text-lg text-on-surface-variant text-pretty max-w-prose">
              Rika Vastralaya began as a neighborhood textile counter in{" "}
              <span>{STORE_CONFIG?.address}</span> with one simple promise:
              every member of the family—grandparents, parents, and school-going
              children—deserves honest fabrics at fair prices.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant shadow-sm aspect-video">
              <img
                src={banner1}
                alt="Inside Rika Vastralaya showroom"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary-container/10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-md bg-on-secondary border border-primary p-4 flex flex-col gap-1">
            <span className="font-headline text-primary ">
              {new Date().getFullYear() - STORE_CONFIG?.establishYear} +
            </span>
            <span
              data-design-text-token="title-md"
              className="font-title text-title-md text-light-on-surface"
            >
              Years of Heritage
            </span>
            <span
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Serving families since{" "}
              <strong>{STORE_CONFIG?.establishYear}</strong>
            </span>
          </div>
          <div
            className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-1"
            onClick={() => navigate("/categories")}
          >
            <span
              data-design-text-token="display-md"
              className="font-headline text-display-md text-light-primary tabular-nums"
            >
              {CATEGORIES.length}
            </span>
            <span
              data-design-text-token="title-md"
              className="font-title text-title-md text-light-on-surface"
            >
              Core Departments
            </span>
            <span
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Sarees to school uniforms
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-1">
            <span
              data-design-text-token="display-md"
              className="font-headline text-display-md text-light-primary tabular-nums"
            >
              45k+
            </span>
            <span
              data-design-text-token="title-md"
              className="font-title text-title-md text-light-on-surface"
            >
              Happy Households
            </span>
            <span
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Across Rajasthan & India
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-1">
            <span
              data-design-text-token="display-md"
              className="font-headline text-display-md text-light-primary tabular-nums"
            >
              100%
            </span>
            <span
              data-design-text-token="title-md"
              className="font-title text-title-md text-light-on-surface"
            >
              Quality Inspected
            </span>
            <span
              data-design-text-token="body-sm"
              className="font-body text-body-sm text-light-on-surface-variant"
            >
              Every weave &amp; stitch checked
            </span>
          </div>
        </div>
      </section>

      <section className="bg-primary/10 py-14 sm:py-16 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-8xl mx-auto">
          <div className="max-w-2xl mb-5">
            <span className="font-label  text-secondary uppercase tracking-wider">
              Our Craft
            </span>
            <p className="font-heading text-3xl tracking-wide mt-1 text-primary">
              Why Families Return Every Season
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="rounded-md  border border-light-outline-variant p-4 shadow-sm flex flex-col gap-2">
              <Verified />
              <h3 className="font-title text-lg font-semibold">
                Direct Weaver Partnerships
              </h3>
              <p className="font-body  text-on-surface">
                Our Banarasi, Kanjivaram, and Chanderi collections are sourced
                directly from master weaving families for genuine silk and zari.
              </p>
            </article>
            <article className="rounded-md  border border-light-outline-variant p-4 shadow-sm flex flex-col gap-2">
              <Verified />
              <h3 className="font-title text-lg font-semibold">
                Built for School & Winter
              </h3>
              <p className="font-body  text-on-surface">
                From reinforced-stitch school dresses to warm merino sweaters
                and stretch denim jeans, everyday wear is tested for durability.
              </p>
            </article>
            <article className="rounded-md  border border-light-outline-variant p-4 shadow-sm flex flex-col gap-2">
              <Verified />
              <h3 className="font-title text-lg font-semibold">
                Neighborhood Care Online
              </h3>
              <p className="font-body  text-on-surface">
                Transparent pricing, easy 14-day size exchanges, and a real
                store team ready to help with sizing or bulk family orders.{" "}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-secondary/20 border border-secondary p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-col gap-3">
            <h2 className="font-heading  text-light-on-surface">
              Visit Our Flagship Showroom
            </h2>
            <div className="flex flex-col  gap-1 text-on-surface">
              <a
                href={STORE_CONFIG?.onMap}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-body text-body-md hover:text-secondary transition-colors cursor-pointer"
              >
                <IoLocationOutline className="shrink-0" />
                <span>{STORE_CONFIG?.address}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 font-body text-body-md">
                <IoMdTime />
                Open Daily: 8 AM – 8 PM
              </span>
            </div>
          </div>
          <a className="bg-primary inline-flex items-center justify-center gap-2 px-4 py-3 rounded  !text-on-primary hover:bg-primary-container transition-colors duration-state-change">
            <span className="font-label ">Shop All Collections</span>
            <IoMdArrowForward />
          </a>
        </div>
      </section>
    </div>
  );
}
