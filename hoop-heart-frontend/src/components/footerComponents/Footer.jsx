import React from "react";
import { Link } from "react-router-dom";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaHeart,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="
        w-full
        bg-[#F8FAFF]
        dark:bg-[#172033]
        text-gray-600
        dark:text-gray-300
        border-t
        border-[#B8CCF5]
        dark:border-[#3B5B92]
        transition-colors
        duration-300
      "
    >
      {/* MAIN FOOTER */}

      <div className="max-w-7xl mx-auto px-8 py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* ABOUT */}

          <div>
            <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              Hoop&Heart
            </h2>

            <p className="text-xs leading-5 text-gray-500 dark:text-gray-400 max-w-sm">
              A modern design and shopping platform where style meets
              creativity. Explore unique designs and enjoy a simple shopping
              experience.
            </p>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-xs hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Home
              </Link>

              <Link
                to="/designs"
                className="text-xs hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Designs
              </Link>

              <Link
                to="/cart"
                className="text-xs hover:text-blue-600 dark:hover:text-blue-400 transition"
              >
                Cart
              </Link>
            </div>
          </div>

          {/* CONTACT */}

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
              Contact Us
            </h3>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-red-500 text-xs" />

                <span className="text-xs">Bengaluru, Karnataka</span>
              </div>

              <div className="flex items-center gap-2">
                <FaPhoneAlt className="text-red-500 text-xs" />

                <span className="text-xs">8649845920 / 9002811724</span>
              </div>

              <div className="flex items-center gap-2">
                <FaEnvelope className="text-red-500 text-xs" />

                <span className="text-xs break-all">
                  rabhisek2030@gmail.com
                </span>
              </div>
            </div>
          </div>

          {/* FOLLOW */}

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
              Follow Us
            </h3>

            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/abhisekrana_143/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-9
                  h-9
                  rounded-full
                  flex
                  items-center
                  justify-center
                  bg-pink-50
                  dark:bg-pink-500/10
                  text-pink-500
                  hover:bg-pink-500
                  hover:text-white
                  transition
                "
              >
                <FaInstagram className="text-sm" />
              </a>

              <a
                href="https://www.facebook.com/share/1DdirE6fMs/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-9
                  h-9
                  rounded-full
                  flex
                  items-center
                  justify-center
                  bg-blue-50
                  dark:bg-blue-500/10
                  text-blue-600
                  hover:bg-blue-600
                  hover:text-white
                  transition
                "
              >
                <FaFacebookF className="text-sm" />
              </a>

              <a
                href="https://www.linkedin.com/in/abhisek-rana-bb1b47263/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-9
                  h-9
                  rounded-full
                  flex
                  items-center
                  justify-center
                  bg-blue-50
                  dark:bg-blue-500/10
                  text-blue-700
                  hover:bg-blue-700
                  hover:text-white
                  transition
                "
              >
                <FaLinkedinIn className="text-sm" />
              </a>
            </div>

            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Discover your style. Wear your story.
            </p>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}

      <div
        className="
          border-t
          border-[#D8E2F5]
          dark:border-[#33466B]
          bg-[#EEF3FC]
          dark:bg-[#111827]
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-8
            py-3
            flex
            flex-col
            sm:flex-row
            items-center
            justify-between
            gap-2
          "
        >
          <p className="text-xs text-gray-500 dark:text-gray-400">
            © 2026 Hoop&Heart. All rights reserved.
          </p>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Made with
            <FaHeart className="inline mx-1 text-red-500" />
            for design lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
