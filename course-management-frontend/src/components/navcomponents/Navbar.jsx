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

//   const [searchText, setSearchText] = useState("");

//   // =========================================================
//   // LOGIN STATUS
//   // =========================================================

//   const isLoggedIn = user && Object.keys(user).length > 0;

//   // =========================================================
//   // ROLE
//   // =========================================================

//   const userRole = String(user?.role || "").toLowerCase();

//   const isAdmin = isLoggedIn && userRole === "admin";

//   const isNormalUser = isLoggedIn && !isAdmin;

//   // =========================================================
//   // SEARCH
//   // ONLY NORMAL USER + DESIGNS PAGE
//   // =========================================================

//   const showSearch = isNormalUser && location.pathname === "/designs";

//   // =========================================================
//   // DARK MODE
//   // =========================================================

//   useEffect(() => {
//     if (darkMode) {
//       document.documentElement.classList.add("dark");

//       localStorage.setItem("darkMode", "true");
//     } else {
//       document.documentElement.classList.remove("dark");

//       localStorage.setItem("darkMode", "false");
//     }
//   }, [darkMode]);

//   // =========================================================
//   // CART
//   // =========================================================

//   useEffect(() => {
//     loadCart();

//     const update = () => {
//       loadCart();
//     };

//     window.addEventListener("cartUpdated", update);

//     return () => {
//       window.removeEventListener("cartUpdated", update);
//     };
//   }, []);

//   // =========================================================
//   // CLOSE ACCOUNT DROPDOWN
//   // =========================================================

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

//   // =========================================================
//   // SEARCH
//   // =========================================================

//   const handleSearch = (e) => {
//     e.preventDefault();

//     const value = searchText.trim();

//     if (!value) {
//       navigate("/designs");
//       return;
//     }

//     navigate(`/designs?search=${encodeURIComponent(value)}`);
//   };

//   // =========================================================
//   // LOGOUT
//   // =========================================================

//   const handleLogout = () => {
//     logout();

//     setAccountOpen(false);
//     setSearchText("");

//     window.dispatchEvent(new Event("cartUpdated"));

//     navigate("/");
//   };

//   // =========================================================
//   // DISPLAY NAME
//   // =========================================================

//   const displayName = user?.name || user?.username || user?.email || "Account";

//   return (
//     <>
//       {/* =====================================================
//           INTEGRATED CSS
//       ===================================================== */}

//       <style>
//         {`

//           /* =================================================
//              MAIN NAVBAR
//           ================================================= */

//           .compact-navbar {
//             flex: 1;

//             min-width: 0;

//             height: 64px;

//             display: grid;

//             /*
//               First column = middle/search area
//               Second column = right navigation
//             */

//             grid-template-columns:
//               minmax(350px, 1fr)
//               auto;

//             align-items: center;

//             column-gap: 24px;

//             margin-left: 28px;

//             background: transparent;

//             border: none;

//             box-shadow: none;
//           }

//           /* =================================================
//              MIDDLE SEARCH AREA
//           ================================================= */

//           .compact-search-area {
//             min-width: 0;

//             width: 100%;

//             display: flex;

//             justify-content: center;

//             align-items: center;
//           }

//           /* =================================================
//              SEARCH BAR
//           ================================================= */

//           .compact-search {
//             width: 500px;

//             max-width: 100%;

//             height: 44px;

//             display: flex;

//             align-items: center;

//             background: #ffffff;

//             border: 2px solid #2585ff;

//             border-radius: 13px;

//             overflow: hidden;

//             box-sizing: border-box;

//             box-shadow:
//               0 2px 8px
//               rgba(37, 133, 255, 0.08);

//             transition:
//               border-color 0.2s ease,
//               box-shadow 0.2s ease;
//           }

//           .compact-search:focus-within {
//             border-color: #1677ff;

//             box-shadow:
//               0 0 0 3px
//               rgba(37, 133, 255, 0.10);
//           }

//           .compact-search-icon {
//             flex-shrink: 0;

//             margin-left: 15px;

//             color: #6b7280;

//             font-size: 18px;
//           }

//           .compact-search-input {
//             width: 100%;

//             height: 100%;

//             padding:
//               0 14px 0 11px;

//             border: none;

//             outline: none;

//             background: transparent;

//             color: #374151;

//             font-size: 15px;

