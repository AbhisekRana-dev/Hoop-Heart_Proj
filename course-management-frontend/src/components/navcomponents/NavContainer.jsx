// // import React, { useContext, useEffect, useRef, useState } from "react";

// // import { Link, useLocation, useNavigate } from "react-router-dom";

// // import { Auth } from "../../context/AuthContext";
// // import { CartContext } from "../../context/CartContext";

// // import {
// //   FaHome,
// //   FaBookOpen,
// //   FaSignInAlt,
// //   FaUserPlus,
// //   FaShoppingCart,
// //   FaSignOutAlt,
// //   FaUserCircle,
// //   FaSun,
// //   FaMoon,
// //   FaUser,
// //   FaClipboardList,
// //   FaMapMarkerAlt,
// //   FaHeart,
// //   FaHeadset,
// //   FaChevronDown,
// //   FaSearch,
// // } from "react-icons/fa";

// // const Navbar = () => {
// //   const { user, logout } = useContext(Auth);
// //   const { cart, loadCart } = useContext(CartContext);

// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const accountRef = useRef(null);

// //   const [darkMode, setDarkMode] = useState(() => {
// //     return localStorage.getItem("darkMode") === "true";
// //   });

// //   const [accountOpen, setAccountOpen] = useState(false);

// //   const [searchText, setSearchText] = useState("");

// //   // =========================================================
// //   // LOGIN STATUS
// //   // =========================================================

// //   const isLoggedIn = user && Object.keys(user).length > 0;

// //   // =========================================================
// //   // ROLE
// //   // =========================================================

// //   const userRole = String(user?.role || "").toLowerCase();

// //   const isAdmin = isLoggedIn && userRole === "admin";

// //   const isNormalUser = isLoggedIn && !isAdmin;

// //   // =========================================================
// //   // SEARCH
// //   // SHOW ONLY ON DESIGNS PAGE
// //   // =========================================================

// //   const showSearch = isNormalUser && location.pathname === "/designs";

// //   // =========================================================
// //   // SYNC SEARCH TEXT WITH URL
// //   // =========================================================

// //   useEffect(() => {
// //     if (location.pathname !== "/designs") {
// //       setSearchText("");
// //       return;
// //     }

// //     const params = new URLSearchParams(location.search);

// //     setSearchText(params.get("search") || "");
// //   }, [location.pathname, location.search]);

// //   // =========================================================
// //   // DARK MODE
// //   // =========================================================

// //   useEffect(() => {
// //     if (darkMode) {
// //       document.documentElement.classList.add("dark");

// //       localStorage.setItem("darkMode", "true");
// //     } else {
// //       document.documentElement.classList.remove("dark");

// //       localStorage.setItem("darkMode", "false");
// //     }
// //   }, [darkMode]);

// //   // =========================================================
// //   // CART
// //   // =========================================================

// //   useEffect(() => {
// //     loadCart();

// //     const update = () => {
// //       loadCart();
// //     };

// //     window.addEventListener("cartUpdated", update);

// //     return () => {
// //       window.removeEventListener("cartUpdated", update);
// //     };
// //   }, []);

// //   // =========================================================
// //   // CLOSE ACCOUNT DROPDOWN
// //   // =========================================================

// //   useEffect(() => {
// //     const handleClickOutside = (event) => {
// //       if (accountRef.current && !accountRef.current.contains(event.target)) {
// //         setAccountOpen(false);
// //       }
// //     };

// //     document.addEventListener("mousedown", handleClickOutside);

// //     return () => {
// //       document.removeEventListener("mousedown", handleClickOutside);
// //     };
// //   }, []);

// //   // =========================================================
// //   // LIVE SEARCH
// //   // =========================================================

// //   const handleLiveSearch = (event) => {
// //     const value = event.target.value;

// //     setSearchText(value);

// //     const trimmedValue = value.trim();

// //     // -------------------------------------------------------
// //     // CLEAR SEARCH
// //     // -------------------------------------------------------

// //     if (!trimmedValue) {
// //       navigate("/designs", {
// //         replace: true,
// //       });

// //       return;
// //     }

// //     // -------------------------------------------------------
// //     // LIVE SEARCH
// //     // -------------------------------------------------------

// //     navigate(`/designs?search=${encodeURIComponent(trimmedValue)}`, {
// //       replace: true,
// //       preventScrollReset: true,
// //     });
// //   };

// //   // =========================================================
// //   // ENTER
// //   // =========================================================

// //   const handleSearchSubmit = (event) => {
// //     event.preventDefault();

// //     const value = searchText.trim();

// //     if (!value) {
// //       navigate("/designs", {
// //         replace: true,
// //       });

// //       return;
// //     }

// //     navigate(`/designs?search=${encodeURIComponent(value)}`, {
// //       replace: true,
// //       preventScrollReset: true,
// //     });
// //   };

// //   // =========================================================
// //   // LOGOUT
// //   // =========================================================

// //   const handleLogout = () => {
// //     logout();

// //     setAccountOpen(false);
// //     setSearchText("");

// //     window.dispatchEvent(new Event("cartUpdated"));

// //     navigate("/");
// //   };

// //   // =========================================================
// //   // DISPLAY NAME
// //   // =========================================================

// //   const displayName = user?.name || user?.username || user?.email || "Account";

// //   return (
// //     <>
// //       <style>
// //         {`

// //           /* =================================================
// //              MAIN NAVBAR
// //           ================================================= */

// //           .compact-navbar {
// //             flex: 1;
// //             min-width: 0;
// //             height: 64px;

// //             display: grid;

// //             grid-template-columns:
// //               minmax(350px, 1fr)
// //               auto;

// //             align-items: center;

// //             column-gap: 24px;

// //             margin-left: 28px;

// //             background: transparent;
// //             border: none;
// //             box-shadow: none;
// //           }

// //           /* =================================================
// //              SEARCH AREA
// //           ================================================= */

// //           .compact-search-area {
// //             min-width: 0;
// //             width: 100%;

// //             display: flex;
// //             justify-content: center;
// //             align-items: center;
// //           }

// //           /* =================================================
// //              SEARCH BAR
// //           ================================================= */

// //           .compact-search {
// //             width: 500px;
// //             max-width: 100%;
// //             height: 44px;

// //             display: flex;
// //             align-items: center;

// //             background: #ffffff;

// //             border: 2px solid #2585ff;

// //             border-radius: 13px;

// //             overflow: hidden;

// //             box-sizing: border-box;

// //             box-shadow:
// //               0 2px 8px
// //               rgba(37, 133, 255, 0.08);

// //             transition:
// //               border-color 0.2s ease,
// //               box-shadow 0.2s ease;
// //           }

// //           .compact-search:focus-within {
// //             border-color: #1677ff;

// //             box-shadow:
// //               0 0 0 3px
// //               rgba(37, 133, 255, 0.10);
// //           }

// //           .compact-search-icon {
// //             flex-shrink: 0;

// //             margin-left: 15px;

// //             color: #6b7280;

// //             font-size: 18px;
// //           }

// //           .compact-search-input {
// //             width: 100%;
// //             height: 100%;

// //             padding:
// //               0 14px 0 11px;

// //             border: none;
// //             outline: none;

// //             background: transparent;

// //             color: #374151;

// //             font-size: 15px;

// //             font-family: inherit;

// //             box-sizing: border-box;
// //           }

// //           .compact-search-input::placeholder {
// //             color: #6b7280;
// //             opacity: 1;
// //           }

// //           /* =================================================
// //              RIGHT NAVIGATION
// //           ================================================= */

// //           .compact-navbar-right {
// //             height: 48px;

// //             display: flex;
// //             align-items: center;
// //             justify-content: flex-end;

// //             gap: 4px;

// //             padding: 4px 6px;

// //             background: #172033;

// //             border: 1px solid #3b5b92;

// //             border-radius: 12px;

// //             box-sizing: border-box;

// //             white-space: nowrap;

// //             flex-shrink: 0;
// //           }

// //           /* =================================================
// //              LIGHT MODE
// //           ================================================= */

// //           html:not(.dark)
// //           .compact-navbar-right {
// //             background: #f8faff;

// //             border-color: #c8d8f2;

// //             box-shadow:
// //               0 2px 8px
// //               rgba(50, 80, 130, 0.08);
// //           }

// //           /* =================================================
// //              NAV LINKS
// //           ================================================= */

// //           .compact-navbar .navbar-link {
// //             height: 38px;

// //             display: flex;
// //             align-items: center;

// //             gap: 8px;

// //             padding: 0 14px;

// //             border-radius: 8px;

// //             text-decoration: none;

// //             transition:
// //               background-color 0.18s ease,
// //               transform 0.12s ease;
// //           }

// //           html.dark
// //           .compact-navbar
// //           .navbar-link:hover {
// //             background: #263653;
// //           }

// //           html:not(.dark)
// //           .compact-navbar
// //           .navbar-link:hover {
// //             background: #e8effc;
// //           }

// //           /* =================================================
// //              SIGN UP
// //           ================================================= */

// //           .compact-navbar .navbar-signup {
// //             height: 38px;

// //             display: flex;
// //             align-items: center;

// //             gap: 8px;

// //             padding: 0 14px;

// //             border-radius: 8px;

// //             text-decoration: none;

// //             transition:
// //               background-color 0.18s ease,
// //               transform 0.12s ease;
// //           }

// //           html.dark
// //           .compact-navbar
// //           .navbar-signup:hover {
// //             background: #263653;
// //           }

// //           html:not(.dark)
// //           .compact-navbar
// //           .navbar-signup:hover {
// //             background: #e8effc;
// //           }

// //           /* =================================================
// //              ADD PRODUCT
// //           ================================================= */

// //           .compact-navbar
// //           .navbar-add-product {
// //             height: 38px;

// //             display: flex;
// //             align-items: center;

// //             padding: 0 14px;

// //             border-radius: 8px;
// //           }

// //           html.dark
// //           .compact-navbar
// //           .navbar-add-product:hover {
// //             background: #263653;
// //           }

// //           html:not(.dark)
// //           .compact-navbar
// //           .navbar-add-product:hover {
// //             background: #e8effc;
// //           }

// //           /* =================================================
// //              ACCOUNT
// //           ================================================= */

