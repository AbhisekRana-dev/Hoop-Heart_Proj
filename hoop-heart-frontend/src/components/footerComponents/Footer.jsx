import React from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaInstagram, FaFacebookF,
  FaLinkedinIn, FaShieldAlt, FaTruck, FaUndoAlt,
} from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="hh-footer w-full border-t border-[#503022] bg-[#100811] text-slate-300">
      <div className="mx-auto w-full max-w-[780px] px-3 pb-5 pt-6 sm:px-4 lg:px-5 lg:pt-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-x-5">
          <section className="col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex max-w-full items-center" aria-label="Abhira&Aura home">
              <img
                src="/abhira-aura-navbar-logo.svg?v=2"
                alt="Abhira&Aura — The Art of Everyday Elegance"
                width="420"
                height="140"
                loading="lazy"
                className="h-auto w-[min(100%,168px)] max-w-full object-contain object-left"
              />
            </Link>
            <p className="mt-2.5 max-w-[230px] text-[11px] leading-4 text-[#d8c6b9] lg:mt-2 lg:text-[9px] lg:leading-[15px]">
              Discover jewellery, thoughtful gifts and everyday finds chosen to make your style feel personal.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[8px] font-semibold text-slate-400 lg:mt-2.5 lg:gap-1 lg:text-[7px]">
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 text-emerald-300 lg:px-1.5 lg:py-0.5"><FaShieldAlt className="mr-1 inline" /> Secure shopping</span>
              <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-1 text-blue-300 lg:px-1.5 lg:py-0.5"><FaTruck className="mr-1 inline" /> Tracked orders</span>
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wide text-white lg:text-[9px]">Explore</h3>
            <ul className="space-y-2 text-[11px] lg:space-y-1.5 lg:text-[9px]">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/designs" className="footer-link">Shop all designs</Link></li>
              <li><Link to="/cart" className="footer-link">Shopping cart</Link></li>
              <li><Link to="/wishlist" className="footer-link">My wishlist</Link></li>
            </ul>
          </section>

          <section>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Customer care</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/orders" className="footer-link">Track my orders</Link></li>
              <li><Link to="/saved-address" className="footer-link">Delivery addresses</Link></li>
              <li><Link to="/customer-care" className="footer-link">Help & support</Link></li>
              <li className="flex items-center gap-2 text-slate-400"><FaUndoAlt className="shrink-0 text-[#d6a85e]" /> Easy order assistance</li>
            </ul>
          </section>

          <section className="col-span-2 sm:col-span-1">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Get in touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3"><FaMapMarkerAlt className="mt-0.5 shrink-0 text-[#d6a85e]" /><span>Bengaluru, Karnataka</span></li>
              <li className="flex items-start gap-3"><FaPhoneAlt className="mt-1 shrink-0 text-[#d6a85e]" /><a href="tel:+918649845920" className="footer-link">8649845920 / 9002811724</a></li>
              <li className="flex items-start gap-3"><FaEnvelope className="mt-1 shrink-0 text-[#d6a85e]" /><a href="mailto:r.abhisek2002@gmail.com" className="footer-link break-all">r.abhisek2002@gmail.com</a></li>
            </ul>
            <div className="mt-3">
              <h4 className="mb-2 text-[9px] font-bold uppercase tracking-wide text-slate-500 lg:text-[8px]">Follow Abhira&Aura</h4>
              <div className="flex gap-1.5">
                <Social href="https://www.instagram.com/abhisekrana_143/" label="Instagram"><FaInstagram /></Social>
                <Social href="https://www.facebook.com/share/1DdirE6fMs/" label="Facebook"><FaFacebookF /></Social>
                <Social href="https://www.linkedin.com/in/abhisek-rana-bb1b47263/" label="LinkedIn"><FaLinkedinIn /></Social>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="border-t border-[#503022] bg-[#0a050b]">
        <div className="mx-auto flex max-w-[780px] items-center justify-center px-3 py-3 text-center text-[9px] text-[#bba99b] sm:px-4 lg:px-5 lg:py-2.5 lg:text-[8px]">
          <p>© {year} Abhira&Aura. All rights reserved.</p>
        </div>
      </div>

      <style>{" .footer-link{color:#c5b4aa;transition:color .18s ease}.footer-link:hover{color:#e8c37d}.hh-footer a:focus-visible{outline:2px solid #e5bd72;outline-offset:3px;border-radius:4px}"}</style>
    </footer>
  );
};

function Social({ href, label, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#62432f] bg-[#1b101b] text-[11px] text-[#ead6b6] transition hover:border-[#d6a85e] hover:bg-[#321423] hover:text-white lg:h-6 lg:w-6 lg:text-[9px]">{children}</a>;
}

export default Footer;