//             font-family: inherit;

//             box-sizing: border-box;
//           }

//           .compact-search-input::placeholder {
//             color: #6b7280;

//             opacity: 1;
//           }

//           .compact-search-input:focus {
//             outline: none;

//             border: none;

//             box-shadow: none;
//           }

//           /* =================================================
//              RIGHT NAVIGATION GROUP
//           ================================================= */

//           .compact-navbar-right {
//             height: 48px;

//             display: flex;

//             align-items: center;

//             justify-content: flex-end;

//             gap: 4px;

//             padding: 4px 6px;

//             background: #172033;

//             border: 1px solid #3b5b92;

//             border-radius: 12px;

//             box-sizing: border-box;

//             white-space: nowrap;

//             flex-shrink: 0;
//           }

//           /* =================================================
//              LIGHT MODE RIGHT GROUP
//           ================================================= */

//           html:not(.dark)
//           .compact-navbar-right {
//             background: #f8faff;

//             border-color: #c8d8f2;

//             box-shadow:
//               0 2px 8px
//               rgba(50, 80, 130, 0.08);
//           }

//           /* =================================================
//              NAV LINKS
//           ================================================= */

//           .compact-navbar .navbar-link {
//             height: 38px;

//             display: flex;

//             align-items: center;

//             gap: 8px;

//             padding: 0 14px;

//             border-radius: 8px;

//             text-decoration: none;

//             transition:
//               background-color 0.18s ease,
//               transform 0.12s ease;
//           }

//           /* =================================================
//              DARK HOVER
//           ================================================= */

//           html.dark
//           .compact-navbar
//           .navbar-link:hover {
//             background: #263653;
//           }

//           html.dark
//           .compact-navbar
//           .navbar-link:active {
//             background: #2d4164;

//             transform: scale(0.98);
//           }

//           /* =================================================
//              LIGHT HOVER
//           ================================================= */

//           html:not(.dark)
//           .compact-navbar
//           .navbar-link:hover {
//             background: #e8effc;
//           }

//           html:not(.dark)
//           .compact-navbar
//           .navbar-link:active {
//             background: #dbe7fa;

//             transform: scale(0.98);
//           }

//           /* =================================================
//              SIGN UP
//           ================================================= */

//           .compact-navbar .navbar-signup {
//             height: 38px;

//             display: flex;

//             align-items: center;

//             gap: 8px;

//             padding: 0 14px;

//             border-radius: 8px;

//             text-decoration: none;

//             transition:
//               background-color 0.18s ease,
//               transform 0.12s ease;
//           }

//           html.dark
//           .compact-navbar
//           .navbar-signup:hover {
//             background: #263653;
//           }

//           html:not(.dark)
//           .compact-navbar
//           .navbar-signup:hover {
//             background: #e8effc;
//           }

//           .compact-navbar
//           .navbar-signup:active {
//             transform: scale(0.98);
//           }

//           /* =================================================
//              ADD PRODUCT
//           ================================================= */

//           .compact-navbar
//           .navbar-add-product {
//             height: 38px;

//             display: flex;

//             align-items: center;

//             padding: 0 14px;

//             border-radius: 8px;

//             transition:
//               background-color 0.18s ease,
//               transform 0.12s ease;
//           }

//           html.dark
//           .compact-navbar
//           .navbar-add-product:hover {
//             background: #263653;
//           }

//           html:not(.dark)
//           .compact-navbar
//           .navbar-add-product:hover {
//             background: #e8effc;
//           }

//           /* =================================================
//              ACCOUNT BUTTON
//           ================================================= */

//           .compact-navbar
//           .account-button {
//             height: 38px;

//             display: flex;

//             align-items: center;

//             gap: 7px;

//             padding: 0 12px;

//             border-radius: 8px;

//             transition:
//               background-color 0.18s ease,
//               transform 0.12s ease;
//           }

//           html.dark
//           .compact-navbar
//           .account-button:hover {
//             background: #263653;
//           }

//           html:not(.dark)
//           .compact-navbar
//           .account-button:hover {
//             background: #e8effc;
//           }

//           .compact-navbar
//           .account-button:active {
//             transform: scale(0.98);
//           }

//           /* =================================================
//              CART
//           ================================================= */

//           .compact-navbar
//           .navbar-cart-link {
//             position: relative;
//           }

