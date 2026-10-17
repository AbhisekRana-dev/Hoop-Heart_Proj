import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { FaTag, FaShoppingBag, FaStar, FaTruck } from "react-icons/fa";

const Home = () => {
  const banners = [
    "/banner1.png",
    "/banner2.png",
    "/banner3.png",
    "/banner4.png",
    "/banner5.png",
  ];

  const [currentBanner, setCurrentBanner] = useState(0);
  const [isBannerPressed, setIsBannerPressed] = useState(false);

  /* =====================================================
     AUTOMATIC BANNER CHANGE

     Normal:
     4 seconds → banner changes

     Press and hold:
     PAUSE

     Release:
     Fresh 4-second timer starts
  ====================================================== */
  useEffect(() => {
    if (isBannerPressed) return;

    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isBannerPressed, banners.length]);

  /* =====================================================
     KEYBOARD CONTROLS
  ====================================================== */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        setCurrentBanner((prev) => (prev + 1) % banners.length);
      }

      if (event.key === "ArrowLeft") {
        setCurrentBanner((prev) =>
          prev === 0 ? banners.length - 1 : prev - 1,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [banners.length]);

  const goToBanner = (index) => {
    setCurrentBanner(index);
  };

  return (
    <div className="min-h-screen bg-[#151B2B] transition-colors duration-300">
      {/* =====================================================
          BANNER CAROUSEL
      ====================================================== */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#151B2B] via-[#20233F] to-[#291C38]">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

          <div className="absolute top-20 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl" />

          <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl" />
        </div>

        {/* Banner area */}
        <div className="relative w-full h-[260px] sm:h-[320px] md:h-[390px] lg:h-[460px] xl:h-[500px]">
          {/* Banner image */}
          <img
            key={currentBanner}
            src={banners[currentBanner]}
            alt={`Hoop&Heart Banner ${currentBanner + 1}`}
            draggable="false"
            className="absolute inset-0 w-full h-full object-cover block transition-opacity duration-500 select-none cursor-pointer"
            onPointerDown={() => setIsBannerPressed(true)}
            onPointerUp={() => setIsBannerPressed(false)}
            onPointerCancel={() => setIsBannerPressed(false)}
            onPointerLeave={() => setIsBannerPressed(false)}
          />

          {/* Slight overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#151B2B]/20 via-transparent to-[#291C38]/20 pointer-events-none" />

          {/* =================================================
              BANNER DOTS
          ================================================== */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-[#151B2B]/80 backdrop-blur-md border border-white/10 shadow-lg">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => goToBanner(index)}
                aria-label={`Go to banner ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentBanner === index
                    ? "w-9 bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg"
                    : "w-2.5 bg-white/40 hover:bg-blue-400"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          SPECIAL OFFER
      ====================================================== */}
      <section className="px-4 sm:px-6 lg:px-8 py-8 sm:py-10 bg-[#151B2B]">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#7c1d4e] via-[#4c1d95] to-[#1e3a8a] p-6 sm:p-8 md:p-10 shadow-2xl border border-white/10">
            {/* Background decoration */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-pink-400/20 blur-3xl" />

            <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue-400/20 blur-3xl" />

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-2 mb-3 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-pink-200 text-sm font-semibold">
                  <FaTag />
                  Special Offer
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                  Up to 50% OFF
                </h2>

                <p className="mt-3 text-white/80 text-sm sm:text-base md:text-lg">
                  Beautiful jewellery, handmade gifts and stylish accessories at
                  special prices.
                </p>
              </div>

              <Link
                to="/designs"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white text-[#4c1d95] font-bold shadow-xl hover:scale-105 transition-transform duration-200"
              >
                <FaShoppingBag />
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY SHOP WITH US
      ====================================================== */}
      <section className="px-4 sm:px-6 lg:px-8 pb-10 bg-[#151B2B]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-pink-400 font-semibold text-sm uppercase tracking-widest">
              Hoop&Heart
            </p>

            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Why Shop With Us?
            </h2>

            <p className="mt-3 text-gray-400 max-w-2xl mx-auto">
              Discover beautiful products made to add a little more style,
              happiness and love to your everyday life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Card 1 */}
            <div className="group rounded-2xl p-6 bg-gradient-to-br from-blue-900/70 to-[#172554] border border-blue-400/20 hover:border-blue-400/50 shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 text-blue-300 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
                <FaShoppingBag />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                Beautiful Products
              </h3>

              <p className="text-gray-400 text-sm leading-6">
                Carefully selected jewellery, gifts, accessories and handmade
                products.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group rounded-2xl p-6 bg-gradient-to-br from-purple-900/70 to-[#2e1065] border border-purple-400/20 hover:border-purple-400/50 shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-300 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
                <FaStar />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                Quality Products
              </h3>

              <p className="text-gray-400 text-sm leading-6">
                We focus on stylish designs, beautiful details and products made
                for special moments.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group rounded-2xl p-6 bg-gradient-to-br from-pink-900/70 to-[#500724] border border-pink-400/20 hover:border-pink-400/50 shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-pink-500/20 text-pink-300 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
                <FaTag />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                Great Offers
              </h3>

              <p className="text-gray-400 text-sm leading-6">
                Enjoy attractive deals and special offers on selected Hoop&Heart
                products.
              </p>
            </div>

            {/* Card 4 */}
            <div className="group rounded-2xl p-6 bg-gradient-to-br from-amber-900/60 to-[#451a03] border border-amber-400/20 hover:border-amber-400/50 shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
                <FaTruck />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                Fast Delivery
              </h3>

              <p className="text-gray-400 text-sm leading-6">
                Get your favourite products delivered conveniently to your
                doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WELCOME SECTION
      ====================================================== */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 bg-[#151B2B]">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#20233F] via-[#25204A] to-[#321C3B] border border-white/10 p-7 sm:p-10 md:p-14">
            {/* Decorative circles */}
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-pink-500/10 blur-3xl" />

            <div className="relative max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-400/20 text-pink-300 text-sm font-semibold mb-5">
                <span>♥</span>
                Welcome to Hoop&Heart
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
                Something Special,
                <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Made For You
                </span>
              </h2>

              <p className="mt-5 text-gray-300 text-sm sm:text-base md:text-lg leading-7">
                Explore our collection of artificial jewellery, handmade gifts,
                women's accessories, home decor and unique products created to
                make every moment a little more beautiful.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                {/* EXPLORE COLLECTION */}
                <Link
                  to="/designs"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-200"
                >
                  <FaShoppingBag />
                  Explore Collection
                </Link>

                {/* DISCOVER MORE */}
                <Link
                  to="/"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors duration-200"
                >
                  Discover More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
