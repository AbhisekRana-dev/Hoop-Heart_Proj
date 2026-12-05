import React from "react";
import { Link } from "react-router-dom";

const BrandMark = () => (
  <span
    aria-hidden="true"
    className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#c59a52] bg-gradient-to-br from-[#fff7e6] via-[#f1d9ad] to-[#c79b55] shadow-[0_3px_12px_rgba(0,0,0,0.18)]"
  >
    <span className="font-serif text-[15px] font-bold tracking-[-0.08em] text-[#4e351e]">
      A<span className="mx-[1px] text-[#9a6c2e]">&</span>A
    </span>
  </span>
);

const Logo = () => (
  <Link
    to="/"
    aria-label="Go to Abhira & Aura Home"
    className="flex items-center gap-2 transition-opacity hover:opacity-90"
  >
    <BrandMark />
    <span className="text-xl font-bold tracking-tight text-[#d9b36d] sm:text-2xl">
      Abhira <span className="text-[#b78d4a]">&</span> Aura
    </span>
  </Link>
);

export default Logo;