//           /* =================================================
//              THEME
//           ================================================= */

//           .compact-navbar
//           .theme-toggle {
//             margin-left: 4px;
//           }

//           /* =================================================
//              DARK SEARCH
//           ================================================= */

//           html.dark
//           .compact-search {
//             background: #ffffff;

//             border-color: #3b82f6;
//           }

//           html.dark
//           .compact-search-input {
//             color: #172033;
//           }

//           html.dark
//           .compact-search-icon {
//             color: #6b7280;
//           }

//           /* =================================================
//              RESPONSIVE
//           ================================================= */

//           @media (max-width: 1200px) {

//             .compact-navbar {
//               grid-template-columns:
//                 minmax(280px, 1fr)
//                 auto;

//               column-gap: 14px;

//               margin-left: 18px;
//             }

//             .compact-search {
//               width: 440px;
//             }

//             .compact-navbar-right {
//               gap: 2px;
//             }

//             .compact-navbar .navbar-link,
//             .compact-navbar .navbar-signup,
//             .compact-navbar .account-button {
//               padding-left: 9px;
//               padding-right: 9px;
//             }

//           }

//           @media (max-width: 950px) {

//             .compact-navbar {
//               grid-template-columns:
//                 minmax(220px, 1fr)
//                 auto;

//               column-gap: 10px;
//             }

//             .compact-search {
//               width: 360px;
//             }

//             .compact-navbar-right {
//               height: 46px;
//             }

//           }

//           @media (max-width: 750px) {

//             .compact-navbar {
//               grid-template-columns: 1fr;

//               height: auto;

//               min-height: 60px;

//               margin-left: 10px;

//               padding: 8px 0;
//             }

//             .compact-navbar-right {
//               justify-content: flex-end;

//               height: 44px;
//             }

//             .compact-search-area {
//               order: 2;
//             }

//             .compact-navbar-right {
//               order: 1;
//             }

//             .compact-search {
//               width:
//                 calc(100vw - 30px);

//               max-width: 500px;
//             }

//           }

//         `}
//       </style>

//       {/* =====================================================
//           NAVBAR
//       ===================================================== */}

//       <nav className="compact-navbar">
//         {/* ===================================================
//             MIDDLE SEARCH AREA

//             ONLY NORMAL USER + DESIGNS PAGE
//         =================================================== */}

//         <div className="compact-search-area">
//           {showSearch && (
//             <form onSubmit={handleSearch} className="compact-search">
//               <FaSearch className="compact-search-icon" />

//               <input
//                 type="text"
//                 value={searchText}
//                 onChange={(e) => setSearchText(e.target.value)}
//                 placeholder="Search for Products, Brands and More"
//                 className="compact-search-input"
//               />
//             </form>
//           )}
//         </div>

//         {/* ===================================================
//             RIGHT NAVIGATION
//         =================================================== */}

//         <div className="compact-navbar-right">
//           {/* HOME */}

//           <Link to="/" className="navbar-link">
//             <FaHome />

//             <span>Home</span>
//           </Link>

//           {/* DESIGNS */}

//           <Link to="/designs" className="navbar-link">
//             <FaBookOpen />

//             <span>Designs</span>
//           </Link>

//           {/* ADMIN ONLY */}

//           {isAdmin && (
//             <Link to="/add" className="navbar-add-product">
//               Add Product
//             </Link>
//           )}

//           {/* USER CART */}

//           {isNormalUser && (
//             <Link to="/cart" className="navbar-link navbar-cart-link">
//               <FaShoppingCart />

//               <span>Cart</span>

//               {cart.length > 0 && (
//                 <span className="cart-count">{cart.length}</span>
//               )}
//             </Link>
//           )}

//           {/* =================================================
//               ACCOUNT
//           ================================================= */}

//           {isLoggedIn ? (
//             <div className="account-menu-wrapper" ref={accountRef}>
//               <button
//                 type="button"
//                 className="account-button"
//                 onClick={() => setAccountOpen(!accountOpen)}
//               >
//                 <FaUserCircle />

//                 <span>{displayName}</span>

//                 <FaChevronDown
//                   className={
//                     accountOpen
//                       ? "account-arrow account-arrow-open"
//                       : "account-arrow"
//                   }
//                 />
//               </button>

