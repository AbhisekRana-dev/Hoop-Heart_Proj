// // import React from "react";
// // import { Outlet } from "react-router-dom";

// // import NavContainer from "../components/navcomponents/NavContainer";
// // import CategoryBar from "../components/navcomponents/CategoryBar";
// // import Footer from "../components/footerComponents/Footer";

// // const Layout = () => {
// //   return (
// //     <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#111827] transition-colors duration-300">
// //       {/* MAIN NAVBAR */}
// //       <NavContainer />

// //       {/* HOOP&HEART CATEGORY BAR */}
// //       <CategoryBar />

// //       {/* PAGE CONTENT */}
// //       <main className="flex-grow">
// //         <Outlet />
// //       </main>

// //       {/* FOOTER */}
// //       <Footer />
// //     </div>
// //   );
// // };

// // export default Layout;

// import React from "react";
// import { Outlet } from "react-router-dom";

// import NavContainer from "../components/navcomponents/NavContainer";
// import Footer from "../components/footerComponents/Footer";

// const Layout = () => {
//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#111827] transition-colors duration-300">
//       <NavContainer />

//       <main className="flex-grow">
//         <Outlet />
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default Layout;

// import React from "react";
// import { Outlet } from "react-router-dom";

// import NavContainer from "../components/navcomponents/NavContainer";
// import Footer from "../components/footerComponents/Footer";

// const Layout = () => {
//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#111827] transition-colors duration-300">
//       <NavContainer />

//       {/* Fixed navbar = 72px */}
//       <main className="flex-grow pt-[72px]">
//         <Outlet />
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default Layout;
import React from "react";
import { Outlet } from "react-router-dom";

import NavContainer from "../components/navcomponents/NavContainer";
import Footer from "../components/footerComponents/Footer";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#111827] transition-colors duration-300">
      <NavContainer />

      <main className="flex-grow pt-[72px]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