// //           .compact-navbar
// //           .account-button {
// //             height: 38px;

// //             display: flex;
// //             align-items: center;

// //             gap: 7px;

// //             padding: 0 12px;

// //             border-radius: 8px;

// //             transition:
// //               background-color 0.18s ease,
// //               transform 0.12s ease;
// //           }

// //           html.dark
// //           .compact-navbar
// //           .account-button:hover {
// //             background: #263653;
// //           }

// //           html:not(.dark)
// //           .compact-navbar
// //           .account-button:hover {
// //             background: #e8effc;
// //           }

// //           /* =================================================
// //              CART
// //           ================================================= */

// //           .compact-navbar
// //           .navbar-cart-link {
// //             position: relative;
// //           }

// //           /* =================================================
// //              DARK SEARCH
// //           ================================================= */

// //           html.dark
// //           .compact-search {
// //             background: #ffffff;
// //             border-color: #3b82f6;
// //           }

// //           html.dark
// //           .compact-search-input {
// //             color: #172033;
// //           }

// //           /* =================================================
// //              RESPONSIVE
// //           ================================================= */

// //           @media (max-width: 1200px) {

// //             .compact-navbar {
// //               grid-template-columns:
// //                 minmax(280px, 1fr)
// //                 auto;

// //               column-gap: 14px;

// //               margin-left: 18px;
// //             }

// //             .compact-search {
// //               width: 440px;
// //             }

// //             .compact-navbar-right {
// //               gap: 2px;
// //             }

// //             .compact-navbar
// //             .navbar-link,
// //             .compact-navbar
// //             .navbar-signup,
// //             .compact-navbar
// //             .account-button {
// //               padding-left: 9px;
// //               padding-right: 9px;
// //             }
// //           }

// //           @media (max-width: 950px) {

// //             .compact-navbar {
// //               grid-template-columns:
// //                 minmax(220px, 1fr)
// //                 auto;

// //               column-gap: 10px;
// //             }

// //             .compact-search {
// //               width: 360px;
// //             }
// //           }

// //           @media (max-width: 750px) {

// //             .compact-navbar {
// //               grid-template-columns: 1fr;

// //               height: auto;

// //               min-height: 60px;

// //               margin-left: 10px;

// //               padding: 8px 0;
// //             }

// //             .compact-navbar-right {
// //               justify-content: flex-end;
// //               height: 44px;
// //             }

// //             .compact-search-area {
// //               order: 2;
// //             }

// //             .compact-navbar-right {
// //               order: 1;
// //             }

// //             .compact-search {
// //               width:
// //                 calc(100vw - 30px);

// //               max-width: 500px;
// //             }
// //           }

// //         `}
// //       </style>

// //       {/* =====================================================
// //           NAVBAR
// //       ===================================================== */}

// //       <nav className="compact-navbar">
// //         {/* SEARCH */}

// //         <div className="compact-search-area">
// //           {showSearch && (
// //             <form className="compact-search" onSubmit={handleSearchSubmit}>
// //               <FaSearch className="compact-search-icon" />

// //               <input
// //                 type="text"
// //                 value={searchText}
// //                 onChange={handleLiveSearch}
// //                 placeholder="Search for Products, Brands and More"
// //                 className="compact-search-input"
// //                 autoComplete="off"
// //               />
// //             </form>
// //           )}
// //         </div>

// //         {/* ===================================================
// //             RIGHT NAVIGATION
// //         =================================================== */}

// //         <div className="compact-navbar-right">
// //           {/* HOME */}

// //           <Link to="/" className="navbar-link">
// //             <FaHome />
// //             <span>Home</span>
// //           </Link>

// //           {/* DESIGNS */}

// //           <Link to="/designs" className="navbar-link">
// //             <FaBookOpen />
// //             <span>Designs</span>
// //           </Link>

// //           {/* ADMIN */}

// //           {isAdmin && (
// //             <Link to="/add" className="navbar-add-product">
// //               Add Product
// //             </Link>
// //           )}

// //           {/* CART */}

// //           {isNormalUser && (
// //             <Link to="/cart" className="navbar-link navbar-cart-link">
// //               <FaShoppingCart />

// //               <span>Cart</span>

// //               {cart.length > 0 && (
// //                 <span className="cart-count">{cart.length}</span>
// //               )}
// //             </Link>
// //           )}

// //           {/* ACCOUNT */}

// //           {isLoggedIn ? (
// //             <div className="account-menu-wrapper" ref={accountRef}>
// //               <button
// //                 type="button"
// //                 className="account-button"
// //                 onClick={() => setAccountOpen(!accountOpen)}
// //               >
// //                 <FaUserCircle />

// //                 <span>{displayName}</span>

// //                 <FaChevronDown
// //                   className={
// //                     accountOpen
// //                       ? "account-arrow account-arrow-open"
// //                       : "account-arrow"
// //                   }
// //                 />
// //               </button>

// //               {accountOpen && (
// //                 <div className="account-dropdown">
// //                   <div className="account-dropdown-title">Your Account</div>

// //                   <Link
// //                     to="/profile"
// //                     onClick={() => setAccountOpen(false)}
// //                     className="account-dropdown-item"
// //                   >
// //                     <FaUser />
// //                     <span>My Profile</span>
// //                   </Link>

// //                   {isNormalUser && (
// //                     <>
// //                       <Link
// //                         to="/orders"
// //                         onClick={() => setAccountOpen(false)}
// //                         className="account-dropdown-item"
// //                       >
// //                         <FaClipboardList />
// //                         <span>Order Details</span>
// //                       </Link>

// //                       <Link
// //                         to="/saved-address"
// //                         onClick={() => setAccountOpen(false)}
// //                         className="account-dropdown-item"
// //                       >
// //                         <FaMapMarkerAlt />
// //                         <span>Saved Address</span>
// //                       </Link>

// //                       <Link
// //                         to="/wishlist"
// //                         onClick={() => setAccountOpen(false)}
// //                         className="account-dropdown-item"
// //                       >
// //                         <FaHeart />
// //                         <span>Wishlist</span>
// //                       </Link>

// //                       <Link
// //                         to="/customer-care"
// //                         onClick={() => setAccountOpen(false)}
// //                         className="account-dropdown-item"
// //                       >
// //                         <FaHeadset />
// //                         <span>Customer Care</span>
// //                       </Link>
// //                     </>
// //                   )}

// //                   <div className="account-dropdown-divider" />

// //                   <button
// //                     type="button"
// //                     onClick={handleLogout}
// //                     className="account-dropdown-item account-logout"
// //                   >
// //                     <FaSignOutAlt />
// //                     <span>Logout</span>
// //                   </button>
// //                 </div>
// //               )}
// //             </div>
// //           ) : (
// //             <>
// //               <Link to="/login" className="navbar-link">
// //                 <FaSignInAlt />
// //                 <span>Login</span>
// //               </Link>

// //               <Link to="/signup" className="navbar-signup">
// //                 <FaUserPlus />
// //                 <span>Sign Up</span>
// //               </Link>
// //             </>
// //           )}

// //           {/* DARK / LIGHT */}

// //           <button
// //             type="button"
// //             onClick={() => setDarkMode(!darkMode)}
// //             className={
// //               darkMode ? "theme-toggle theme-dark" : "theme-toggle theme-light"
// //             }
// //             title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
// //           >
// //             <FaSun
// //               className={darkMode ? "theme-sun inactive" : "theme-sun active"}
// //             />

// //             <FaMoon
// //               className={darkMode ? "theme-moon active" : "theme-moon inactive"}
// //             />

// //             <span
// //               className={
// //                 darkMode ? "theme-circle theme-circle-dark" : "theme-circle"
// //               }
// //             />
// //           </button>
// //         </div>
// //       </nav>
// //     </>
// //   );
// // };

// // export default Navbar;

// import React, { useContext, useEffect, useRef, useState } from "react";

// import { Link, useLocation, useNavigate } from "react-router-dom";

// import { Auth } from "../../context/AuthContext";
// import { CartContext } from "../../context/CartContext";

// import {
//   FaHome,
//   FaBookOpen,
//   FaSignInAlt,
//   FaUserPlus,
//   FaShoppingCart,
//   FaSignOutAlt,
//   FaUserCircle,
//   FaSun,
//   FaMoon,
//   FaUser,
//   FaClipboardList,
//   FaMapMarkerAlt,
//   FaHeart,
//   FaHeadset,
//   FaChevronDown,
//   FaSearch,
// } from "react-icons/fa";

// const Navbar = () => {
//   const { user, logout } = useContext(Auth);
//   const { cart, loadCart } = useContext(CartContext);

//   const navigate = useNavigate();
//   const location = useLocation();
//   const accountRef = useRef(null);

//   const [darkMode, setDarkMode] = useState(() => {
//     return localStorage.getItem("darkMode") === "true";
//   });

//   const [accountOpen, setAccountOpen] = useState(false);

//   /*
//    * Search text is controlled here.
//    * It is initialized from the URL so refresh/direct URL search
//    * still works.
//    */
//   const [searchText, setSearchText] = useState(() => {
//     const params = new URLSearchParams(window.location.search);
//     return params.get("search") || "";
//   });

//   const isLoggedIn = user && Object.keys(user).length > 0;

//   const userRole = String(user?.role || "").toLowerCase();

//   const isAdmin = isLoggedIn && userRole === "admin";

//   const isNormalUser = isLoggedIn && !isAdmin;

//   const showSearch = isNormalUser && location.pathname === "/designs";

//   /*
//    * Keep search box synchronized when:
//    * - user opens /designs?search=...
//    * - user navigates to another page
//    * - browser back/forward changes the URL
//    *
//    * IMPORTANT:
//    * We do NOT continuously overwrite the input while typing.
//    */
//   useEffect(() => {
//     if (location.pathname !== "/designs") {
//       setSearchText("");
//       return;
//     }

//     const params = new URLSearchParams(location.search);
//     const urlSearch = params.get("search") || "";

//     setSearchText(urlSearch);
//   }, [location.pathname, location.search]);

//   /*
//    * Live search.
//    *
//    * Every character immediately:
//    * 1. Updates the input.
//    * 2. Updates the URL.
//    * 3. Sends the search value to CourseList.
//    *
//    * No Enter key is required.
//    */
//   const handleLiveSearch = (event) => {
//     const value = event.target.value;

