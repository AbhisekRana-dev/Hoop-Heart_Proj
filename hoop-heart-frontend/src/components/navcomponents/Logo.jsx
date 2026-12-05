import React from "react";
import { Link } from "react-router-dom";

const Logo = () => (
  <Link
    to="/"
    aria-label="Go to Abhira and Aura home"
    className="inline-flex shrink-0 items-center rounded-md transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5bd72]"
  >
    <img
      src="/abhira-aura-logo.svg"
      alt="Abhira&Aura — The Art of Everyday Elegance"
      width="1200"
      height="330"
      fetchPriority="high"
      draggable="false"
      className="h-[48px] w-auto max-w-[min(64vw,330px)] object-contain sm:h-[58px] md:h-[64px]"
    />
  </Link>
);

export default Logo;