//               {/* ACCOUNT DROPDOWN */}

//               {accountOpen && (
//                 <div className="account-dropdown">
//                   <div className="account-dropdown-title">Your Account</div>

//                   {/* PROFILE */}

//                   <Link
//                     to="/profile"
//                     onClick={() => setAccountOpen(false)}
//                     className="account-dropdown-item"
//                   >
//                     <FaUser />

//                     <span>My Profile</span>
//                   </Link>

//                   {/* USER OPTIONS */}

//                   {isNormalUser && (
//                     <>
//                       <Link
//                         to="/orders"
//                         onClick={() => setAccountOpen(false)}
//                         className="account-dropdown-item"
//                       >
//                         <FaClipboardList />

//                         <span>Order Details</span>
//                       </Link>

//                       <Link
//                         to="/saved-address"
//                         onClick={() => setAccountOpen(false)}
//                         className="account-dropdown-item"
//                       >
//                         <FaMapMarkerAlt />

//                         <span>Saved Address</span>
//                       </Link>

//                       <Link
//                         to="/wishlist"
//                         onClick={() => setAccountOpen(false)}
//                         className="account-dropdown-item"
//                       >
//                         <FaHeart />

//                         <span>Wishlist</span>
//                       </Link>

//                       <Link
//                         to="/customer-care"
//                         onClick={() => setAccountOpen(false)}
//                         className="account-dropdown-item"
//                       >
//                         <FaHeadset />

//                         <span>Customer Care</span>
//                       </Link>
//                     </>
//                   )}

//                   <div className="account-dropdown-divider"></div>

//                   {/* LOGOUT */}

//                   <button
//                     type="button"
//                     onClick={handleLogout}
//                     className="account-dropdown-item account-logout"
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

//               <Link to="/login" className="navbar-link">
//                 <FaSignInAlt />

//                 <span>Login</span>
//               </Link>

//               {/* SIGN UP */}

//               <Link to="/signup" className="navbar-signup">
//                 <FaUserPlus />

//                 <span>Sign Up</span>
//               </Link>
//             </>
//           )}

//           {/* =================================================
//               DARK / LIGHT
//           ================================================= */}

//           <button
//             type="button"
//             onClick={() => setDarkMode(!darkMode)}
//             className={
//               darkMode ? "theme-toggle theme-dark" : "theme-toggle theme-light"
//             }
//             title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
//           >
//             <FaSun
//               className={darkMode ? "theme-sun inactive" : "theme-sun active"}
//             />

//             <FaMoon
//               className={darkMode ? "theme-moon active" : "theme-moon inactive"}
//             />

//             <span
//               className={
//                 darkMode ? "theme-circle theme-circle-dark" : "theme-circle"
//               }
//             />
//           </button>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Navbar;