//     setSearchText(value);

//     const params = new URLSearchParams(location.search);

//     if (value.trim()) {
//       params.set("search", value);
//     } else {
//       params.delete("search");
//     }

//     /*
//      * Keep category and any other existing parameters.
//      * replaceState avoids adding a browser-history entry for
//      * every single typed character.
//      */
//     const queryString = params.toString();

//     const newUrl = queryString ? `/designs?${queryString}` : "/designs";

//     window.history.replaceState({}, "", newUrl);

//     /*
//      * Tell CourseList to filter immediately.
//      */
//     window.dispatchEvent(
//       new CustomEvent("hoopHeartSearch", {
//         detail: value,
//       }),
//     );
//   };

//   /*
//    * Prevent normal form submission.
//    *
//    * Search is already live, so pressing Enter does nothing extra.
//    */
//   const handleSearchSubmit = (event) => {
//     event.preventDefault();
//   };

//   /*
//    * Clear search completely.
//    */
//   const handleClearSearch = () => {
//     setSearchText("");

//     const params = new URLSearchParams(location.search);

//     params.delete("search");

//     const queryString = params.toString();

//     const newUrl = queryString ? `/designs?${queryString}` : "/designs";

//     window.history.replaceState({}, "", newUrl);

//     window.dispatchEvent(
//       new CustomEvent("hoopHeartSearch", {
//         detail: "",
//       }),
//     );
//   };

//   /*
//    * Dark mode.
//    */
//   useEffect(() => {
//     localStorage.setItem("darkMode", darkMode);

//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [darkMode]);

//   /*
//    * Close account dropdown when clicking outside.
//    */
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (accountRef.current && !accountRef.current.contains(event.target)) {
//         setAccountOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   /*
//    * Load cart whenever logged-in user changes.
//    */
//   useEffect(() => {
//     if (isLoggedIn && user?.id) {
//       loadCart?.(user.id);
//     }
//   }, [isLoggedIn, user?.id, loadCart]);

//   const handleLogout = () => {
//     setAccountOpen(false);

//     /*
//      * Clear search before logging out.
//      */
//     setSearchText("");

//     window.dispatchEvent(
//       new CustomEvent("hoopHeartSearch", {
//         detail: "",
//       }),
//     );

//     logout();

//     navigate("/login");
//   };

//   const cartCount = Array.isArray(cart)
//     ? cart.reduce((total, item) => total + Number(item?.quantity || 1), 0)
//     : 0;

//   return (
//     <nav className="w-full bg-white dark:bg-[#111827] border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-50 transition-colors duration-300">
//       <div className="w-full px-4 md:px-6 lg:px-8">
//         <div className="min-h-[70px] flex items-center gap-4">
//           {/* LOGO */}
//           <div className="flex-shrink-0">
//             <Link
//               to="/"
//               aria-label="Go to Hoop&Heart Home"
//               className="flex items-center gap-2 hover:opacity-90 transition-opacity"
//             >
//               <img
//                 src="/src/components/navcomponents/logo.png"
//                 alt="Hoop&Heart logo"
//                 className="w-12 h-12 object-contain"
//               />

//               <span className="text-2xl font-bold text-blue-600 tracking-wide">
//                 Hoop&Heart
//               </span>
//             </Link>
//           </div>

//           {/* SEARCH */}
//           <div className="flex-1 flex justify-center">
//             <div className="compact-search-area w-full max-w-[600px]">
//               {showSearch && (
//                 <form
//                   onSubmit={handleSearchSubmit}
//                   className="compact-search relative"
//                 >
//                   <FaSearch className="compact-search-icon" />

//                   <input
//                     type="text"
//                     value={searchText}
//                     onChange={handleLiveSearch}
//                     placeholder="Search for Products, Brands and More"
//                     className="compact-search-input"
//                     autoComplete="off"
//                     spellCheck="false"
//                   />

//                   {searchText && (
//                     <button
//                       type="button"
//                       onClick={handleClearSearch}
//                       aria-label="Clear search"
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white text-lg"
//                     >
//                       ×
//                     </button>
//                   )}
//                 </form>
//               )}
//             </div>
//           </div>

//           {/* NAVIGATION */}
//           <div className="flex items-center gap-4 flex-shrink-0">
//             {/* HOME */}
//             <Link
//               to="/"
//               className="flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//             >
//               <FaHome />
//               <span className="hidden lg:inline">Home</span>
//             </Link>

//             {/* DESIGNS */}
//             <Link
//               to="/designs"
//               className="flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//             >
//               <FaBookOpen />
//               <span className="hidden lg:inline">Designs</span>
//             </Link>

//             {/* CART */}
//             {isNormalUser && (
//               <Link
//                 to="/cart"
//                 className="relative flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//               >
//                 <FaShoppingCart />

//                 <span className="hidden lg:inline">Cart</span>

//                 {cartCount > 0 && (
//                   <span className="absolute -top-3 -right-3 min-w-[19px] h-[19px] px-1 rounded-full bg-red-500 text-white text-[11px] flex items-center justify-center font-semibold">
//                     {cartCount}
//                   </span>
//                 )}
//               </Link>
//             )}

//             {/* LOGIN */}
//             {!isLoggedIn && (
//               <Link
//                 to="/login"
//                 className="flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//               >
//                 <FaSignInAlt />

//                 <span className="hidden lg:inline">Login</span>
//               </Link>
//             )}

//             {/* SIGNUP */}
//             {!isLoggedIn && (
//               <Link
//                 to="/signup"
//                 className="flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//               >
//                 <FaUserPlus />

//                 <span className="hidden lg:inline">Signup</span>
//               </Link>
//             )}

//             {/* ADMIN LINKS */}
//             {isAdmin && (
//               <>
//                 <Link
//                   to="/add-course"
//                   className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//                 >
//                   <span className="hidden lg:inline">Add Product</span>
//                 </Link>

//                 <Link
//                   to="/admin-reviews"
//                   className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//                 >
//                   <span className="hidden lg:inline">Reviews</span>
//                 </Link>
//               </>
//             )}

//             {/* ACCOUNT */}
//             {isLoggedIn && (
//               <div ref={accountRef} className="relative">
//                 <button
//                   type="button"
//                   onClick={() => setAccountOpen((prev) => !prev)}
//                   className="flex items-center gap-1 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//                 >
//                   <FaUserCircle />

//                   <span className="hidden lg:inline max-w-[100px] truncate">
//                     {user?.name || "Account"}
//                   </span>

//                   <FaChevronDown
//                     className={`text-xs transition-transform ${
//                       accountOpen ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>

//                 {accountOpen && (
//                   <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl overflow-hidden">
//                     {/* ACCOUNT HEADER */}
//                     <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
//                       <div className="flex items-center gap-3">
//                         <FaUserCircle className="text-3xl text-blue-600" />

//                         <div className="min-w-0">
//                           <p className="font-semibold text-gray-800 dark:text-white truncate">
//                             {user?.name || "User"}
//                           </p>

//                           <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
//                             {user?.email || ""}
//                           </p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* ACCOUNT */}
//                     {!isAdmin && (
//                       <>
//                         <Link
//                           to="/account"
//                           onClick={() => setAccountOpen(false)}
//                           className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
//                         >
//                           <FaUser />
//                           My Profile
//                         </Link>

//                         <Link
//                           to="/account"
//                           onClick={() => setAccountOpen(false)}
//                           className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
//                         >
//                           <FaClipboardList />
//                           My Orders
//                         </Link>

//                         <Link
//                           to="/account"
//                           onClick={() => setAccountOpen(false)}
//                           className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
//                         >
//                           <FaMapMarkerAlt />
//                           Manage Addresses
//                         </Link>

//                         <Link
//                           to="/wishlist"
//                           onClick={() => setAccountOpen(false)}
//                           className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
//                         >
//                           <FaHeart />
//                           My Wishlist
//                         </Link>

//                         <Link
//                           to="/account"
//                           onClick={() => setAccountOpen(false)}
//                           className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
//                         >
//                           <FaHeadset />
//                           Help & Support
//                         </Link>
//                       </>
//                     )}

//                     {/* DARK MODE */}
//                     <button
//                       type="button"
//                       onClick={() => setDarkMode((prev) => !prev)}
//                       className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
//                     >
//                       {darkMode ? <FaSun /> : <FaMoon />}

//                       {darkMode ? "Light Mode" : "Dark Mode"}
//                     </button>

//                     {/* LOGOUT */}
//                     <button
//                       type="button"
//                       onClick={handleLogout}
//                       className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 border-t border-gray-200 dark:border-gray-700"
//                     >
//                       <FaSignOutAlt />
//                       Logout
//                     </button>
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* THEME TOGGLE FOR LOGGED OUT USERS */}
//             {!isLoggedIn && (
//               <button
//                 type="button"
//                 onClick={() => setDarkMode((prev) => !prev)}
//                 aria-label={
//                   darkMode ? "Switch to light mode" : "Switch to dark mode"
//                 }
//                 className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//               >
//                 {darkMode ? <FaSun /> : <FaMoon />}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useContext, useEffect, useRef, useState } from "react";

// import { Link, useLocation, useNavigate } from "react-router-dom";

// import { Auth } from "../../context/AuthContext";
// import { CartContext } from "../../context/CartContext";
// import Logo from "./Logo";

// import {
//   FaHome,
//   FaBookOpen,
//   FaShoppingCart,
//   FaSignInAlt,
//   FaUserPlus,
//   FaSignOutAlt,
//   FaUserCircle,
//   FaSun,
//   FaMoon,
//   FaUser,
//   FaClipboardList,
//   FaMapMarkerAlt,
//   FaHeart,
//   FaHeadset,
//   FaChevronDown,
//   FaSearch,
// } from "react-icons/fa";

// const NavContainer = () => {
//   const { user, logout } = useContext(Auth);
//   const { cart, loadCart } = useContext(CartContext);

//   const navigate = useNavigate();
//   const location = useLocation();

//   const accountRef = useRef(null);

//   // ==========================================================
//   // DARK MODE
//   // ==========================================================

