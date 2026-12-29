import FAQ_DATA from "../../../public/data/faqData";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, PhoneCall, PhoneCallIcon } from "lucide-react";
import { FcIphone } from "react-icons/fc";
import { FiPhoneCall } from "react-icons/fi";
import { IoCall, IoCallOutline } from "react-icons/io5";

export default function FAQs() {
  return (
    <section
      id="faqs"
      className="bg-on-surface/5 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 "
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="font-label font-semibold text-secondary uppercase tracking-wider">
            Help & Guidance
          </span>
          <p className=" font-heading text-3xl font-semibold text-balance tracking-wide">
            Frequently Asked Questions
          </p>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-light-on-surface-variant text-pretty"
          >
            Everything you need to know about sizing across kids and school
            uniforms, saree authenticity, winter fabric care, and exchanges.
          </p>
          <div className="rounded-md w-fit bg-on-primary border border-secondary p-4 flex justify-center  flex-col gap-1">
            <div className="flex items-center gap-2">
              <IoCallOutline
                className=" bg-primary p-1 rounded text-on-primary"
                size={20}
              />
              <span className="font-heading ">Need styling or size help?</span>
            </div>
            <p className="font-label text-body-sm text-on-surface">
              Call our store desk daily from <strong>9:00 AM</strong> to{" "}
              <strong>7:00 PM </strong>
              IST at 91+ <strong>8174811963</strong>
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Accordion.Root type="multiple" className="flex flex-col gap-3">
            {FAQ_DATA.map((faq) => (
              <Accordion.Item
                key={faq?.id}
                value={faq?.id}
                className="overflow-hidden rounded-md border border-secondary bg-on-primary"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-medium hover:text-on-primary hover:bg-primary">
                    {faq.question}

                    <ChevronDown
                      size={20}
                      className="shrink-0  hover:text-on-primary transition-transform duration-300 group-data-[state=open]:rotate-180"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>

                <Accordion.Content className="overflow-hidden text-sm leading-7 text-gray-600 data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                  <div className="font-label px-5 py-4 bg-secondary text-on-secondary">
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
          {/* <div
            data-component-id="accordion-group"
            data-component-type="accordion"
            data-component-variant="group"
            className="flex flex-col gap-gutter-sm"
          >
            <details
              open
              className="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                <span
                  data-design-text-token="title-md"
                  className="font-title text-title-md text-light-on-surface"
                >
                  Do you stock school dresses for all age groups and bulk
                  orders?
                </span>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant group-open:rotate-180 transition-transform duration-surface-enter"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-light-surface-container">
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  Yes, we carry school shirts, pleated skirts, trousers,
                  sweaters, and blazers from sizes 20 to 42. Institutional bulk
                  orders receive dedicated fitting support.
                </p>
              </div>
            </details>

            <details className="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
              <summary className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                <span
                  data-design-text-token="title-md"
                  className="font-title text-title-md text-light-on-surface"
                >
                  Are your Banarasi and Kanjivaram sarees Silk Mark certified?
                </span>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant group-open:rotate-180 transition-transform duration-surface-enter"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-light-surface-container">
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  All pure silk sarees at Rika Vastralaya come with our
                  authenticity guarantee and care card, sourced directly from
                  master weaving clusters.
                </p>
              </div>
            </details>

            <details className="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
              <summary className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                <span
                  data-design-text-token="title-md"
                  className="font-title text-title-md text-light-on-surface"
                >
                  What is your return and size exchange policy?
                </span>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant group-open:rotate-180 transition-transform duration-surface-enter"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-light-surface-container">
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  Unworn garments with original tags can be exchanged for
                  another size or returned within 14 days of delivery at zero
                  extra pickup fee.
                </p>
              </div>
            </details>

            <details className="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
              <summary className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                <span
                  data-design-text-token="title-md"
                  className="font-title text-title-md text-light-on-surface"
                >
                  How long does delivery take across India?
                </span>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant group-open:rotate-180 transition-transform duration-surface-enter"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-light-surface-container">
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  Orders dispatch within 24 hours and arrive in 3–5 business
                  days for metro cities and 5–7 days for other pin codes.
                </p>
              </div>
            </details>
          </div> */}
        </div>
      </div>
    </section>
  );
}