export const Orders = () => {
  const { user } = useContext(Auth);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = String(user?.id || user?.email || user?.username || "");

  const email = String(user?.email || "")
    .trim()
    .toLowerCase();

  const formatINR = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const formatDate = (value) => {
    if (!value) return "Date unavailable";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/orders");

        const allOrders = Array.isArray(response.data) ? response.data : [];

        // Show orders belonging to the logged-in customer.
        const myOrders = allOrders.filter((order) => {
          const savedUserId = String(order.userId || "");

          const savedEmail = String(order.customerEmail || order.email || "")
            .trim()
            .toLowerCase();

          return (
            (userId && savedUserId && savedUserId === userId) ||
            (email && savedEmail && savedEmail === email)
          );
        });

        myOrders.sort((a, b) => {
          const dateA = new Date(a.createdAt || a.date || 0).getTime();

          const dateB = new Date(b.createdAt || b.date || 0).getTime();

          return dateB - dateA;
        });

        if (active) {
          setOrders(myOrders);
        }
      } catch (err) {
        console.error("Unable to load orders:", err);

        if (active) {
          setError(
            "Unable to load your orders. Check JSON Server and db.json.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadOrders();

    return () => {
      active = false;
    };
  }, [userId, email]);

  const getItems = (order) => {
    if (Array.isArray(order.items)) return order.items;
    if (Array.isArray(order.products)) return order.products;
    return [];
  };

  const getTotal = (order) =>
    Number(order.total ?? order.amount ?? order.totalAmount ?? 0);

  const getItemName = (item) =>
    item.name || item.c_name || item.productName || "Hoop&Heart Product";

  const getItemPrice = (item) =>
    Number(item.unitPrice ?? item.c_price ?? item.price ?? 0);

  const getQuantity = (item) =>
    Math.max(1, Number(item.quantity ?? item.qty ?? 1));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold mb-6"
        >
          <FaArrowLeft />
          Back
        </button>

        <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Order Details
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            View your orders, products and payment details.
          </p>

          {loading && (
            <div className="py-16 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                Loading your orders...
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
              <p>{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-white font-semibold"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && orders.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📦</div>

              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                No orders found
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Your orders will appear here after they are saved.
              </p>

              <button
                type="button"
                onClick={() => navigate("/designs")}
                className="mt-5 rounded-lg bg-blue-600 hover:bg-blue-700 px-5 py-3 text-white font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          )}

          {!loading && !error && orders.length > 0 && (
            <div className="mt-6 space-y-6">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                {orders.length} order
                {orders.length !== 1 ? "s" : ""} found
              </p>

              {orders.map((order, index) => {
                const items = getItems(order);

                const orderReference =
                  order.orderId || order.id || `Order ${index + 1}`;

                const paymentMethod = order.paymentMethod || "Not specified";

                const paymentStatus = order.paymentStatus || "Pending";

                const orderStatus =
                  order.orderStatus || order.status || "Placed";

                return (
                  <article
                    key={order.id ?? order.orderId ?? index}
                    className="overflow-hidden rounded-xl border border-gray-200 dark:border-[#33476b]"
                  >
                    <div className="flex flex-col gap-4 bg-blue-50 dark:bg-[#1d2b43] p-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Order reference
                        </p>

                        <p className="mt-1 font-bold text-gray-900 dark:text-white break-all">
                          {orderReference}
                        </p>

                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                          {formatDate(order.createdAt || order.date)}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Total amount
                        </p>

                        <p className="mt-1 text-2xl font-extrabold text-blue-700 dark:text-blue-400">
                          {formatINR(getTotal(order))}
                        </p>

                        <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                          {orderStatus}
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                        Ordered Products
                      </h3>

                      {items.length === 0 ? (
                        <p className="text-sm text-gray-500">
                          Product details are not available for this order.
                        </p>
                      ) : (
                        <div className="space-y-4">
                          {items.map((item, itemIndex) => {
                            const image =
                              item.image || item.c_img || item.imageUrl || "";

                            const quantity = getQuantity(item);

                            return (
                              <div
                                key={item.id ?? item.productId ?? itemIndex}
                                className="flex gap-4 border-b border-gray-100 dark:border-[#33476b] pb-4 last:border-0 last:pb-0"
                              >
                                {image ? (
                                  <img
                                    src={image}
                                    alt={getItemName(item)}
                                    className="h-20 w-20 rounded-lg object-cover border border-gray-200 dark:border-[#33476b]"
                                  />
                                ) : (
                                  <div className="h-20 w-20 rounded-lg bg-gray-100 dark:bg-[#111827] flex items-center justify-center text-2xl">
                                    📦
                                  </div>
                                )}

                                <div className="flex-1 min-w-0">
                                  <p className="font-semibold text-gray-900 dark:text-white">
                                    {getItemName(item)}
                                  </p>

                                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Quantity: {quantity}
                                  </p>

                                  <p className="mt-2 font-bold text-gray-900 dark:text-white">
                                    {formatINR(getItemPrice(item) * quantity)}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="mt-5 grid gap-4 border-t border-gray-200 dark:border-[#33476b] pt-5 sm:grid-cols-2">
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Payment method
                          </p>

                          <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                            {paymentMethod}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Payment status
                          </p>

                          <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                            {paymentStatus}
                          </p>
                        </div>
                      </div>

                      {order.address && (
                        <div className="mt-5 rounded-lg bg-gray-50 dark:bg-[#111827] p-4">
                          <p className="font-semibold text-gray-900 dark:text-white">
                            Delivery Address
                          </p>

                          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                            {typeof order.address === "string"
                              ? order.address
                              : [
                                  order.address.name,
                                  order.address.fullAddress ||
                                    order.address.address,
                                  order.address.pincode,
                                  order.address.phone,
                                ]
                                  .filter(Boolean)
                                  .join(", ")}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