//   const [darkMode, setDarkMode] = useState(() => {
//     return localStorage.getItem("darkMode") === "true";
//   });

//   // ==========================================================
//   // ACCOUNT DROPDOWN
//   // ==========================================================

//   const [accountOpen, setAccountOpen] = useState(false);

//   // ==========================================================
//   // SEARCH
//   // ==========================================================

//   const [searchText, setSearchText] = useState(() => {
//     const params = new URLSearchParams(window.location.search);

//     return params.get("search") || "";
//   });

//   // ==========================================================
//   // USER
//   // ==========================================================

//   const isLoggedIn = user && Object.keys(user).length > 0;

//   const userRole = String(user?.role || "").toLowerCase();

//   const isAdmin = isLoggedIn && userRole === "admin";

//   const isNormalUser = isLoggedIn && !isAdmin;

//   const displayName = user?.name || user?.username || user?.email || "Account";

//   // ==========================================================
//   // SEARCH ONLY ON DESIGNS PAGE
//   // ==========================================================

//   const showSearch = location.pathname === "/designs";

//   // ==========================================================
//   // DARK MODE
//   // ==========================================================

//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");

//       localStorage.setItem("darkMode", "true");
//     } else {
//       document.documentElement.classList.remove("dark");

//       localStorage.setItem("darkMode", "false");
//     }
//   }, [darkMode]);

//   // ==========================================================
//   // CART UPDATE
//   // ==========================================================

//   useEffect(() => {
//     loadCart();

//     const updateCart = () => {
//       loadCart();
//     };

//     window.addEventListener("cartUpdated", updateCart);

//     return () => {
//       window.removeEventListener("cartUpdated", updateCart);
//     };
//   }, [loadCart]);

//   // ==========================================================
//   // CLOSE ACCOUNT DROPDOWN
//   // ==========================================================

//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (accountRef.current && !accountRef.current.contains(event.target)) {
//         setAccountOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleOutsideClick);

//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//     };
//   }, []);

//   // ==========================================================
//   // SEARCH URL SYNC
//   // ==========================================================

//   useEffect(() => {
//     if (location.pathname === "/designs") {
//       const params = new URLSearchParams(location.search);

//       setSearchText(params.get("search") || "");
//     } else {
//       setSearchText("");
//     }
//   }, [location.pathname, location.search]);

//   // ==========================================================
//   // LIVE SEARCH
//   // ==========================================================

//   const handleLiveSearch = (event) => {
//     const value = event.target.value;

//     setSearchText(value);

//     const params = new URLSearchParams(window.location.search);

//     if (value.trim()) {
//       params.set("search", value);
//     } else {
//       params.delete("search");
//     }

//     // Keep category if one is selected
//     const queryString = params.toString();

//     const newUrl = queryString ? `/designs?${queryString}` : "/designs";

//     window.history.replaceState({}, "", newUrl);

//     window.dispatchEvent(
//       new CustomEvent("hoopHeartSearch", {
//         detail: value,
//       }),
//     );
//   };

//   // ==========================================================
//   // CLEAR SEARCH
//   // ==========================================================

//   const handleClearSearch = () => {
//     setSearchText("");

//     const params = new URLSearchParams(window.location.search);

//     params.delete("search");

//     const queryString = params.toString();

//     const newUrl = queryString ? `/designs?${queryString}` : "/designs";

//     window.history.replaceState({}, "", newUrl);

//     window.dispatchEvent(
//       new CustomEvent("hoopHeartSearch", {
//         detail: "",
//       }),
//     );
//   };

//   // ==========================================================
//   // LOGOUT
//   // ==========================================================

//   const handleLogout = () => {
//     logout();

//     setAccountOpen(false);
//     setSearchText("");

//     window.dispatchEvent(new Event("cartUpdated"));

//     navigate("/");
//   };

//   return (
//     <>
//       {/* ====================================================
//           FIXED NAVBAR STYLES
//       ==================================================== */}

//       <style>
//         {`
//           .hoop-navbar {
//             position: fixed;
//             top: 0;
//             left: 0;
//             right: 0;

//             width: 100%;
//             height: 72px;

//             display: flex;
//             align-items: center;

//             gap: 22px;

//             padding: 8px 22px;

//             background: #111827;

//             border-bottom:
//               1px solid #334155;

//             box-sizing: border-box;

//             z-index: 9999;
//           }

//           .hoop-navbar-left {
//             flex-shrink: 0;

//             display: flex;
//             align-items: center;
//           }

//           .hoop-navbar-middle {
//             flex: 1;

//             min-width: 220px;

//             display: flex;
//             justify-content: center;
//           }

//           /* ==================================================
//              SEARCH BAR
//           ================================================== */

//           .hoop-search {
//             width: min(560px, 100%);

//             height: 44px;

//             display: flex;
//             align-items: center;

//             background: #ffffff;

//             border:
//               2px solid #2563eb;

//             border-radius: 10px;

//             overflow: hidden;

//             box-sizing: border-box;

//             transition: 0.2s ease;
//           }

//           .hoop-search:focus-within {
//             border-color: #1677ff;

//             box-shadow:
//               0 0 0 3px
//               rgba(37, 99, 235, 0.18);
//           }

//           .hoop-search-icon {
//             margin-left: 14px;

//             flex-shrink: 0;

//             color: #64748b;

//             font-size: 17px;
//           }

//           .hoop-search-input {
//             width: 100%;

//             height: 100%;

//             border: none;

//             outline: none;

//             padding:
//               0 12px;

//             background:
//               transparent;

//             color: #1f2937;

//             font-size: 15px;
//           }

//           .hoop-search-input::placeholder {
//             color: #64748b;
//           }

//           .hoop-search-clear {
//             width: 42px;

//             height: 100%;

//             border: none;

//             background: transparent;

//             color: #64748b;

//             font-size: 24px;

//             cursor: pointer;

//             flex-shrink: 0;
//           }

//           .hoop-search-clear:hover {
//             color: #111827;
//           }

//           /* ==================================================
//              RIGHT NAV
//           ================================================== */

//           .hoop-navbar-right {
//             display: flex;

//             align-items: center;

//             gap: 3px;

//             flex-shrink: 0;
//           }

//           .hoop-nav-link,
//           .hoop-account-button {
//             height: 42px;

//             display: flex;

//             align-items: center;

//             gap: 7px;

//             padding:
//               0 11px;

//             border: none;

//             border-radius: 8px;

//             background:
//               transparent;

//             color: #f8fafc;

//             text-decoration: none;

//             font-size: 15px;

//             cursor: pointer;

//             white-space: nowrap;

//             transition:
//               background 0.2s ease;
//           }

//           .hoop-nav-link:hover,
//           .hoop-account-button:hover {
//             background:
//               #263653;
//           }

//           /* ==================================================
//              CART
//           ================================================== */

//           .hoop-cart {
//             position: relative;
//           }

//           .hoop-cart-count {
//             position: absolute;

//             top: 2px;

//             right: 1px;

//             min-width: 17px;

//             height: 17px;

//             padding:
//               0 4px;

//             border-radius: 20px;

//             display: flex;

//             align-items: center;

//             justify-content: center;

//             background: #ef4444;

//             color: white;

//             font-size: 10px;

//             font-weight: 700;
//           }

//           /* ==================================================
//              ACCOUNT
//           ================================================== */

//           .hoop-account-wrapper {
//             position: relative;
//           }

//           .hoop-account-arrow {
//             transition:
//               transform 0.2s ease;
//           }

//           .hoop-account-arrow.open {
//             transform:
//               rotate(180deg);
//           }

//           .hoop-account-dropdown {
//             position: absolute;

//             right: 0;

//             top:
//               calc(100% + 8px);

//             width: 315px;

//             background:
//               #1f2937;

//             border:
//               1px solid #3b4d68;

//             border-radius: 10px;

//             overflow: hidden;

//             box-shadow:
//               0 18px 40px
//               rgba(0, 0, 0, 0.38);

//             z-index: 10000;
//           }

//           .hoop-account-header {
//             padding:
//               17px 20px;

//             border-bottom:
//               1px solid #3b4d68;
//           }

//           .hoop-account-header-name {
//             color: white;

//             font-size: 17px;

//             font-weight: 700;
//           }

//           .hoop-account-header-email {
//             margin-top: 3px;

//             color: #9ca3af;

//             font-size: 13px;
//           }

//           .hoop-account-item {
//             width: 100%;

//             min-height: 52px;

//             display: flex;

//             align-items: center;

//             gap: 15px;

//             padding:
//               0 20px;

//             color: #e5e7eb;

//             text-decoration: none;

//             background:
//               transparent;

//             border: none;

//             cursor: pointer;

//             font-size: 15px;

//             text-align: left;

//             box-sizing: border-box;

//             transition:
//               background 0.2s ease;
//           }

//           .hoop-account-item:hover {
//             background:
//               #263653;
//           }

//           .hoop-account-item svg {
//             width: 18px;

//             flex-shrink: 0;

//             color: #e5e7eb;
//           }

//           .hoop-account-divider {
//             height: 1px;

//             background:
//               #3b4d68;
//           }

//           .hoop-logout {
//             color: #ef4444;
//           }

//           .hoop-logout svg {
//             color: #ef4444;
//           }

//           /* ==================================================
//              THEME SWITCH
//           ================================================== */

//           .hoop-theme {
//             width: 58px;

//             height: 30px;

//             margin-left: 5px;

//             border:
//               1px solid #3b5b92;

//             border-radius: 20px;

//             background:
//               #1e293b;

//             display: flex;

//             align-items: center;

//             justify-content:
//               space-between;

//             padding:
//               3px 7px;

//             position: relative;

//             cursor: pointer;

//             flex-shrink: 0;
//           }

//           .hoop-theme svg {
//             font-size: 13px;

//             z-index: 2;
//           }

//           .hoop-theme-sun {
//             color: #facc15;
//           }

//           .hoop-theme-moon {
//             color: #93c5fd;
//           }

//           .hoop-theme-circle {
//             position: absolute;

//             width: 24px;

//             height: 24px;

//             left: 3px;

//             top: 2px;

//             border-radius: 50%;

//             background:
//               #ffffff;

//             transition:
//               transform 0.25s ease;
//           }

