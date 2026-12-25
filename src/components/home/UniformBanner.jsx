import { BsWhatsapp } from "react-icons/bs";
import { FaCheck } from "react-icons/fa";
import { IoSchool } from "react-icons/io5";

export default function UniformBanner() {
  function openBulkInquiryModal() {
    const msg = encodeURIComponent(
      "Hello Rika Vastralya! I would like to inquire about bulk school uniform sets and unstitched uniform fabrics.",
    );
    window.open(`https://wa.me/919876543210?text=${msg}`, "_blank");
  }

  return (
    <div
      id="school-uniforms"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14"
    >
      <div className="bg-linear-to-r from-[#002416] via-[#218f61] to-[#022b1a] rounded-3xl overflow-hidden shadow-xl text-on-primary ">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-7 sm:p-10">
          <div className="md:col-span-8">
            <div
              className="inline-flex items-center font-heading gap-2 bg-secondary-container text-secondary
               border border-secondary px-3 py-1 rounded-full text-xs font-semibold mb-4"
            >
              <IoSchool />
              Dedicated School Section
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
              School Uniforms: Ready-made Sets & Unstitched Fabrics
            </h2>
            <p className="text-surface/50 capitalize font-label text-sm sm:text-base leading-relaxed mb-5 max-w-2xl">
              We stock complete <strong>ready-made school dresses</strong>{" "}
              (shirts, tunics, trousers, skirts, ties & belts) as well as{" "}
              <strong>unstitched shirting & suiting cloth by the meter</strong>{" "}
              for custom tailoring. Special bulk discounts available for schools
              and institutions!
            </p>
            <div className=" grid md:grid-cols-3 gap-3 w-fit text-xs sm:text-sm">
              <span className="bg-secondary/50 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <FaCheck
                  className="border rounded-full p-0.5 font-label bg-on-primary text-secondary"
                  size={15}
                />
                Ready-made Sizes (22–42)
              </span>
              <span className="bg-secondary/50 font-label px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <FaCheck
                  className="border rounded-full p-0.5 bg-on-primary text-secondary"
                  size={15}
                />
                Uniform Cloth by the Meter
              </span>
              <span className="bg-secondary/50 font-label px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <FaCheck
                  className="border rounded-full p-0.5 bg-on-primary text-secondary"
                  size={15}
                />{" "}
                Bulk Order Discounts
              </span>
            </div>
          </div>
          <div className="md:col-span-4 font-heading flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
            <button
              onclick="jumpToCategory('School Uniforms')"
              className="w-full bg-secondary-container hover:bg-secondary text-on-surface font-bold py-3 px-6 rounded-full  transition-all text-center shadow-2xl shadow-secondary/50"
            >
              Browse Uniforms
            </button>
            <button
              onclick={openBulkInquiryModal()}
              className=" flex justify-center items-center gap-4 w-full bg-transparent hover:bg-secondary/50 border
               border-secondary-container text-secondary-container font-semibold py-3 px-6 rounded-full transition-all text-center"
            >
              <BsWhatsapp /> Bulk Order Inquiry
            </button>
          </div>
        </div>
      </div>{" "}
    </div>
  );
}
