import React from "react";
import { Link } from "react-router-dom";
import logo from "./logo.png";

const Logo = () => {
  return (
    <Link
      to="/"
      aria-label="Go to Abhira & Aura Home"
      className="flex items-center gap-2 hover:opacity-90 transition-opacity"
    >
      <img
        src={logo}
        alt="Abhira & Aura logo"
        className="w-12 h-12 object-contain"
      />

      <span className="text-2xl font-bold text-blue-600 tracking-wide">
        Abhira & Aura
      </span>
    </Link>
  );
};

export default Logo;