//           .hoop-theme-circle.dark {
//             transform:
//               translateX(27px);
//           }

//           /* ==================================================
//              RESPONSIVE
//           ================================================== */

//           @media (max-width: 1100px) {
//             .hoop-navbar {
//               gap: 12px;

//               padding:
//                 8px 12px;
//             }

//             .hoop-search {
//               width: 420px;
//             }
//           }

//           @media (max-width: 850px) {
//             .hoop-navbar {
//               height: 72px;

//               gap: 8px;

//               padding:
//                 8px 10px;
//             }

//             .hoop-navbar-middle {
//               min-width: 150px;
//             }

//             .hoop-search {
//               height: 42px;
//             }
//           }

//           @media (max-width: 650px) {
//             .hoop-navbar {
//               gap: 4px;

//               padding:
//                 8px;
//             }

//             .hoop-nav-link span,
//             .hoop-account-button span {
//               display: none;
//             }

//             .hoop-nav-link,
//             .hoop-account-button {
//               padding:
//                 0 7px;
//             }

//             .hoop-theme {
//               width: 50px;
//             }

//             .hoop-theme-circle.dark {
//               transform:
//                 translateX(19px);
//             }

//             .hoop-account-dropdown {
//               right: -5px;

//               width:
//                 min(315px, calc(100vw - 16px));
//             }
//           }
//         `}
//       </style>

//       {/* ====================================================
//           NAVBAR
//       ==================================================== */}

//       <nav className="hoop-navbar">
//         {/* LOGO */}

//         <div className="hoop-navbar-left">
//           <Logo />
//         </div>

//         {/* SEARCH */}

//         <div className="hoop-navbar-middle">
//           {showSearch && (
//             <div className="hoop-search">
//               <FaSearch className="hoop-search-icon" />

//               <input
//                 type="text"
//                 value={searchText}
//                 onChange={handleLiveSearch}
//                 placeholder="Search for Products, Brands and More"
//                 className="hoop-search-input"
//                 autoComplete="off"
//                 spellCheck="false"
//               />

//               {searchText && (
//                 <button
//                   type="button"
//                   className="hoop-search-clear"
//                   onClick={handleClearSearch}
//                   aria-label="Clear search"
//                 >
//                   ×
//                 </button>
//               )}
//             </div>
//           )}
//         </div>

//         {/* RIGHT SIDE */}

//         <div className="hoop-navbar-right">
//           {/* HOME */}

//           <Link to="/" className="hoop-nav-link">
//             <FaHome />
//             <span>Home</span>
//           </Link>

//           {/* DESIGNS */}

//           <Link to="/designs" className="hoop-nav-link">
//             <FaBookOpen />
//             <span>Designs</span>
//           </Link>

//           {/* ADMIN */}

//           {isAdmin && (
//             <Link to="/add" className="hoop-nav-link">
//               Add Product
//             </Link>
//           )}

//           {/* CART */}

//           {isNormalUser && (
//             <Link to="/cart" className="hoop-nav-link hoop-cart">
//               <FaShoppingCart />

//               <span>Cart</span>

//               {cart.length > 0 && (
//                 <span className="hoop-cart-count">{cart.length}</span>
//               )}
//             </Link>
//           )}

//           {/* =================================================
//               ACCOUNT
//           ================================================= */}

//           {isLoggedIn ? (
//             <div className="hoop-account-wrapper" ref={accountRef}>
//               <button
//                 type="button"
//                 className="hoop-account-button"
//                 onClick={() => setAccountOpen((value) => !value)}
//               >
//                 <FaUserCircle />

//                 <span>{displayName}</span>

//                 <FaChevronDown
//                   className={
//                     accountOpen
//                       ? "hoop-account-arrow open"
//                       : "hoop-account-arrow"
//                   }
//                 />
//               </button>

//               {accountOpen && (
//                 <div className="hoop-account-dropdown">
//                   {/* USER */}

//                   <div className="hoop-account-header">
//                     <div className="hoop-account-header-name">
//                       {displayName}
//                     </div>

//                     <div className="hoop-account-header-email">
//                       {user?.email || "user@gmail.com"}
//                     </div>
//                   </div>

//                   {/* PROFILE */}

//                   <Link
//                     to="/profile"
//                     className="hoop-account-item"
//                     onClick={() => setAccountOpen(false)}
//                   >
//                     <FaUser />

//                     <span>My Profile</span>
//                   </Link>

//                   {/* ORDERS */}

//                   {isNormalUser && (
//                     <Link
//                       to="/orders"
//                       className="hoop-account-item"
//                       onClick={() => setAccountOpen(false)}
//                     >
//                       <FaClipboardList />

//                       <span>My Orders</span>
//                     </Link>
//                   )}

//                   {/* =================================================
//                       MANAGE ADDRESSES
//                       CORRECT ROUTE: /saved-address
//                   ================================================= */}

//                   {isNormalUser && (
//                     <Link
//                       to="/saved-address"
//                       className="hoop-account-item"
//                       onClick={() => setAccountOpen(false)}
//                     >
//                       <FaMapMarkerAlt />

//                       <span>Manage Addresses</span>
//                     </Link>
//                   )}

//                   {/* =================================================
//                       WISHLIST
//                   ================================================= */}

//                   {isNormalUser && (
//                     <Link
//                       to="/wishlist"
//                       className="hoop-account-item"
//                       onClick={() => setAccountOpen(false)}
//                     >
//                       <FaHeart />

//                       <span>My Wishlist</span>
//                     </Link>
//                   )}

//                   {/* =================================================
//                       HELP & SUPPORT
//                       CORRECT ROUTE: /customer-care
//                   ================================================= */}

//                   {isNormalUser && (
//                     <Link
//                       to="/customer-care"
//                       className="hoop-account-item"
//                       onClick={() => setAccountOpen(false)}
//                     >
//                       <FaHeadset />

//                       <span>Help & Support</span>
//                     </Link>
//                   )}

//                   {/* THEME */}

//                   <button
//                     type="button"
//                     className="hoop-account-item"
//                     onClick={() => setDarkMode((value) => !value)}
//                   >
//                     {darkMode ? <FaSun /> : <FaMoon />}

//                     <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
//                   </button>

//                   {/* DIVIDER */}

//                   <div className="hoop-account-divider" />

//                   {/* LOGOUT */}

//                   <button
//                     type="button"
//                     className="hoop-account-item hoop-logout"
//                     onClick={handleLogout}
//                   >
//                     <FaSignOutAlt />

//                     <span>Logout</span>
//                   </button>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <>
//               {/* LOGIN */}

//               <Link to="/login" className="hoop-nav-link">
//                 <FaSignInAlt />

//                 <span>Login</span>
//               </Link>

//               {/* SIGN UP */}

//               <Link to="/signup" className="hoop-nav-link">
//                 <FaUserPlus />

//                 <span>Sign Up</span>
//               </Link>
//             </>
//           )}

//           {/* =================================================
//               THEME TOGGLE
//           ================================================= */}

//           <button
//             type="button"
//             className="hoop-theme"
//             onClick={() => setDarkMode((value) => !value)}
//             title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
//             aria-label="Toggle theme"
//           >
//             <FaSun className="hoop-theme-sun" />

//             <FaMoon className="hoop-theme-moon" />

//             <span
//               className={
//                 darkMode ? "hoop-theme-circle dark" : "hoop-theme-circle"
//               }
//             />
//           </button>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default NavContainer;

// import React, { useContext, useEffect, useRef, useState } from "react";

// import { Link, useLocation } from "react-router-dom";

// import { Auth } from "../../context/AuthContext";
// import { CartContext } from "../../context/CartContext";
// import Logo from "./Logo";

// import {
//   FaHome,
//   FaBookOpen,
//   FaShoppingCart,
//   FaSignInAlt,
//   FaUserPlus,
//   FaSignOutAlt,
//   FaUserCircle,
//   FaSun,
//   FaMoon,
//   FaUser,
//   FaClipboardList,
//   FaMapMarkerAlt,
//   FaHeart,
//   FaHeadset,
//   FaChevronDown,
//   FaSearch,
// } from "react-icons/fa";

// const NavContainer = () => {
//   const { user, logout } = useContext(Auth);
//   const { cart, loadCart } = useContext(CartContext);

//   const location = useLocation();

//   const accountRef = useRef(null);

//   const [darkMode, setDarkMode] = useState(() => {
//     return localStorage.getItem("darkMode") === "true";
//   });

//   const [accountOpen, setAccountOpen] = useState(false);

//   const [searchText, setSearchText] = useState(() => {
//     const params = new URLSearchParams(window.location.search);

//     return params.get("search") || "";
//   });

//   // ==========================================================
//   // USER
//   // ==========================================================

//   const isLoggedIn = user && Object.keys(user).length > 0;

//   const userRole = String(user?.role || "").toLowerCase();

//   const isAdmin = isLoggedIn && userRole === "admin";

//   const isNormalUser = isLoggedIn && !isAdmin;

//   const displayName = user?.name || user?.username || user?.email || "Account";

//   // ==========================================================
//   // SEARCH ONLY ON DESIGNS
//   // ==========================================================

//   const showSearch = location.pathname === "/designs";

//   // ==========================================================
//   // DARK MODE
//   // ==========================================================

//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");

//       localStorage.setItem("darkMode", "true");
//     } else {
//       document.documentElement.classList.remove("dark");

//       localStorage.setItem("darkMode", "false");
//     }
//   }, [darkMode]);

//   // ==========================================================
//   // CART
//   // ==========================================================

//   useEffect(() => {
//     loadCart();

//     const updateCart = () => {
//       loadCart();
//     };

//     window.addEventListener("cartUpdated", updateCart);

//     return () => {
//       window.removeEventListener("cartUpdated", updateCart);
//     };
//   }, [loadCart]);

//   // ==========================================================
//   // CLOSE ACCOUNT DROPDOWN
//   // ==========================================================

//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (accountRef.current && !accountRef.current.contains(event.target)) {
//         setAccountOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleOutsideClick);

//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//     };
//   }, []);

//   // ==========================================================
//   // SEARCH URL SYNC
//   // ==========================================================

//   useEffect(() => {
//     if (location.pathname === "/designs") {
//       const params = new URLSearchParams(location.search);

