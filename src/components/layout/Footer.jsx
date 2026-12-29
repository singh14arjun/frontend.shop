import { STORE_CONFIG } from "../../config/storeConfig";
import { CATEGORIES } from "../../../public/data/categories";
import { BsFacebook, BsInstagram, BsWhatsapp, BsYoutube } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-inverse-surface  text-inverse-on-surface pt-14 pb-8 font-heading">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="bg-primary text-secondary-container w-9 h-9 rounded font-heading text-xl flex items-center justify-center">
                <span>{STORE_CONFIG.name.charAt(0)}</span>
              </div>
              <span className="font-label text-2xl font-bold">
                {STORE_CONFIG.name}
              </span>
            </div>
            <p className="text-sm text-light leading-relaxed mb-4">
              Your trusted neighborhood family clothing emporium for sarees,
              matching suits, kids wear, girls dresses, school uniforms
              (ready-made & fabrics), and everyday cotton innerwear.
            </p>
            <div className="flex gap-3">
              <div className="text-blue-500 p-2 bg-on-surface rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer">
                <BsFacebook />
              </div>

              <div className="text-green-500 p-2 bg-on-surface rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer">
                <BsWhatsapp />
              </div>

              <div className="text-red-700 p-2 bg-on-surface rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer">
                <BsYoutube />
              </div>

              <div className="text-red-500 p-2 bg-on-surface rounded-full hover:scale-110 transition-transform duration-300 cursor-pointer">
                <BsInstagram />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-secondary-container text-lg font-bold  mb-4">
              Departments
            </h4>
            <div>
              {CATEGORIES.map((category) => (
                <div id={category?.id} key={category?.id}>
                  <p className="text-sm font-label hover:text-secondary-container cursor-pointer">
                    {category?.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-label text-lg font-bold text-secondary-container mb-4">
              Store Hours
            </h4>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li className="flex justify-between font-label">
                <span>Mon – Sunday:</span>{" "}
                <span className="text-white font-medium">
                  8:30:00 AM – 8:00 PM
                </span>
              </li>
              {/* <li className="flex justify-between">
                <span>Sunday:</span>{" "}
                <span className="text-white font-medium">
                  10:30 AM – 8:00 PM
                </span> */}
              {/* </li> */}
              <p className=" pt-2 text-xs text-secondary-container leading-4 tracking-wider">
                Open on all festive occasions , Shaadi session & school
                admission season.
              </p>
            </ul>
          </div>

          <div>
            <h4 className="font-label text-lg font-bold text-secondary-container mb-4">
              Visit Us
            </h4>
            <ul className="space-y-3 text-sm text-cream/75">
              <a
                href="YOUR_GOOGLE_MAPS_URL"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-secondary transition-colors"
              >
                <IoLocationOutline />
                <span>{STORE_CONFIG?.address}</span>
              </a>

              <li className="flex items-center gap-2.5">
                <i className="fa-solid fa-phone text-gold-light"></i>
                <span>+91 {STORE_CONFIG?.number}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <i className="fa-solid fa-envelope text-gold-light"></i>
                <span>namaste@vastraghar.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className=" bg-inverse pt-6 text-center text-xs text-cream/50">
          <span>{new Date().getFullYear()} </span>
          {STORE_CONFIG?.name} | All rights reserved.
        </div>
      </div>
    </footer>
  );
}
