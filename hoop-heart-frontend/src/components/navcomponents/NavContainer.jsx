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
  FaBars,
  FaTimes,
  FaTicketAlt,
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
           RESPONSIVE NAVBAR AND MOBILE MENU
        ================================================== */

        .hoop-mobile-menu-button {
          display: none;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          padding: 0;
          border: 1px solid #475569;
          border-radius: 8px;
          background: #1f2937;
          color: #f8fafc;
          font-size: 21px;
          cursor: pointer;
          position: relative;
          z-index: 1000002;
        }

        .hoop-mobile-menu {
          display: none;
        }

        .hoop-mobile-menu-link {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 10px 14px;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: #f8fafc;
          text-decoration: none;
          text-align: left;
          font-size: 15px;
          cursor: pointer;
          box-sizing: border-box;
        }

        .hoop-mobile-menu-link:hover {
          background: #263653;
        }

        @media (max-width: 850px) {
          .hoop-navbar {
            gap: 8px;
          }

          .hoop-search {
            width: min(320px, 100%);
          }
        }

        @media (min-width: 769px) {
          .hoop-mobile-menu-button {
            display: none !important;
          }

          .hoop-mobile-menu {
            display: none !important;
          }
        }

        @media (max-width: 768px) {
          .hoop-navbar {
            height: 64px;
            min-height: 64px;
            padding: 8px 12px;
            gap: 8px;
          }

          .hoop-navbar-middle {
            display: none !important;
          }

          .hoop-navbar-right {
            margin-left: auto;
            gap: 8px;
          }

          .hoop-navbar-right > .hoop-nav-link,
          .hoop-navbar-right > .hoop-account-wrapper {
            display: none !important;
          }

          .hoop-mobile-menu-button {
            display: flex !important;
          }

          .hoop-mobile-menu {
            position: fixed !important;
            top: 64px !important;
            left: 0 !important;
            right: 0 !important;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 6px;
            width: 100%;
            max-height: calc(100dvh - 64px);
            overflow-y: auto;
            margin: 0;
            padding: 12px;
            box-sizing: border-box;
            background: #111827;
            border-bottom: 1px solid #334155;
            box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
            z-index: 1000001 !important;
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
          <button
            type="button"
            className="hoop-mobile-menu-button"
            onClick={() => setMobileMenuOpen((value) => !value)}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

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

          {isAdmin && (
            <Link
              to="/admin/coupons"
              className="hoop-nav-link"
              onClick={() => setAccountOpen(false)}
            >
              <FaTicketAlt />
              <span>Coupons</span>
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

        {mobileMenuOpen && (
          <div className="hoop-mobile-menu">
            <Link
              to="/"
              className="hoop-mobile-menu-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <FaHome /> Home
            </Link>

            <Link
              to="/designs"
              className="hoop-mobile-menu-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <FaBookOpen /> Designs
            </Link>

            {isAdmin && (
              <Link
                to="/add"
                className="hoop-mobile-menu-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Add Product
              </Link>
            )}

            {isAdmin && (
              <Link
                to="/admin/coupons"
                className="hoop-mobile-menu-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaTicketAlt /> Manage Coupons
              </Link>
            )}

            {isNormalUser && (
              <Link
                to="/cart"
                className="hoop-mobile-menu-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaShoppingCart /> Cart {cart.length > 0 && `(${cart.length})`}
              </Link>
            )}

            {!isLoggedIn && (
              <>
                <Link
                  to="/login"
                  className="hoop-mobile-menu-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaSignInAlt /> Login
                </Link>
                <Link
                  to="/signup"
                  className="hoop-mobile-menu-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaUserPlus /> Sign Up
                </Link>
              </>
            )}

            {isLoggedIn && (
              <>
                <Link
                  to="/profile"
                  className="hoop-mobile-menu-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaUser /> My Profile
                </Link>
                {isNormalUser && (
                  <>
                    <Link
                      to="/orders"
                      className="hoop-mobile-menu-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <FaClipboardList /> My Orders
                    </Link>
                    <Link
                      to="/saved-address"
                      className="hoop-mobile-menu-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <FaMapMarkerAlt /> Manage Addresses
                    </Link>
                    <Link
                      to="/wishlist"
                      className="hoop-mobile-menu-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <FaHeart /> My Wishlist
                    </Link>
                    <Link
                      to="/customer-care"
                      className="hoop-mobile-menu-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <FaHeadset /> Help & Support
                    </Link>
                  </>
                )}
                <button
                  type="button"
                  className="hoop-mobile-menu-link"
                  onClick={() => setDarkMode((value) => !value)}
                >
                  {darkMode ? <FaSun /> : <FaMoon />}{" "}
                  {darkMode ? "Light Mode" : "Dark Mode"}
                </button>
                <button
                  type="button"
                  className="hoop-mobile-menu-link"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                >
                  <FaSignOutAlt /> Logout
                </button>
              </>
            )}
          </div>
        )}
      </nav>
    </>
  );
};

export default NavContainer;