//       setSearchText(params.get("search") || "");
//     } else {
//       setSearchText("");
//     }
//   }, [location.pathname, location.search]);

//   // ==========================================================
//   // LIVE SEARCH
//   // ==========================================================

//   const handleLiveSearch = (event) => {
//     const value = event.target.value;

//     setSearchText(value);

//     const params = new URLSearchParams(window.location.search);

//     if (value.trim()) {
//       params.set("search", value);
//     } else {
//       params.delete("search");
//     }

//     const queryString = params.toString();

//     const newUrl = queryString ? `/designs?${queryString}` : "/designs";

//     window.history.replaceState({}, "", newUrl);

//     window.dispatchEvent(
//       new CustomEvent("hoopHeartSearch", {
//         detail: value,
//       }),
//     );
//   };

//   // ==========================================================
//   // CLEAR SEARCH
//   // ==========================================================

//   const handleClearSearch = () => {
//     setSearchText("");

//     const params = new URLSearchParams(window.location.search);

//     params.delete("search");

//     const queryString = params.toString();

//     const newUrl = queryString ? `/designs?${queryString}` : "/designs";

//     window.history.replaceState({}, "", newUrl);

//     window.dispatchEvent(
//       new CustomEvent("hoopHeartSearch", {
//         detail: "",
//       }),
//     );
//   };

//   // ==========================================================
//   // LOGOUT
//   // ==========================================================

//   const handleLogout = () => {
//     logout();

//     setAccountOpen(false);
//     setSearchText("");

//     window.dispatchEvent(new Event("cartUpdated"));

//     window.location.href = "/";
//   };

//   return (
//     <>
//       <style>{`

//         /* ==================================================
//            FIXED NAVBAR
//         ================================================== */

//         .hoop-navbar {
//           position: fixed !important;

//           top: 0 !important;
//           left: 0 !important;
//           right: 0 !important;

//           width: 100% !important;

//           height: 72px;

//           z-index: 999999 !important;

//           display: flex;

//           align-items: center;

//           gap: 22px;

//           padding: 8px 22px;

//           box-sizing: border-box;

//           background: #111827;

//           border-bottom:
//             1px solid #334155;

//           box-shadow:
//             0 3px 12px
//             rgba(0,0,0,0.25);

//           pointer-events: auto !important;
//         }

//         /* ==================================================
//            LOGO
//         ================================================== */

//         .hoop-navbar-left {
//           flex-shrink: 0;

//           display: flex;

//           align-items: center;

//           pointer-events: auto !important;
//         }

//         /* ==================================================
//            SEARCH
//         ================================================== */

//         .hoop-navbar-middle {
//           flex: 1;

//           min-width: 220px;

//           display: flex;

//           justify-content: center;

//           align-items: center;

//           pointer-events: auto !important;
//         }

//         .hoop-search {
//           width: min(560px, 100%);

//           height: 44px;

//           display: flex;

//           align-items: center;

//           background: #ffffff;

//           border:
//             2px solid #2563eb;

//           border-radius: 10px;

//           overflow: hidden;

//           box-sizing: border-box;
//         }

//         .hoop-search-icon {
//           margin-left: 14px;

//           color: #64748b;

//           font-size: 17px;

//           flex-shrink: 0;
//         }

//         .hoop-search-input {
//           width: 100%;

//           height: 100%;

//           border: none;

//           outline: none;

//           padding: 0 12px;

//           background: transparent;

//           color: #1f2937;

//           font-size: 15px;
//         }

//         .hoop-search-input::placeholder {
//           color: #64748b;
//         }

//         .hoop-search-clear {
//           width: 42px;

//           height: 100%;

//           border: none;

//           background: transparent;

//           color: #64748b;

//           font-size: 24px;

//           cursor: pointer;
//         }

//         /* ==================================================
//            RIGHT SIDE
//         ================================================== */

//         .hoop-navbar-right {
//           display: flex;

//           align-items: center;

//           gap: 3px;

//           flex-shrink: 0;

//           pointer-events: auto !important;
//         }

//         /* ==================================================
//            NAV LINK
//         ================================================== */

//         .hoop-nav-link {
//           height: 42px;

//           display: flex;

//           align-items: center;

//           gap: 7px;

//           padding: 0 11px;

//           border: none;

//           border-radius: 8px;

//           background: transparent;

//           color: #f8fafc;

//           text-decoration: none;

//           font-size: 15px;

//           cursor: pointer;

//           white-space: nowrap;

//           pointer-events: auto !important;

//           transition:
//             background 0.2s ease;
//         }

//         .hoop-nav-link:hover {
//           background: #263653;
//         }

//         /* ==================================================
//            CART
//         ================================================== */

//         .hoop-cart {
//           position: relative;
//         }

//         .hoop-cart-count {
//           position: absolute;

//           top: 1px;

//           right: 1px;

//           min-width: 17px;

//           height: 17px;

//           display: flex;

//           align-items: center;

//           justify-content: center;

//           padding: 0 4px;

//           border-radius: 20px;

//           background: #ef4444;

//           color: white;

//           font-size: 10px;

//           font-weight: 700;
//         }

//         /* ==================================================
//            ACCOUNT
//         ================================================== */

//         .hoop-account-wrapper {
//           position: relative;

//           pointer-events: auto !important;
//         }

//         .hoop-account-button {
//           height: 42px;

//           display: flex;

//           align-items: center;

//           gap: 7px;

//           padding: 0 11px;

//           border: none;

//           border-radius: 8px;

//           background: transparent;

//           color: #f8fafc;

//           font-size: 15px;

//           cursor: pointer;

//           pointer-events: auto !important;
//         }

//         .hoop-account-button:hover {
//           background: #263653;
//         }

//         .hoop-account-arrow {
//           transition:
//             transform 0.2s ease;
//         }

//         .hoop-account-arrow.open {
//           transform:
//             rotate(180deg);
//         }

//         /* ==================================================
//            ACCOUNT DROPDOWN
//         ================================================== */

//         .hoop-account-dropdown {
//           position: absolute;

//           right: 0;

//           top:
//             calc(100% + 8px);

//           width: 315px;

//           background: #1f2937;

//           border:
//             1px solid #3b4d68;

//           border-radius: 10px;

//           overflow: hidden;

//           box-shadow:
//             0 18px 40px
//             rgba(0,0,0,0.38);

//           z-index: 1000000 !important;

//           pointer-events: auto !important;
//         }

//         .hoop-account-header {
//           padding: 17px 20px;

//           border-bottom:
//             1px solid #3b4d68;
//         }

//         .hoop-account-header-name {
//           color: white;

//           font-size: 17px;

//           font-weight: 700;
//         }

//         .hoop-account-header-email {
//           margin-top: 3px;

//           color: #9ca3af;

//           font-size: 13px;
//         }

//         .hoop-account-item {
//           width: 100%;

//           min-height: 52px;

//           display: flex;

//           align-items: center;

//           gap: 15px;

//           padding: 0 20px;

//           color: #e5e7eb;

//           background: transparent;

//           border: none;

//           text-decoration: none;

//           cursor: pointer;

//           font-size: 15px;

//           text-align: left;

//           box-sizing: border-box;
//         }

//         .hoop-account-item:hover {
//           background: #263653;
//         }

//         .hoop-account-divider {
//           height: 1px;

//           background: #3b4d68;
//         }

//         .hoop-logout {
//           color: #ef4444;
//         }

//         /* ==================================================
//            THEME
//         ================================================== */

//         .hoop-theme {
//           width: 58px;

//           height: 30px;

//           margin-left: 5px;

//           border:
//             1px solid #3b5b92;

//           border-radius: 20px;

//           background: #1e293b;

//           display: flex;

//           align-items: center;

//           justify-content: space-between;

//           padding: 3px 7px;

//           position: relative;

//           cursor: pointer;

//           flex-shrink: 0;

//           pointer-events: auto !important;
//         }

//         .hoop-theme svg {
//           font-size: 13px;

//           z-index: 2;
//         }

//         .hoop-theme-sun {
//           color: #facc15;
//         }

//         .hoop-theme-moon {
//           color: #93c5fd;
//         }

//         .hoop-theme-circle {
//           position: absolute;

//           width: 24px;

//           height: 24px;

//           left: 3px;

//           top: 2px;

//           border-radius: 50%;

//           background: white;

//           transition:
//             transform 0.25s ease;
//         }

//         .hoop-theme-circle.dark {
//           transform:
//             translateX(27px);
//         }

//         /* ==================================================
//            MOBILE
//         ================================================== */

//         @media (max-width: 850px) {

//           .hoop-navbar {
//             gap: 8px;
//           }

//           .hoop-search {
//             width: 320px;
//           }

//         }

//         @media (max-width: 650px) {

//           .hoop-navbar {
//             height: 64px;

//             padding: 8px;

//             gap: 4px;
//           }

//           .hoop-nav-link span,
//           .hoop-account-button span {
//             display: none;
//           }

//           .hoop-nav-link,
//           .hoop-account-button {
//             padding: 0 7px;
//           }

//           .hoop-search {
//             height: 40px;
//           }

//           .hoop-theme {
//             width: 50px;
//           }

//           .hoop-theme-circle.dark {
//             transform:
//               translateX(19px);
//           }

//         }

//       `}</style>

//       {/* ==================================================
//           NAVBAR
//       ================================================== */}

//       <nav className="hoop-navbar">
//         {/* LOGO */}

//         <div className="hoop-navbar-left">
//           <Link to="/" onClick={() => setAccountOpen(false)}>
//             <Logo />
//           </Link>
//         </div>

//         {/* SEARCH */}

//         <div className="hoop-navbar-middle">
//           {showSearch && (
//             <div className="hoop-search">
//               <FaSearch className="hoop-search-icon" />

//               <input
//                 type="text"
//                 value={searchText}
//                 onChange={handleLiveSearch}
//                 placeholder="Search for Products, Brands and More"
//                 className="hoop-search-input"
//                 autoComplete="off"
//                 spellCheck="false"
//               />

//               {searchText && (
//                 <button
//                   type="button"
//                   className="hoop-search-clear"
//                   onClick={handleClearSearch}
//                 >
//                   ×
//                 </button>
//               )}
//             </div>
//           )}
//         </div>

