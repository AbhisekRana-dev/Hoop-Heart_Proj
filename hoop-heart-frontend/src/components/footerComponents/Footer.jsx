import React from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaInstagram, FaFacebookF,
  FaLinkedinIn, FaHeart, FaArrowRight, FaShieldAlt, FaTruck, FaUndoAlt,
} from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="hh-footer w-full border-t border-slate-800 bg-[#0b1220] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <section className="col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="Hoop and Heart home">
              <img src="/hoopLogo.png" alt="Hoop & Heart" className="h-12 w-12 rounded-xl border border-slate-700 bg-white object-contain p-1" />
              <span className="text-2xl font-extrabold tracking-tight text-white">Hoop<span className="text-blue-400">&</span>Heart</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Discover jewellery, thoughtful gifts and everyday finds chosen to make your style feel personal.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-400">
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-emerald-300"><FaShieldAlt className="mr-1 inline" /> Secure shopping</span>
              <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-blue-300"><FaTruck className="mr-1 inline" /> Tracked orders</span>
            </div>
          </section>

          <section>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Explore</h3>
            <ul className="space-y-3 text-sm">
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
              <li className="flex items-center gap-2 text-slate-400"><FaUndoAlt className="shrink-0 text-blue-400" /> Easy order assistance</li>
            </ul>
          </section>

          <section className="col-span-2 sm:col-span-1">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Get in touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3"><FaMapMarkerAlt className="mt-1 shrink-0 text-rose-400" /><span>Bengaluru, Karnataka</span></li>
              <li className="flex items-start gap-3"><FaPhoneAlt className="mt-1 shrink-0 text-blue-400" /><a href="tel:+918649845920" className="footer-link">8649845920 / 9002811724</a></li>
              <li className="flex items-start gap-3"><FaEnvelope className="mt-1 shrink-0 text-blue-400" /><a href="mailto:rabhisek2030@gmail.com" className="footer-link break-all">rabhisek2030@gmail.com</a></li>
            </ul>
            <div className="mt-5">
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Follow Hoop & Heart</h4>
              <div className="flex gap-2">
                <Social href="https://www.instagram.com/abhisekrana_143/" label="Instagram"><FaInstagram /></Social>
                <Social href="https://www.facebook.com/share/1DdirE6fMs/" label="Facebook"><FaFacebookF /></Social>
                <Social href="https://www.linkedin.com/in/abhisek-rana-bb1b47263/" label="LinkedIn"><FaLinkedinIn /></Social>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-[#080e19]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>© {year} Hoop & Heart. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">Made with <FaHeart className="text-rose-500" /> for design lovers.</p>
          <Link to="/customer-care" className="inline-flex items-center gap-1 font-semibold text-slate-400 transition hover:text-blue-300">Need help? Contact us <FaArrowRight /></Link>
        </div>
      </div>

      <style>{".footer-link{color:#94a3b8;transition:color .18s ease}.footer-link:hover{color:#93c5fd}.hh-footer a:focus-visible{outline:2px solid #60a5fa;outline-offset:3px;border-radius:4px}"}</style>
    </footer>
  );
};

function Social({ href, label, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-blue-400 hover:bg-blue-500/10 hover:text-blue-300">{children}</a>;
}

export default Footer;
