import React from "react";
import { Outlet } from "react-router-dom";

import NavContainer from "../components/navcomponents/NavContainer";
import Footer from "../components/footerComponents/Footer";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#111827] transition-colors duration-300">
      <NavContainer />

      <main className="flex-grow pt-[72px] md:pt-[120px]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