//         {/* ==================================================
//             NAVIGATION
//         ================================================== */}

//         <div className="hoop-navbar-right">
//           {/* HOME */}

//           <Link
//             to="/"
//             className="hoop-nav-link"
//             onClick={() => setAccountOpen(false)}
//           >
//             <FaHome />

//             <span>Home</span>
//           </Link>

//           {/* DESIGNS */}

//           <Link
//             to="/designs"
//             className="hoop-nav-link"
//             onClick={() => setAccountOpen(false)}
//           >
//             <FaBookOpen />

//             <span>Designs</span>
//           </Link>

//           {/* ADMIN */}

//           {isAdmin && (
//             <Link
//               to="/add"
//               className="hoop-nav-link"
//               onClick={() => setAccountOpen(false)}
//             >
//               Add Product
//             </Link>
//           )}

//           {/* CART */}

//           {isNormalUser && (
//             <Link
//               to="/cart"
//               className="hoop-nav-link hoop-cart"
//               onClick={() => setAccountOpen(false)}
//             >
//               <FaShoppingCart />

//               <span>Cart</span>

//               {cart.length > 0 && (
//                 <span className="hoop-cart-count">{cart.length}</span>
//               )}
//             </Link>
//           )}

//           {/* ==================================================
//               LOGGED OUT
//           ================================================== */}

//           {!isLoggedIn && (
//             <>
//               <Link to="/login" className="hoop-nav-link">
//                 <FaSignInAlt />

//                 <span>Login</span>
//               </Link>

//               <Link to="/signup" className="hoop-nav-link">
//                 <FaUserPlus />

//                 <span>Sign Up</span>
//               </Link>
//             </>
//           )}

//           {/* ==================================================
//               LOGGED IN
//           ================================================== */}

//           {isLoggedIn && (
//             <div className="hoop-account-wrapper" ref={accountRef}>
//               <button
//                 type="button"
//                 className="hoop-account-button"
//                 onClick={() => setAccountOpen((value) => !value)}
//               >
//                 <FaUserCircle />

//                 <span>{displayName}</span>

//                 <FaChevronDown
//                   className={
//                     accountOpen
//                       ? "hoop-account-arrow open"
//                       : "hoop-account-arrow"
//                   }
//                 />
//               </button>

//               {accountOpen && (
//                 <div className="hoop-account-dropdown">
//                   {/* USER */}

//                   <div className="hoop-account-header">
//                     <div className="hoop-account-header-name">
//                       {displayName}
//                     </div>

//                     <div className="hoop-account-header-email">
//                       {user?.email || "user@gmail.com"}
//                     </div>
//                   </div>

//                   {/* PROFILE */}

//                   <Link
//                     to="/profile"
//                     className="hoop-account-item"
//                     onClick={() => setAccountOpen(false)}
//                   >
//                     <FaUser />

//                     <span>My Profile</span>
//                   </Link>

//                   {/* ORDERS */}

//                   {isNormalUser && (
//                     <Link
//                       to="/orders"
//                       className="hoop-account-item"
//                       onClick={() => setAccountOpen(false)}
//                     >
//                       <FaClipboardList />

//                       <span>My Orders</span>
//                     </Link>
//                   )}

//                   {/* MANAGE ADDRESSES */}

//                   {isNormalUser && (
//                     <Link
//                       to="/saved-address"
//                       className="hoop-account-item"
//                       onClick={() => setAccountOpen(false)}
//                     >
//                       <FaMapMarkerAlt />

//                       <span>Manage Addresses</span>
//                     </Link>
//                   )}

//                   {/* WISHLIST */}

//                   {isNormalUser && (
//                     <Link
//                       to="/wishlist"
//                       className="hoop-account-item"
//                       onClick={() => setAccountOpen(false)}
//                     >
//                       <FaHeart />

//                       <span>My Wishlist</span>
//                     </Link>
//                   )}

//                   {/* HELP */}

//                   {isNormalUser && (
//                     <Link
//                       to="/customer-care"
//                       className="hoop-account-item"
//                       onClick={() => setAccountOpen(false)}
//                     >
//                       <FaHeadset />

//                       <span>Help & Support</span>
//                     </Link>
//                   )}

//                   {/* THEME */}

//                   <button
//                     type="button"
//                     className="hoop-account-item"
//                     onClick={() => setDarkMode((value) => !value)}
//                   >
//                     {darkMode ? <FaSun /> : <FaMoon />}

//                     <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
//                   </button>

//                   <div className="hoop-account-divider" />

//                   {/* LOGOUT */}

//                   <button
//                     type="button"
//                     className="hoop-account-item hoop-logout"
//                     onClick={handleLogout}
//                   >
//                     <FaSignOutAlt />

//                     <span>Logout</span>
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* THEME */}

//           <button
//             type="button"
//             className="hoop-theme"
//             onClick={() => setDarkMode((value) => !value)}
//             title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
//           >
//             <FaSun className="hoop-theme-sun" />

//             <FaMoon className="hoop-theme-moon" />

//             <span
//               className={
//                 darkMode ? "hoop-theme-circle dark" : "hoop-theme-circle"
//               }
//             />
//           </button>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default NavContainer;

import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { Auth } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";
import Logo from "./Logo";

import {
  FaHome,
  FaBookOpen,
  FaShoppingCart,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
  FaUserCircle,
  FaSun,
  FaMoon,
  FaUser,
  FaClipboardList,
  FaMapMarkerAlt,
  FaHeart,
  FaHeadset,
  FaChevronDown,
  FaSearch,
} from "react-icons/fa";

const NavContainer = () => {
  const { user, logout } = useContext(Auth);
  const { cart, loadCart } = useContext(CartContext);

  const location = useLocation();
  const navigate = useNavigate();

  const accountRef = useRef(null);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const [accountOpen, setAccountOpen] = useState(false);

  const [searchText, setSearchText] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("search") || "";
  });

  // ==========================================================
  // USER
  // ==========================================================

  const isLoggedIn = user && Object.keys(user).length > 0;

  const userRole = String(user?.role || "").toLowerCase();

  const isAdmin = isLoggedIn && userRole === "admin";

  const isNormalUser = isLoggedIn && !isAdmin;

  const displayName = user?.name || user?.username || user?.email || "Account";

  // ==========================================================
  // SEARCH
  // ==========================================================

  const showSearch = location.pathname === "/designs";

  // ==========================================================
  // DARK MODE
  // ==========================================================

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
  }, [darkMode]);

  // ==========================================================
  // CART
  // ==========================================================

  useEffect(() => {
    loadCart();

    const updateCart = () => {
      loadCart();
    };

    window.addEventListener("cartUpdated", updateCart);

    return () => {
      window.removeEventListener("cartUpdated", updateCart);
    };
  }, [loadCart]);

  // ==========================================================
  // CLOSE ACCOUNT DROPDOWN
  // ==========================================================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // ==========================================================
  // SEARCH URL SYNC
  // ==========================================================

  useEffect(() => {
    if (location.pathname === "/designs") {
      const params = new URLSearchParams(location.search);
      setSearchText(params.get("search") || "");
    } else {
      setSearchText("");
    }
  }, [location.pathname, location.search]);

  // ==========================================================
  // LIVE SEARCH
  // ==========================================================

  const handleLiveSearch = (event) => {
    const value = event.target.value;

    setSearchText(value);

    const params = new URLSearchParams(window.location.search);

    if (value.trim()) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    const queryString = params.toString();

    const newUrl = queryString ? `/designs?${queryString}` : "/designs";

    window.history.replaceState({}, "", newUrl);

    window.dispatchEvent(
      new CustomEvent("hoopHeartSearch", {
        detail: value,
      }),
    );
  };

  // ==========================================================
  // CLEAR SEARCH
  // ==========================================================

  const handleClearSearch = () => {
    setSearchText("");

    const params = new URLSearchParams(window.location.search);

    params.delete("search");

    const queryString = params.toString();

    const newUrl = queryString ? `/designs?${queryString}` : "/designs";

    window.history.replaceState({}, "", newUrl);

    window.dispatchEvent(
      new CustomEvent("hoopHeartSearch", {
        detail: "",
      }),
    );
  };

  // ==========================================================
  // LOGOUT
  // ==========================================================

  const handleLogout = () => {
    logout();

    setAccountOpen(false);
    setSearchText("");

    window.dispatchEvent(new Event("cartUpdated"));

    // Show toast BEFORE navigation
    toast.success("Logged out successfully");

    // React navigation - DON'T use window.location.href
    navigate("/");
  };

  return (
    <>
      <style>{`

        /* ==================================================
           FIXED NAVBAR
        ================================================== */

        .hoop-navbar {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;

          width: 100% !important;
          height: 72px;

          z-index: 999999 !important;

          display: flex;
          align-items: center;

          gap: 22px;
          padding: 8px 22px;

          box-sizing: border-box;

          background: #111827;

          border-bottom: 1px solid #334155;

          box-shadow:
            0 3px 12px
            rgba(0,0,0,0.25);

          pointer-events: auto !important;
        }

        /* ==================================================
           LOGO
        ================================================== */

        .hoop-navbar-left {
          flex-shrink: 0;

          display: flex;
          align-items: center;

          pointer-events: auto !important;
        }

        /* ==================================================
           SEARCH
        ================================================== */

        .hoop-navbar-middle {
          flex: 1;
          min-width: 220px;

          display: flex;
          justify-content: center;
          align-items: center;

          pointer-events: auto !important;
        }

        .hoop-search {
          width: min(560px, 100%);
          height: 44px;

          display: flex;
          align-items: center;

          background: #ffffff;

          border:
            2px solid #2563eb;

          border-radius: 10px;

          overflow: hidden;
          box-sizing: border-box;
        }

        .hoop-search-icon {
          margin-left: 14px;
          color: #64748b;
          font-size: 17px;
          flex-shrink: 0;
        }

        .hoop-search-input {
          width: 100%;
          height: 100%;

          border: none;
          outline: none;

          padding: 0 12px;

          background: transparent;
          color: #1f2937;

          font-size: 15px;
        }

        .hoop-search-input::placeholder {
          color: #64748b;
        }

        .hoop-search-clear {
          width: 42px;
          height: 100%;

          border: none;
          background: transparent;

          color: #64748b;

          font-size: 24px;

          cursor: pointer;
        }

        /* ==================================================
           RIGHT SIDE
        ================================================== */

        .hoop-navbar-right {
          display: flex;
          align-items: center;

          gap: 3px;
          flex-shrink: 0;

          pointer-events: auto !important;
        }

        /* ==================================================
           NAV LINK
        ================================================== */

        .hoop-nav-link {
          height: 42px;

          display: flex;
          align-items: center;

          gap: 7px;
          padding: 0 11px;

          border: none;
          border-radius: 8px;

          background: transparent;

          color: #f8fafc;

          text-decoration: none;
          font-size: 15px;

          cursor: pointer;
          white-space: nowrap;

          transition: background 0.2s ease;
        }

        .hoop-nav-link:hover {
          background: #263653;
        }

        /* ==================================================
           CART
        ================================================== */

        .hoop-cart {
          position: relative;
        }

        .hoop-cart-count {
          position: absolute;

          top: 1px;
          right: 1px;

          min-width: 17px;
          height: 17px;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 0 4px;

          border-radius: 20px;

          background: #ef4444;
          color: white;

          font-size: 10px;
          font-weight: 700;
        }

        /* ==================================================
           ACCOUNT
        ================================================== */

        .hoop-account-wrapper {
          position: relative;
          pointer-events: auto !important;
        }

        .hoop-account-button {
          height: 42px;

          display: flex;
          align-items: center;

          gap: 7px;
          padding: 0 11px;

          border: none;
          border-radius: 8px;

          background: transparent;

          color: #f8fafc;

          font-size: 15px;
          cursor: pointer;

          pointer-events: auto !important;
        }

        .hoop-account-button:hover {
          background: #263653;
        }

        .hoop-account-arrow {
          transition: transform 0.2s ease;
        }

        .hoop-account-arrow.open {
          transform: rotate(180deg);
        }

        /* ==================================================
           ACCOUNT DROPDOWN
        ================================================== */

        .hoop-account-dropdown {
          position: absolute;

          right: 0;
          top: calc(100% + 8px);

          width: 315px;

          background: #1f2937;

          border:
            1px solid #3b4d68;

          border-radius: 10px;

          overflow: hidden;

          box-shadow:
            0 18px 40px
            rgba(0,0,0,0.38);

          z-index: 1000000 !important;

          pointer-events: auto !important;
        }

        .hoop-account-header {
          padding: 17px 20px;

          border-bottom:
            1px solid #3b4d68;
        }

        .hoop-account-header-name {
          color: white;

          font-size: 17px;
          font-weight: 700;
        }

        .hoop-account-header-email {
          margin-top: 3px;

          color: #9ca3af;

          font-size: 13px;
        }

        .hoop-account-item {
          width: 100%;
          min-height: 52px;

          display: flex;
          align-items: center;

          gap: 15px;
          padding: 0 20px;

          color: #e5e7eb;

          background: transparent;
          border: none;

          text-decoration: none;

          cursor: pointer;

          font-size: 15px;
          text-align: left;

          box-sizing: border-box;
        }

        .hoop-account-item:hover {
          background: #263653;
        }

        .hoop-account-divider {
          height: 1px;
          background: #3b4d68;
        }

        .hoop-logout {
          color: #ef4444;
        }

        /* ==================================================
           THEME
        ================================================== */

        .hoop-theme {
          width: 58px;
          height: 30px;

          margin-left: 5px;

          border:
            1px solid #3b5b92;

          border-radius: 20px;

          background: #1e293b;

          display: flex;
          align-items: center;
          justify-content: space-between;

          padding: 3px 7px;

          position: relative;

          cursor: pointer;

          flex-shrink: 0;

          pointer-events: auto !important;
        }

        .hoop-theme svg {
          font-size: 13px;
          z-index: 2;
        }

        .hoop-theme-sun {
          color: #facc15;
        }

        .hoop-theme-moon {
          color: #93c5fd;
        }

        .hoop-theme-circle {
          position: absolute;

          width: 24px;
          height: 24px;

          left: 3px;
          top: 2px;

          border-radius: 50%;

          background: white;

          transition:
            transform 0.25s ease;
        }

        .hoop-theme-circle.dark {
          transform: translateX(27px);
        }

        /* ==================================================
           MOBILE
        ================================================== */

        @media (max-width: 850px) {
          .hoop-navbar {
            gap: 8px;
          }

          .hoop-search {
            width: 320px;
          }
        }

        @media (max-width: 650px) {
          .hoop-navbar {
            height: 64px;
            padding: 8px;
            gap: 4px;
          }

          .hoop-nav-link span,
          .hoop-account-button span {
            display: none;
          }

          .hoop-nav-link,
          .hoop-account-button {
            padding: 0 7px;
          }

          .hoop-search {
            height: 40px;
          }

          .hoop-theme {
            width: 50px;
          }

          .hoop-theme-circle.dark {
            transform: translateX(19px);
          }
        }

      `}</style>

      <nav className="hoop-navbar">
        {/* LOGO */}

        <div className="hoop-navbar-left">
          <Link to="/" onClick={() => setAccountOpen(false)}>
            <Logo />
          </Link>
        </div>

        {/* SEARCH */}

        <div className="hoop-navbar-middle">
          {showSearch && (
            <div className="hoop-search">
              <FaSearch className="hoop-search-icon" />

              <input
                type="text"
                value={searchText}
                onChange={handleLiveSearch}
                placeholder="Search for Products, Brands and More"
                className="hoop-search-input"
                autoComplete="off"
                spellCheck="false"
              />

              {searchText && (
                <button
                  type="button"
                  className="hoop-search-clear"
                  onClick={handleClearSearch}
                >
                  ×
                </button>
              )}
            </div>
          )}
        </div>

        {/* NAVIGATION */}

        <div className="hoop-navbar-right">
          {/* HOME */}

          <Link
            to="/"
            className="hoop-nav-link"
            onClick={() => setAccountOpen(false)}
          >
            <FaHome />
            <span>Home</span>
          </Link>

          {/* DESIGNS */}

          <Link
            to="/designs"
            className="hoop-nav-link"
            onClick={() => setAccountOpen(false)}
          >
            <FaBookOpen />
            <span>Designs</span>
          </Link>

          {/* ADMIN */}

          {isAdmin && (
            <Link
              to="/add"
              className="hoop-nav-link"
              onClick={() => setAccountOpen(false)}
            >
              Add Product
            </Link>
          )}

          {/* CART */}

          {isNormalUser && (
            <Link
              to="/cart"
              className="hoop-nav-link hoop-cart"
              onClick={() => setAccountOpen(false)}
            >
              <FaShoppingCart />
              <span>Cart</span>

              {cart.length > 0 && (
                <span className="hoop-cart-count">{cart.length}</span>
              )}
            </Link>
          )}

          {/* LOGGED OUT */}

          {!isLoggedIn && (
            <>
              <Link to="/login" className="hoop-nav-link">
                <FaSignInAlt />
                <span>Login</span>
              </Link>

              <Link to="/signup" className="hoop-nav-link">
                <FaUserPlus />
                <span>Sign Up</span>
              </Link>
            </>
          )}

          {/* LOGGED IN */}

          {isLoggedIn && (
            <div className="hoop-account-wrapper" ref={accountRef}>
              <button
                type="button"
                className="hoop-account-button"
                onClick={() => setAccountOpen((value) => !value)}
              >
                <FaUserCircle />

                <span>{displayName}</span>

                <FaChevronDown
                  className={
                    accountOpen
                      ? "hoop-account-arrow open"
                      : "hoop-account-arrow"
                  }
                />
              </button>

              {accountOpen && (
                <div className="hoop-account-dropdown">
                  <div className="hoop-account-header">
                    <div className="hoop-account-header-name">
                      {displayName}
                    </div>

                    <div className="hoop-account-header-email">
                      {user?.email || "user@gmail.com"}
                    </div>
                  </div>

                  {/* PROFILE */}

                  <Link
                    to="/profile"
                    className="hoop-account-item"
                    onClick={() => setAccountOpen(false)}
                  >
                    <FaUser />
                    <span>My Profile</span>
                  </Link>

                  {/* ORDERS */}

                  {isNormalUser && (
                    <Link
                      to="/orders"
                      className="hoop-account-item"
                      onClick={() => setAccountOpen(false)}
                    >
                      <FaClipboardList />
                      <span>My Orders</span>
                    </Link>
                  )}

                  {/* ADDRESSES */}

                  {isNormalUser && (
                    <Link
                      to="/saved-address"
                      className="hoop-account-item"
                      onClick={() => setAccountOpen(false)}
                    >
                      <FaMapMarkerAlt />
                      <span>Manage Addresses</span>
                    </Link>
                  )}

                  {/* WISHLIST */}

                  {isNormalUser && (
                    <Link
                      to="/wishlist"
                      className="hoop-account-item"
                      onClick={() => setAccountOpen(false)}
                    >
                      <FaHeart />
                      <span>My Wishlist</span>
                    </Link>
                  )}

                  {/* HELP */}

                  {isNormalUser && (
                    <Link
                      to="/customer-care"
                      className="hoop-account-item"
                      onClick={() => setAccountOpen(false)}
                    >
                      <FaHeadset />
                      <span>Help & Support</span>
                    </Link>
                  )}

                  {/* THEME */}

                  <button
                    type="button"
                    className="hoop-account-item"
                    onClick={() => setDarkMode((value) => !value)}
                  >
                    {darkMode ? <FaSun /> : <FaMoon />}

                    <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
                  </button>

                  <div className="hoop-account-divider" />

                  {/* LOGOUT */}

                  <button
                    type="button"
                    className="hoop-account-item hoop-logout"
                    onClick={handleLogout}
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* THEME */}

          <button
            type="button"
            className="hoop-theme"
            onClick={() => setDarkMode((value) => !value)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <FaSun className="hoop-theme-sun" />

            <FaMoon className="hoop-theme-moon" />

            <span
              className={
                darkMode ? "hoop-theme-circle dark" : "hoop-theme-circle"
              }
            />
          </button>
        </div>
      </nav>
    </>
  );
};

export default NavContainer;
