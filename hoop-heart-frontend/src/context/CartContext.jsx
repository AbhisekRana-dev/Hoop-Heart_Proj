// // // import React, { createContext, useContext, useEffect, useState } from "react";
// // // import axios from "axios";
// // // import { Auth } from "./AuthContext";

// // // const API_URL = "http://localhost:3000";
// // // const GUEST_CART_KEY = "hoopHeartGuestCart";

// // // export const CartContext = createContext(null);

// // // const CartProvider = ({ children }) => {
// // //   const { user } = useContext(Auth);
// // //   const [cart, setCart] = useState([]);

// // //   const getGuestCart = () => {
// // //     try {
// // //       const raw = localStorage.getItem(GUEST_CART_KEY);
// // //       if (!raw) return [];

// // //       const parsed = JSON.parse(raw);
// // //       return Array.isArray(parsed) ? parsed : [];
// // //     } catch (error) {
// // //       console.log("Guest cart read error:", error);
// // //       return [];
// // //     }
// // //   };

// // //   const saveGuestCart = (items) => {
// // //     localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
// // //     setCart(items);
// // //   };

// // //   const buildCartItem = (product, qty = 1) => ({
// // //     id: `guest-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
// // //     productId: String(product.productId || product.id),
// // //     c_name: product.c_name || "Product",
// // //     c_shop: product.c_shop || "Abhira & Aura",
// // //     c_collection: product.c_collection || "",
// // //     c_price: Number(product.c_price || 0),
// // //     c_mrp: Number(product.c_mrp || product.c_price || 0),
// // //     c_discount: product.c_discount || "",
// // //     c_description: product.c_description || "",
// // //     c_category: product.c_category || "",
// // //     c_subCategory: product.c_subCategory || "",
// // //     c_img: product.c_img || "",
// // //     c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// // //     c_deliveryDays: Number(product.c_deliveryDays || 5),
// // //     c_deliveryCharge: Number(product.c_deliveryCharge || 0),
// // //     c_returnDays: Number(product.c_returnDays || 10),
// // //     c_rating: Number(product.c_rating || 4.5),
// // //     c_reviews: Number(product.c_reviews || 120),
// // //     qty: Number(qty || 1),
// // //   });

// // //   const getServerCart = async () => {
// // //     const response = await axios.get(`${API_URL}/cart`);
// // //     return Array.isArray(response.data) ? response.data : [];
// // //   };

// // //   // ---------------------------------------------------------
// // //   // Merge guest cart into JSON Server when the user logs in.
// // //   // ---------------------------------------------------------
// // //   const mergeGuestCartToServer = async () => {
// // //     const guestCart = getGuestCart();

// // //     if (guestCart.length === 0) {
// // //       return;
// // //     }

// // //     try {
// // //       const serverCart = await getServerCart();

// // //       for (const guestItem of guestCart) {
// // //         const existing = serverCart.find(
// // //           (item) => String(item.productId) === String(guestItem.productId),
// // //         );

// // //         if (existing) {
// // //           await axios.patch(`${API_URL}/cart/${existing.id}`, {
// // //             qty: Number(existing.qty || 1) + Number(guestItem.qty || 1),
// // //           });
// // //         } else {
// // //           const { id, ...itemWithoutGuestId } = guestItem;

// // //           await axios.post(`${API_URL}/cart`, {
// // //             id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
// // //             ...itemWithoutGuestId,
// // //           });
// // //         }
// // //       }

// // //       localStorage.removeItem(GUEST_CART_KEY);
// // //     } catch (error) {
// // //       console.log("Guest cart merge error:", error);
// // //     }
// // //   };

// // //   // ---------------------------------------------------------
// // //   // LOAD CART
// // //   // ---------------------------------------------------------
// // //   const loadCart = async () => {
// // //     try {
// // //       if (!user) {
// // //         const guestCart = getGuestCart();
// // //         setCart(guestCart);
// // //         return guestCart;
// // //       }

// // //       await mergeGuestCartToServer();

// // //       const serverCart = await getServerCart();
// // //       setCart(serverCart);
// // //       return serverCart;
// // //     } catch (error) {
// // //       console.log("Load cart error:", error);
// // //       setCart([]);
// // //       return [];
// // //     }
// // //   };

// // //   // ---------------------------------------------------------
// // //   // ADD TO CART
// // //   // ---------------------------------------------------------
// // //   const addToCart = async (product) => {
// // //     if (!product) {
// // //       throw new Error("Product is missing");
// // //     }

// // //     const productId = String(product.productId || product.id);

// // //     if (!user) {
// // //       const guestCart = getGuestCart();
// // //       const existing = guestCart.find(
// // //         (item) => String(item.productId) === productId,
// // //       );

// // //       let updatedCart;

// // //       if (existing) {
// // //         updatedCart = guestCart.map((item) =>
// // //           String(item.productId) === productId
// // //             ? { ...item, qty: Number(item.qty || 1) + 1 }
// // //             : item,
// // //         );
// // //       } else {
// // //         updatedCart = [...guestCart, buildCartItem(product, 1)];
// // //       }

// // //       saveGuestCart(updatedCart);
// // //       window.dispatchEvent(new Event("cartUpdated"));
// // //       return updatedCart;
// // //     }

// // //     const serverCart = await getServerCart();
// // //     const existing = serverCart.find(
// // //       (item) => String(item.productId) === productId,
// // //     );

// // //     if (existing) {
// // //       await axios.patch(`${API_URL}/cart/${existing.id}`, {
// // //         qty: Number(existing.qty || 1) + 1,
// // //       });
// // //     } else {
// // //       await axios.post(`${API_URL}/cart`, {
// // //         id: Date.now().toString(),
// // //         productId,
// // //         c_name: product.c_name || "Product",
// // //         c_shop: product.c_shop || "Abhira & Aura",
// // //         c_collection: product.c_collection || "",
// // //         c_price: Number(product.c_price || 0),
// // //         c_mrp: Number(product.c_mrp || product.c_price || 0),
// // //         c_discount: product.c_discount || "",
// // //         c_description: product.c_description || "",
// // //         c_category: product.c_category || "",
// // //         c_subCategory: product.c_subCategory || "",
// // //         c_img: product.c_img || "",
// // //         c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// // //         c_deliveryDays: Number(product.c_deliveryDays || 5),
// // //         c_deliveryCharge: Number(product.c_deliveryCharge || 0),
// // //         c_returnDays: Number(product.c_returnDays || 10),
// // //         c_rating: Number(product.c_rating || 4.5),
// // //         c_reviews: Number(product.c_reviews || 120),
// // //         qty: 1,
// // //       });
// // //     }

// // //     await loadCart();
// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //     return true;
// // //   };

// // //   // ---------------------------------------------------------
// // //   // UPDATE QUANTITY
// // //   // ---------------------------------------------------------
// // //   const updateCartQuantity = async (item, quantity) => {
// // //     if (quantity < 1) return;

// // //     if (!user) {
// // //       const guestCart = getGuestCart();
// // //       const updatedCart = guestCart.map((cartItem) =>
// // //         String(cartItem.productId) === String(item.productId)
// // //           ? { ...cartItem, qty: Number(quantity) }
// // //           : cartItem,
// // //       );

// // //       saveGuestCart(updatedCart);
// // //       window.dispatchEvent(new Event("cartUpdated"));
// // //       return;
// // //     }

// // //     await axios.patch(`${API_URL}/cart/${item.id}`, {
// // //       qty: Number(quantity),
// // //     });

// // //     await loadCart();
// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //   };

// // //   // ---------------------------------------------------------
// // //   // REMOVE ITEM
// // //   // ---------------------------------------------------------
// // //   const removeFromCart = async (item) => {
// // //     if (!user) {
// // //       const guestCart = getGuestCart();
// // //       const updatedCart = guestCart.filter(
// // //         (cartItem) => String(cartItem.productId) !== String(item.productId),
// // //       );

// // //       saveGuestCart(updatedCart);
// // //       window.dispatchEvent(new Event("cartUpdated"));
// // //       return;
// // //     }

// // //     await axios.delete(`${API_URL}/cart/${item.id}`);
// // //     await loadCart();
// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //   };

// // //   // ---------------------------------------------------------
// // //   // INITIAL LOAD / LOGIN CHANGE
// // //   // ---------------------------------------------------------
// // //   useEffect(() => {
// // //     loadCart();
// // //   }, [user]);

// // //   // ---------------------------------------------------------
// // //   // LISTEN FOR CART CHANGES
// // //   // ---------------------------------------------------------
// // //   useEffect(() => {
// // //     const handleCartUpdated = () => {
// // //       loadCart();
// // //     };

// // //     window.addEventListener("cartUpdated", handleCartUpdated);

// // //     return () => {
// // //       window.removeEventListener("cartUpdated", handleCartUpdated);
// // //     };
// // //   }, [user]);

// // //   return (
// // //     <CartContext.Provider
// // //       value={{
// // //         cart,
// // //         setCart,
// // //         loadCart,
// // //         addToCart,
// // //         updateCartQuantity,
// // //         removeFromCart,
// // //       }}
// // //     >
// // //       {children}
// // //     </CartContext.Provider>
// // //   );
// // // };

// // // export default CartProvider;

// // // import React, { createContext, useContext, useEffect, useState } from "react";
// // // import axios from "axios";
// // // import { Auth } from "./AuthContext";

// // // const API_URL = "http://localhost:3000";

// // // export const CartContext = createContext(null);

// // // const CartProvider = ({ children }) => {
// // //   const { user } = useContext(Auth);
// // //   const [cart, setCart] = useState([]);

// // //   const getUserId = () =>
// // //     String(user?.id || user?.email || user?.username || "");

// // //   const getServerCart = async () => {
// // //     const response = await axios.get(`${API_URL}/cart`);
// // //     return Array.isArray(response.data) ? response.data : [];
// // //   };

// // //   // ---------------------------------------------------------
// // //   // LOAD ONLY THE LOGGED-IN USER'S CART
// // //   // ---------------------------------------------------------
// // //   const loadCart = async () => {
// // //     try {
// // //       // Logged-out users must always have an empty cart.
// // //       if (!user) {
// // //         setCart([]);
// // //         return [];
// // //       }

// // //       const userId = getUserId();
// // //       const serverCart = await getServerCart();

// // //       const userCart = serverCart.filter(
// // //         (item) => String(item.userId || "") === userId,
// // //       );

// // //       setCart(userCart);
// // //       return userCart;
// // //     } catch (error) {
// // //       console.log("Load cart error:", error);
// // //       setCart([]);
// // //       return [];
// // //     }
// // //   };

// // //   // ---------------------------------------------------------
// // //   // ADD TO CART
// // //   // ---------------------------------------------------------
// // //   const addToCart = async (product) => {
// // //     if (!user) {
// // //       throw new Error("LOGIN_REQUIRED");
// // //     }

// // //     if (!product) {
// // //       throw new Error("Product is missing");
// // //     }

// // //     const userId = getUserId();
// // //     const productId = String(product.productId || product.id);
// // //     const serverCart = await getServerCart();

// // //     const existing = serverCart.find(
// // //       (item) =>
// // //         String(item.productId) === productId &&
// // //         String(item.userId || "") === userId,
// // //     );

// // //     if (existing) {
// // //       await axios.patch(`${API_URL}/cart/${existing.id}`, {
// // //         qty: Number(existing.qty || 1) + 1,
// // //       });
// // //     } else {
// // //       await axios.post(`${API_URL}/cart`, {
// // //         id: Date.now().toString(),
// // //         userId,
// // //         productId,
// // //         c_name: product.c_name || "Product",
// // //         c_shop: product.c_shop || "Abhira & Aura",
// // //         c_collection: product.c_collection || "",
// // //         c_price: Number(product.c_price || 0),
// // //         c_mrp: Number(product.c_mrp || product.c_price || 0),
// // //         c_discount: product.c_discount || "",
// // //         c_description: product.c_description || "",
// // //         c_category: product.c_category || "",
// // //         c_subCategory: product.c_subCategory || "",
// // //         c_img: product.c_img || "",
// // //         c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// // //         c_deliveryDays: Number(product.c_deliveryDays || 5),
// // //         c_deliveryCharge: Number(product.c_deliveryCharge || 0),
// // //         c_returnDays: Number(product.c_returnDays || 10),
// // //         c_rating: Number(product.c_rating || 4.5),
// // //         c_reviews: Number(product.c_reviews || 120),
// // //         qty: 1,
// // //       });
// // //     }

// // //     await loadCart();
// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //     return true;
// // //   };

// // //   // ---------------------------------------------------------
// // //   // UPDATE QUANTITY
// // //   // ---------------------------------------------------------
// // //   const updateCartQuantity = async (item, quantity) => {
// // //     if (!user || quantity < 1) return;

// // //     const userId = getUserId();

// // //     // Prevent updating another user's item.
// // //     if (String(item.userId || "") !== userId) return;

// // //     await axios.patch(`${API_URL}/cart/${item.id}`, {
// // //       qty: Number(quantity),
// // //     });

// // //     await loadCart();
// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //   };

// // //   // ---------------------------------------------------------
// // //   // REMOVE ITEM
// // //   // ---------------------------------------------------------
// // //   const removeFromCart = async (item) => {
// // //     if (!user) return;

// // //     const userId = getUserId();

// // //     if (String(item.userId || "") !== userId) return;

// // //     await axios.delete(`${API_URL}/cart/${item.id}`);
// // //     await loadCart();
// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //   };

// // //   // ---------------------------------------------------------
// // //   // LOGIN / LOGOUT CHANGE
// // //   // ---------------------------------------------------------
// // //   useEffect(() => {
// // //     loadCart();
// // //   }, [user]);

// // //   // ---------------------------------------------------------
// // //   // LISTEN FOR CART CHANGES
// // //   // ---------------------------------------------------------
// // //   useEffect(() => {
// // //     const handleCartUpdated = () => {
// // //       loadCart();
// // //     };

// // //     window.addEventListener("cartUpdated", handleCartUpdated);

// // //     return () => {
// // //       window.removeEventListener("cartUpdated", handleCartUpdated);
// // //     };
// // //   }, [user]);

// // //   return (
// // //     <CartContext.Provider
// // //       value={{
// // //         cart,
// // //         setCart,
// // //         loadCart,
// // //         addToCart,
// // //         updateCartQuantity,
// // //         removeFromCart,
// // //       }}
// // //     >
// // //       {children}
// // //     </CartContext.Provider>
// // //   );
// // // };

// // // export default CartProvider;
// // // import React, {
// // //   createContext,
// // //   useCallback,
// // //   useContext,
// // //   useEffect,
// // //   useState,
// // // } from "react";
// // // import axios from "axios";
// // // import { Auth } from "./AuthContext";

// // // const API_URL = "http://localhost:3000";

// // // export const CartContext = createContext(null);

// // // const CartProvider = ({ children }) => {
// // //   const { user } = useContext(Auth);
// // //   const [cart, setCart] = useState([]);

// // //   // =========================================================
// // //   // USER ID
// // //   // =========================================================

// // //   const getUserId = useCallback(() => {
// // //     return String(user?.id || user?.email || user?.username || "");
// // //   }, [user]);

// // //   // =========================================================
// // //   // GET SERVER CART
// // //   // =========================================================

// // //   const getServerCart = useCallback(async () => {
// // //     const response = await axios.get(`${API_URL}/cart`);

// // //     return Array.isArray(response.data) ? response.data : [];
// // //   }, []);

// // //   // =========================================================
// // //   // LOAD CART
// // //   // =========================================================

// // //   const loadCart = useCallback(async () => {
// // //     try {
// // //       // Logged-out user = always empty cart
// // //       if (!user || Object.keys(user).length === 0) {
// // //         setCart((current) => {
// // //           if (current.length === 0) {
// // //             return current;
// // //           }

// // //           return [];
// // //         });

// // //         return [];
// // //       }

// // //       const userId = getUserId();

// // //       const serverCart = await getServerCart();

// // //       const userCart = serverCart.filter(
// // //         (item) => String(item.userId || "") === userId,
// // //       );

// // //       setCart(userCart);

// // //       return userCart;
// // //     } catch (error) {
// // //       console.log("Load cart error:", error);

// // //       setCart((current) => {
// // //         if (current.length === 0) {
// // //           return current;
// // //         }

// // //         return [];
// // //       });

// // //       return [];
// // //     }
// // //   }, [user, getUserId, getServerCart]);

// // //   // =========================================================
// // //   // ADD TO CART
// // //   // =========================================================

// // //   const addToCart = async (product) => {
// // //     if (!user || Object.keys(user).length === 0) {
// // //       throw new Error("LOGIN_REQUIRED");
// // //     }

// // //     if (!product) {
// // //       throw new Error("Product is missing");
// // //     }

// // //     const userId = getUserId();

// // //     const productId = String(product.productId || product.id);

// // //     const serverCart = await getServerCart();

// // //     const existing = serverCart.find(
// // //       (item) =>
// // //         String(item.productId) === productId &&
// // //         String(item.userId || "") === userId,
// // //     );

// // //     if (existing) {
// // //       await axios.patch(`${API_URL}/cart/${existing.id}`, {
// // //         qty: Number(existing.qty || 1) + 1,
// // //       });
// // //     } else {
// // //       await axios.post(`${API_URL}/cart`, {
// // //         id: Date.now().toString(),
// // //         userId,
// // //         productId,

// // //         c_name: product.c_name || "Product",
// // //         c_shop: product.c_shop || "Abhira & Aura",
// // //         c_collection: product.c_collection || "",

// // //         c_price: Number(product.c_price || 0),
// // //         c_mrp: Number(product.c_mrp || product.c_price || 0),

// // //         c_discount: product.c_discount || "",
// // //         c_description: product.c_description || "",

// // //         c_category: product.c_category || "",
// // //         c_subCategory: product.c_subCategory || "",

// // //         c_img: product.c_img || "",
// // //         c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],

// // //         c_deliveryDays: Number(product.c_deliveryDays || 5),

// // //         c_deliveryCharge: Number(product.c_deliveryCharge || 0),

// // //         c_returnDays: Number(product.c_returnDays || 10),

// // //         c_rating: Number(product.c_rating || 4.5),

// // //         c_reviews: Number(product.c_reviews || 120),

// // //         qty: 1,
// // //       });
// // //     }

// // //     await loadCart();

// // //     window.dispatchEvent(new Event("cartUpdated"));

// // //     return true;
// // //   };

// // //   // =========================================================
// // //   // UPDATE QUANTITY
// // //   // =========================================================

// // //   const updateCartQuantity = async (item, quantity) => {
// // //     if (!user || Object.keys(user).length === 0 || quantity < 1) {
// // //       return;
// // //     }

// // //     const userId = getUserId();

// // //     if (String(item.userId || "") !== userId) {
// // //       return;
// // //     }

// // //     await axios.patch(`${API_URL}/cart/${item.id}`, {
// // //       qty: Number(quantity),
// // //     });

// // //     await loadCart();

// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //   };

// // //   // =========================================================
// // //   // REMOVE ITEM
// // //   // =========================================================

// // //   const removeFromCart = async (item) => {
// // //     if (!user || Object.keys(user).length === 0) {
// // //       return;
// // //     }

// // //     const userId = getUserId();

// // //     if (String(item.userId || "") !== userId) {
// // //       return;
// // //     }

// // //     await axios.delete(`${API_URL}/cart/${item.id}`);

// // //     await loadCart();

// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //   };

// // //   // =========================================================
// // //   // LOGIN / LOGOUT
// // //   // =========================================================

// // //   useEffect(() => {
// // //     loadCart();
// // //   }, [loadCart]);

// // //   // =========================================================
// // //   // CART UPDATED EVENT
// // //   // =========================================================

// // //   useEffect(() => {
// // //     const handleCartUpdated = () => {
// // //       loadCart();
// // //     };

// // //     window.addEventListener("cartUpdated", handleCartUpdated);

// // //     return () => {
// // //       window.removeEventListener("cartUpdated", handleCartUpdated);
// // //     };
// // //   }, [loadCart]);

// // //   // =========================================================
// // //   // CONTEXT
// // //   // =========================================================

// // //   return (
// // //     <CartContext.Provider
// // //       value={{
// // //         cart,
// // //         setCart,
// // //         loadCart,
// // //         addToCart,
// // //         updateCartQuantity,
// // //         removeFromCart,
// // //       }}
// // //     >
// // //       {children}
// // //     </CartContext.Provider>
// // //   );
// // // };

// // // export default CartProvider;

// // // import React, {
// // //   createContext,
// // //   useCallback,
// // //   useContext,
// // //   useEffect,
// // //   useState,
// // // } from "react";
// // // import axios from "axios";
// // // import { Auth } from "./AuthContext";

// // // const API_URL = "http://localhost:3000";

// // // export const CartContext = createContext(null);

// // // const CartProvider = ({ children }) => {
// // //   const { user } = useContext(Auth);

// // //   const [cart, setCart] = useState([]);

// // //   // =========================================================
// // //   // USER ID
// // //   // =========================================================

// // //   const getUserId = useCallback(() => {
// // //     return String(user?.id || user?.email || user?.username || "");
// // //   }, [user]);

// // //   // =========================================================
// // //   // GET SERVER CART
// // //   // =========================================================

// // //   const getServerCart = useCallback(async () => {
// // //     const response = await axios.get(`${API_URL}/cart`);

// // //     return Array.isArray(response.data) ? response.data : [];
// // //   }, []);

// // //   // =========================================================
// // //   // LOAD CART
// // //   // =========================================================

// // //   const loadCart = useCallback(async () => {
// // //     try {
// // //       if (!user || Object.keys(user).length === 0) {
// // //         setCart((current) => {
// // //           if (current.length === 0) {
// // //             return current;
// // //           }

// // //           return [];
// // //         });

// // //         return [];
// // //       }

// // //       const userId = getUserId();

// // //       const serverCart = await getServerCart();

// // //       const userCart = serverCart.filter(
// // //         (item) => String(item.userId || "") === userId,
// // //       );

// // //       setCart(userCart);

// // //       return userCart;
// // //     } catch (error) {
// // //       console.log("Load cart error:", error);

// // //       setCart((current) => {
// // //         if (current.length === 0) {
// // //           return current;
// // //         }

// // //         return [];
// // //       });

// // //       return [];
// // //     }
// // //   }, [user, getUserId, getServerCart]);

// // //   // =========================================================
// // //   // ADD TO CART
// // //   // =========================================================

// // //   const addToCart = async (product) => {
// // //     if (!user || Object.keys(user).length === 0) {
// // //       throw new Error("LOGIN_REQUIRED");
// // //     }

// // //     if (!product) {
// // //       throw new Error("Product is missing");
// // //     }

// // //     const userId = getUserId();

// // //     const productId = String(product.productId || product.id);

// // //     const serverCart = await getServerCart();

// // //     const existing = serverCart.find(
// // //       (item) =>
// // //         String(item.productId) === productId &&
// // //         String(item.userId || "") === userId,
// // //     );

// // //     if (existing) {
// // //       await axios.patch(`${API_URL}/cart/${existing.id}`, {
// // //         qty: Number(existing.qty || 1) + 1,
// // //       });
// // //     } else {
// // //       await axios.post(`${API_URL}/cart`, {
// // //         id: Date.now().toString(),

// // //         userId,
// // //         productId,

// // //         c_name: product.c_name || "Product",

// // //         c_shop: product.c_shop || "Abhira & Aura",

// // //         c_collection: product.c_collection || "",

// // //         c_price: Number(product.c_price || 0),

// // //         c_mrp: Number(product.c_mrp || product.c_price || 0),

// // //         c_discount: product.c_discount || "",

// // //         c_description: product.c_description || "",

// // //         c_category: product.c_category || "",

// // //         c_subCategory: product.c_subCategory || "",

// // //         c_img: product.c_img || "",

// // //         c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],

// // //         c_deliveryDays: Number(product.c_deliveryDays || 5),

// // //         c_deliveryCharge: Number(product.c_deliveryCharge || 0),

// // //         c_returnDays: Number(product.c_returnDays || 10),

// // //         c_rating: Number(product.c_rating || 4.5),

// // //         c_reviews: Number(product.c_reviews || 120),

// // //         qty: 1,
// // //       });
// // //     }

// // //     await loadCart();

// // //     window.dispatchEvent(new Event("cartUpdated"));

// // //     return true;
// // //   };

// // //   // =========================================================
// // //   // UPDATE QUANTITY
// // //   // =========================================================

// // //   const updateCartQuantity = async (item, quantity) => {
// // //     if (!user || Object.keys(user).length === 0 || quantity < 1) {
// // //       return;
// // //     }

// // //     const userId = getUserId();

// // //     if (String(item.userId || "") !== userId) {
// // //       return;
// // //     }

// // //     await axios.patch(`${API_URL}/cart/${item.id}`, {
// // //       qty: Number(quantity),
// // //     });

// // //     await loadCart();

// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //   };

// // //   // =========================================================
// // //   // REMOVE ITEM
// // //   // =========================================================

// // //   const removeFromCart = async (item) => {
// // //     if (!user || Object.keys(user).length === 0) {
// // //       return;
// // //     }

// // //     const userId = getUserId();

// // //     if (String(item.userId || "") !== userId) {
// // //       return;
// // //     }

// // //     await axios.delete(`${API_URL}/cart/${item.id}`);

// // //     await loadCart();

// // //     window.dispatchEvent(new Event("cartUpdated"));
// // //   };

// // //   // =========================================================
// // //   // LOGIN / LOGOUT CART CHANGE
// // //   // =========================================================

// // //   useEffect(() => {
// // //     loadCart();
// // //   }, [loadCart]);

// // //   // =========================================================
// // //   // CART UPDATED EVENT
// // //   // =========================================================

// // //   useEffect(() => {
// // //     const handleCartUpdated = () => {
// // //       loadCart();
// // //     };

// // //     window.addEventListener("cartUpdated", handleCartUpdated);

// // //     return () => {
// // //       window.removeEventListener("cartUpdated", handleCartUpdated);
// // //     };
// // //   }, [loadCart]);

// // //   // =========================================================
// // //   // PROVIDER
// // //   // =========================================================

// // //   return (
// // //     <CartContext.Provider
// // //       value={{
// // //         cart,
// // //         setCart,
// // //         loadCart,
// // //         addToCart,
// // //         updateCartQuantity,
// // //         removeFromCart,
// // //       }}
// // //     >
// // //       {children}
// // //     </CartContext.Provider>
// // //   );
// // // };

// // // export default CartProvider;

// // import React, {
// //   createContext,
// //   useCallback,
// //   useContext,
// //   useEffect,
// //   useState,
// // } from "react";

// // import axios from "axios";
// // import { Auth } from "./AuthContext";

// // const API_URL = "http://localhost:3000";

// // export const CartContext = createContext(null);

// // const CartProvider = ({ children }) => {
// //   const { user } = useContext(Auth);

// //   const [cart, setCart] = useState([]);

// //   // =========================================================
// //   // USER ID
// //   // =========================================================

// //   const getUserId = useCallback(() => {
// //     return String(user?.id || user?.email || user?.username || "");
// //   }, [user]);

// //   // =========================================================
// //   // GET SERVER CART
// //   // =========================================================

// //   const getServerCart = useCallback(async () => {
// //     try {
// //       const response = await axios.get(`${API_URL}/cart`);

// //       return Array.isArray(response.data) ? response.data : [];
// //     } catch (error) {
// //       console.log("Get server cart error:", error);

// //       return [];
// //     }
// //   }, []);

// //   // =========================================================
// //   // LOAD CART
// //   // =========================================================

// //   const loadCart = useCallback(async () => {
// //     try {
// //       // Logged-out user must always have empty cart.
// //       if (!user || Object.keys(user).length === 0) {
// //         setCart((currentCart) => {
// //           if (currentCart.length === 0) {
// //             return currentCart;
// //           }

// //           return [];
// //         });

// //         return [];
// //       }

// //       const userId = getUserId();

// //       if (!userId) {
// //         setCart([]);

// //         return [];
// //       }

// //       const serverCart = await getServerCart();

// //       const userCart = serverCart.filter(
// //         (item) => String(item.userId || "") === userId,
// //       );

// //       setCart(userCart);

// //       return userCart;
// //     } catch (error) {
// //       console.log("Load cart error:", error);

// //       setCart((currentCart) => {
// //         if (currentCart.length === 0) {
// //           return currentCart;
// //         }

// //         return [];
// //       });

// //       return [];
// //     }
// //   }, [user, getUserId, getServerCart]);

// //   // =========================================================
// //   // ADD TO CART
// //   // =========================================================

// //   const addToCart = async (product) => {
// //     if (!user || Object.keys(user).length === 0) {
// //       throw new Error("LOGIN_REQUIRED");
// //     }

// //     if (!product) {
// //       throw new Error("Product is missing");
// //     }

// //     const userId = getUserId();

// //     const productId = String(product.productId || product.id);

// //     const serverCart = await getServerCart();

// //     const existing = serverCart.find(
// //       (item) =>
// //         String(item.productId) === productId &&
// //         String(item.userId || "") === userId,
// //     );

// //     if (existing) {
// //       await axios.patch(`${API_URL}/cart/${existing.id}`, {
// //         qty: Number(existing.qty || 1) + 1,
// //       });
// //     } else {
// //       await axios.post(`${API_URL}/cart`, {
// //         id: Date.now().toString(),

// //         userId,

// //         productId,

// //         c_name: product.c_name || "Product",

// //         c_shop: product.c_shop || "Abhira & Aura",

// //         c_collection: product.c_collection || "",

// //         c_price: Number(product.c_price || 0),

// //         c_mrp: Number(product.c_mrp || product.c_price || 0),

// //         c_discount: product.c_discount || "",

// //         c_description: product.c_description || "",

// //         c_category: product.c_category || "",

// //         c_subCategory: product.c_subCategory || "",

// //         c_img: product.c_img || "",

// //         c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],

// //         c_deliveryDays: Number(product.c_deliveryDays || 5),

// //         c_deliveryCharge: Number(product.c_deliveryCharge || 0),

// //         c_returnDays: Number(product.c_returnDays || 10),

// //         c_rating: Number(product.c_rating || 4.5),

// //         c_reviews: Number(product.c_reviews || 120),

// //         qty: 1,
// //       });
// //     }

// //     await loadCart();

// //     window.dispatchEvent(new Event("cartUpdated"));

// //     return true;
// //   };

// //   // =========================================================
// //   // UPDATE QUANTITY
// //   // =========================================================

// //   const updateCartQuantity = async (item, quantity) => {
// //     if (!user || Object.keys(user).length === 0) {
// //       return;
// //     }

// //     if (quantity < 1) {
// //       return;
// //     }

// //     const userId = getUserId();

// //     if (String(item.userId || "") !== userId) {
// //       return;
// //     }

// //     await axios.patch(`${API_URL}/cart/${item.id}`, {
// //       qty: Number(quantity),
// //     });

// //     await loadCart();

// //     window.dispatchEvent(new Event("cartUpdated"));
// //   };

// //   // =========================================================
// //   // REMOVE FROM CART
// //   // =========================================================

// //   const removeFromCart = async (item) => {
// //     if (!user || Object.keys(user).length === 0) {
// //       return;
// //     }

// //     const userId = getUserId();

// //     if (String(item.userId || "") !== userId) {
// //       return;
// //     }

// //     await axios.delete(`${API_URL}/cart/${item.id}`);

// //     await loadCart();

// //     window.dispatchEvent(new Event("cartUpdated"));
// //   };

// //   // =========================================================
// //   // LOAD CART WHEN LOGIN / LOGOUT CHANGES
// //   // =========================================================

// //   useEffect(() => {
// //     loadCart();
// //   }, [loadCart]);

// //   // =========================================================
// //   // LISTEN FOR CART UPDATE
// //   // =========================================================

// //   useEffect(() => {
// //     const handleCartUpdated = () => {
// //       loadCart();
// //     };

// //     window.addEventListener("cartUpdated", handleCartUpdated);

// //     return () => {
// //       window.removeEventListener("cartUpdated", handleCartUpdated);
// //     };
// //   }, [loadCart]);

// //   // =========================================================
// //   // PROVIDER
// //   // =========================================================

// //   return (
// //     <CartContext.Provider
// //       value={{
// //         cart,
// //         setCart,
// //         loadCart,
// //         addToCart,
// //         updateCartQuantity,
// //         removeFromCart,
// //       }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

// // export default CartProvider;
// import React, {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useState,
// } from "react";
// import axios from "axios";
// import { Auth } from "./AuthContext";

// const API_URL = "http://localhost:3000";
// const DEFAULT_STOCK = 10;
// const RESERVATION_MINUTES = 30;

// export const CartContext = createContext(null);

// const getProductId = (product) =>
//   String(product?.productId ?? product?.id ?? "");

// const getStock = (product) => {
//   const value = product?.c_stock ?? product?.stock ?? product?.quantity;
//   if (value === undefined || value === null || value === "")
//     return DEFAULT_STOCK;
//   const stock = Number(value);
//   return Number.isFinite(stock) && stock >= 0
//     ? Math.floor(stock)
//     : DEFAULT_STOCK;
// };

// const getStatus = (product) =>
//   String(product?.c_status ?? "active").toLowerCase();

// const isExpiredReservation = (item) => {
//   if (!item?.reservationExpiresAt) return false;
//   return new Date(item.reservationExpiresAt).getTime() <= Date.now();
// };

// const getExpiry = () =>
//   new Date(Date.now() + RESERVATION_MINUTES * 60 * 1000).toISOString();

// const CartProvider = ({ children }) => {
//   const { user } = useContext(Auth);
//   const [cart, setCart] = useState([]);

//   const getUserId = useCallback(
//     () => String(user?.id || user?.email || user?.username || ""),
//     [user],
//   );

//   const getServerCart = useCallback(async () => {
//     const response = await axios.get(`${API_URL}/cart`);
//     return Array.isArray(response.data) ? response.data : [];
//   }, []);

//   const cleanupExpiredReservations = useCallback(async (serverCart) => {
//     const expired = serverCart.filter(isExpiredReservation);
//     if (expired.length > 0) {
//       await Promise.all(
//         expired.map((item) =>
//           axios.delete(`${API_URL}/cart/${item.id}`).catch(() => null),
//         ),
//       );
//     }
//     return serverCart.filter((item) => !isExpiredReservation(item));
//   }, []);

//   const loadCart = useCallback(async () => {
//     if (!user || Object.keys(user).length === 0) {
//       setCart([]);
//       return [];
//     }

//     try {
//       const userId = getUserId();
//       if (!userId) {
//         setCart([]);
//         return [];
//       }

//       const rawCart = await getServerCart();
//       let serverCart = await cleanupExpiredReservations(rawCart);
//       let userCart = serverCart.filter(
//         (item) => String(item.userId || "") === userId,
//       );

//       // ---------------------------------------------------------
//       // REPAIR OLD CART RECORDS
//       // ---------------------------------------------------------
//       // Older cart rows may have the cart-row id but no productId.
//       // That makes /details/:id point to the wrong id and causes
//       // "Product not found" when the customer opens the cart item.
//       // Resolve those legacy rows against the real /course records.
//       const needsProductRepair = userCart.length > 0;

//       if (needsProductRepair) {
//         try {
//           const productsResponse = await axios.get(`${API_URL}/course`);
//           let products = Array.isArray(productsResponse.data)
//             ? productsResponse.data
//             : [];

//           // Some catalogue items come from the static 500-product file.
//           // Include it when available so legacy cart rows can be repaired too.
//           try {
//             const staticResponse = await fetch("/All_Products_500.json", {
//               cache: "no-store",
//             });
//             if (staticResponse.ok) {
//               const staticJson = await staticResponse.json();
//               const staticProducts = Array.isArray(staticJson)
//                 ? staticJson
//                 : [];
//               const existingIds = new Set(
//                 products.map((product) => String(product?.id)),
//               );
//               products = [
//                 ...products,
//                 ...staticProducts.filter(
//                   (product) => !existingIds.has(String(product?.id)),
//                 ),
//               ];
//             }
//           } catch (_) {
//             // Static catalogue is optional.
//           }

//           const normalize = (value) =>
//             String(value || "")
//               .trim()
//               .toLowerCase()
//               .replace(/\s+/g, " ");

//           const resolveProduct = (item) => {
//             const existingId = String(
//               item.productId || item.courseId || item.c_id || "",
//             );

//             if (existingId) {
//               const byId = products.find(
//                 (product) => String(product.id) === existingId,
//               );
//               if (byId) return byId;
//             }

//             const name = normalize(item.c_name);
//             if (!name) return null;

//             const candidates = products.filter(
//               (product) => normalize(product.c_name) === name,
//             );

//             if (candidates.length === 1) return candidates[0];

//             const itemPrice = Number(item.c_price || 0);
//             const byPrice = candidates.find(
//               (product) => Number(product.c_price || 0) === itemPrice,
//             );

//             return byPrice || candidates[0] || null;
//           };

//           const repaired = [];

//           for (const item of userCart) {
//             const existingProductId = String(
//               item.productId || item.courseId || item.c_id || "",
//             );

//             const existingProduct = existingProductId
//               ? products.find(
//                   (product) => String(product.id) === existingProductId,
//                 )
//               : null;

//             if (existingProduct) {
//               repaired.push(item);
//               continue;
//             }

//             const product = resolveProduct(item);
//             if (!product?.id) {
//               repaired.push(item);
//               continue;
//             }

//             const repairedItem = {
//               ...item,
//               productId: String(product.id),
//               c_name: item.c_name || product.c_name || "Product",
//               c_shop: item.c_shop || product.c_shop || "Abhira & Aura",
//               c_collection: item.c_collection || product.c_collection || "",
//               c_price: Number(item.c_price ?? product.c_price ?? 0),
//               c_mrp: Number(
//                 item.c_mrp ?? product.c_mrp ?? product.c_price ?? 0,
//               ),
//               c_img: item.c_img || product.c_img || "",
//               c_imgs:
//                 Array.isArray(item.c_imgs) && item.c_imgs.length
//                   ? item.c_imgs
//                   : Array.isArray(product.c_imgs)
//                     ? product.c_imgs
//                     : [],
//             };

//             repaired.push(repairedItem);

//             // Persist the repair so the problem does not return after refresh.
//             await axios.patch(`${API_URL}/cart/${item.id}`, {
//               productId: String(product.id),
//               c_name: repairedItem.c_name,
//               c_shop: repairedItem.c_shop,
//               c_collection: repairedItem.c_collection,
//               c_price: repairedItem.c_price,
//               c_mrp: repairedItem.c_mrp,
//               c_img: repairedItem.c_img,
//               c_imgs: repairedItem.c_imgs,
//             });
//           }

//           userCart = repaired;
//           serverCart = serverCart.map((serverItem) => {
//             const repairedItem = repaired.find(
//               (item) => String(item.id) === String(serverItem.id),
//             );
//             return repairedItem || serverItem;
//           });
//         } catch (repairError) {
//           console.error("Cart product-id repair error:", repairError);
//         }
//       }

//       setCart(userCart);
//       return userCart;
//     } catch (error) {
//       console.error("Load cart error:", error);
//       setCart([]);
//       return [];
//     }
//   }, [user, getUserId, getServerCart, cleanupExpiredReservations]);

//   // Returns the number of units still available globally after all active cart
//   // reservations are counted. c_stock itself is not changed until an order is
//   // successfully completed.
//   const getAvailableStock = useCallback(
//     async (product) => {
//       if (!product) return 0;

//       const productId = getProductId(product);
//       const stock = getStock(product);
//       if (!productId || getStatus(product) === "hidden") return 0;
//       if (stock <= 0) return 0;

//       try {
//         const rawCart = await getServerCart();
//         const serverCart = await cleanupExpiredReservations(rawCart);
//         const reserved = serverCart
//           .filter((item) => String(item.productId) === productId)
//           .reduce((sum, item) => sum + Math.max(0, Number(item.qty || 0)), 0);

//         return Math.max(0, stock - reserved);
//       } catch (error) {
//         console.error("Stock availability error:", error);
//         return stock;
//       }
//     },
//     [getServerCart, cleanupExpiredReservations],
//   );

//   // Maximum quantity the current customer can hold in the cart. The current
//   // customer's existing reservation is excluded from the reserved amount.
//   const getAvailableToAdd = useCallback(
//     async (itemOrProduct) => {
//       if (!itemOrProduct) return 0;

//       const productId = getProductId(itemOrProduct);
//       const stock = getStock(itemOrProduct);
//       if (!productId || getStatus(itemOrProduct) === "hidden") return 0;

//       try {
//         const rawCart = await getServerCart();
//         const serverCart = await cleanupExpiredReservations(rawCart);
//         const currentUserId = getUserId();

//         const totalReserved = serverCart
//           .filter((item) => String(item.productId) === productId)
//           .reduce((sum, item) => sum + Math.max(0, Number(item.qty || 0)), 0);

//         const ownReserved = serverCart
//           .filter(
//             (item) =>
//               String(item.productId) === productId &&
//               String(item.userId || "") === currentUserId,
//           )
//           .reduce((sum, item) => sum + Math.max(0, Number(item.qty || 0)), 0);

//         return Math.max(0, stock - (totalReserved - ownReserved));
//       } catch (error) {
//         console.error("Customer stock limit error:", error);
//         return stock;
//       }
//     },
//     [getServerCart, cleanupExpiredReservations, getUserId],
//   );

//   const addToCart = async (product, quantity = 1) => {
//     if (!user || Object.keys(user).length === 0) {
//       throw new Error("LOGIN_REQUIRED");
//     }
//     if (!product) throw new Error("Product is missing");

//     const requested = Math.max(1, Math.floor(Number(quantity) || 1));
//     const userId = getUserId();
//     const productId = getProductId(product);
//     if (!productId) throw new Error("PRODUCT_ID_MISSING");

//     const rawCart = await getServerCart();
//     const serverCart = await cleanupExpiredReservations(rawCart);

//     // Prefer the latest database copy when available so an admin stock change
//     // is immediately respected.
//     let latestProduct = product;
//     try {
//       const response = await axios.get(
//         `${API_URL}/course/${encodeURIComponent(productId)}`,
//       );
//       if (response?.data) latestProduct = { ...product, ...response.data };
//     } catch (_) {
//       // Static products may not exist in /course yet.
//     }

//     if (getStatus(latestProduct) === "hidden") {
//       const error = new Error("PRODUCT_HIDDEN");
//       error.code = "PRODUCT_HIDDEN";
//       throw error;
//     }

//     const stock = getStock(latestProduct);
//     const existing = serverCart.find(
//       (item) =>
//         String(item.productId) === productId &&
//         String(item.userId || "") === userId,
//     );

//     const totalReserved = serverCart
//       .filter((item) => String(item.productId) === productId)
//       .reduce((sum, item) => sum + Math.max(0, Number(item.qty || 0)), 0);

//     const ownReserved = Number(existing?.qty || 0);
//     const maxForThisUser = Math.max(0, stock - (totalReserved - ownReserved));
//     const nextQty = ownReserved + requested;

//     if (stock <= 0 || maxForThisUser <= 0) {
//       const error = new Error("OUT_OF_STOCK");
//       error.code = "OUT_OF_STOCK";
//       error.available = 0;
//       throw error;
//     }

//     if (nextQty > maxForThisUser) {
//       const error = new Error("STOCK_LIMIT");
//       error.code = "STOCK_LIMIT";
//       error.available = maxForThisUser - ownReserved;
//       throw error;
//     }

//     const reservationExpiresAt = getExpiry();

//     if (existing) {
//       await axios.patch(`${API_URL}/cart/${existing.id}`, {
//         qty: nextQty,
//         c_stock: stock,
//         reservationExpiresAt,
//       });
//     } else {
//       await axios.post(`${API_URL}/cart`, {
//         id: Date.now().toString(),
//         userId,
//         productId,
//         c_name: latestProduct.c_name || "Product",
//         c_shop: latestProduct.c_shop || "Abhira & Aura",
//         c_collection: latestProduct.c_collection || "",
//         c_price: Number(latestProduct.c_price || 0),
//         c_mrp: Number(latestProduct.c_mrp || latestProduct.c_price || 0),
//         c_discount: latestProduct.c_discount || "",
//         c_description: latestProduct.c_description || "",
//         c_category: latestProduct.c_category || "",
//         c_subCategory: latestProduct.c_subCategory || "",
//         c_img: latestProduct.c_img || "",
//         c_imgs: Array.isArray(latestProduct.c_imgs) ? latestProduct.c_imgs : [],
//         c_deliveryDays: Number(latestProduct.c_deliveryDays || 5),
//         c_deliveryCharge: Number(latestProduct.c_deliveryCharge || 0),
//         c_returnDays: Number(latestProduct.c_returnDays || 10),
//         c_rating: Number(latestProduct.c_rating || 4.5),
//         c_reviews: Number(latestProduct.c_reviews || 120),
//         c_stock: stock,
//         qty: requested,
//         reservationExpiresAt,
//       });
//     }

//     await loadCart();
//     window.dispatchEvent(new Event("cartUpdated"));
//     window.dispatchEvent(new Event("inventoryUpdated"));
//     return true;
//   };

//   const updateCartQuantity = async (item, quantity) => {
//     if (!user || Object.keys(user).length === 0) return;
//     if (String(item?.userId || "") !== getUserId()) return;

//     const nextQty = Math.max(1, Math.floor(Number(quantity) || 1));
//     const productId = String(item.productId || "");
//     const rawCart = await getServerCart();
//     const serverCart = await cleanupExpiredReservations(rawCart);

//     let product = item;
//     try {
//       const response = await axios.get(
//         `${API_URL}/course/${encodeURIComponent(productId)}`,
//       );
//       if (response?.data) product = { ...item, ...response.data };
//     } catch (_) {}

//     const stock = getStock(product);
//     const totalReserved = serverCart
//       .filter((cartItem) => String(cartItem.productId) === productId)
//       .reduce(
//         (sum, cartItem) => sum + Math.max(0, Number(cartItem.qty || 0)),
//         0,
//       );
//     const ownReserved = Number(item.qty || 0);
//     const maxForThisUser = Math.max(0, stock - (totalReserved - ownReserved));

//     if (nextQty > maxForThisUser) {
//       const error = new Error("STOCK_LIMIT");
//       error.code = "STOCK_LIMIT";
//       error.available = maxForThisUser;
//       throw error;
//     }

//     await axios.patch(`${API_URL}/cart/${item.id}`, {
//       qty: nextQty,
//       reservationExpiresAt: getExpiry(),
//       c_stock: stock,
//     });

//     await loadCart();
//     window.dispatchEvent(new Event("cartUpdated"));
//     window.dispatchEvent(new Event("inventoryUpdated"));
//   };

//   const removeFromCart = async (item) => {
//     if (!user || Object.keys(user).length === 0) return;
//     if (String(item?.userId || "") !== getUserId()) return;

//     await axios.delete(`${API_URL}/cart/${item.id}`);
//     await loadCart();
//     window.dispatchEvent(new Event("cartUpdated"));
//     window.dispatchEvent(new Event("inventoryUpdated"));
//   };

//   // Final order helper. Call this only after payment/order success. It converts
//   // active cart reservations into actual inventory reduction.
//   const finalizeInventoryForItems = async (items) => {
//     const list = Array.isArray(items) ? items : [];
//     if (!list.length) return;

//     for (const item of list) {
//       const productId = String(item.productId || item.id || "");
//       const qty = Math.max(1, Number(item.qty || 1));
//       if (!productId) continue;

//       try {
//         const response = await axios.get(
//           `${API_URL}/course/${encodeURIComponent(productId)}`,
//         );
//         const product = response?.data;
//         if (!product) continue;

//         const currentStock = getStock(product);
//         const nextStock = Math.max(0, currentStock - qty);
//         await axios.patch(`${API_URL}/course/${product.id}`, {
//           c_stock: nextStock,
//         });
//       } catch (error) {
//         console.error("Inventory finalization error:", error);
//       }
//     }

//     window.dispatchEvent(new Event("inventoryUpdated"));
//   };

//   useEffect(() => {
//     loadCart();
//   }, [loadCart]);

//   useEffect(() => {
//     const handleRefresh = () => loadCart();
//     window.addEventListener("cartUpdated", handleRefresh);
//     return () => window.removeEventListener("cartUpdated", handleRefresh);
//   }, [loadCart]);

//   return (
//     <CartContext.Provider
//       value={{
//         cart,
//         setCart,
//         loadCart,
//         addToCart,
//         updateCartQuantity,
//         removeFromCart,
//         getAvailableStock,
//         getAvailableToAdd,
//         finalizeInventoryForItems,
//         RESERVATION_MINUTES,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export default CartProvider;

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import axios from "axios";
import { Auth } from "./AuthContext";

const API_URL = "https://abhira-aura-api.onrender.com";
const DEFAULT_STOCK = 10;

export const CartContext = createContext(null);

const getProductId = (product) =>
  String(product?.productId ?? product?.id ?? "");

const getStock = (product) => {
  const value = product?.c_stock ?? product?.stock ?? product?.quantity;
  if (value === undefined || value === null || value === "")
    return DEFAULT_STOCK;
  const stock = Number(value);
  return Number.isFinite(stock) && stock >= 0
    ? Math.floor(stock)
    : DEFAULT_STOCK;
};

const getStatus = (product) =>
  String(product?.c_status ?? "active").toLowerCase();

const CartProvider = ({ children }) => {
  const { user } = useContext(Auth);
  const [cart, setCart] = useState([]);

  const getUserId = useCallback(
    () => String(user?.id || user?.email || user?.username || ""),
    [user],
  );

  const getServerCart = useCallback(async () => {
    const response = await axios.get(`${API_URL}/cart`);
    return Array.isArray(response.data) ? response.data : [];
  }, []);

  const loadCart = useCallback(async () => {
    if (!user || Object.keys(user).length === 0) {
      setCart([]);
      return [];
    }

    try {
      const userId = getUserId();

      if (!userId) {
        setCart([]);
        return [];
      }

      const serverCart = await getServerCart();

      /*
        IMPORTANT:
        Older cart records in your db.json were created without userId.
        The old CartContext filtered strictly by userId, so those products
        were invisible and the Cart page appeared empty.

        For legacy records with no userId, attach them to the currently
        logged-in user. New records always contain userId.
      */
      const legacyRows = serverCart.filter(
        (item) => !item.userId && item.productId,
      );

      if (legacyRows.length > 0) {
        await Promise.all(
          legacyRows.map((item) =>
            axios
              .patch(`${API_URL}/cart/${item.id}`, { userId })
              .catch((error) =>
                console.error("Legacy cart migration error:", error),
              ),
          ),
        );

        legacyRows.forEach((item) => {
          item.userId = userId;
        });
      }

      let userCart = serverCart.filter(
        (item) => String(item.userId || "") === userId,
      );

      /*
        Repair old rows that have no productId by matching their product
        id/name against the catalogue.
      */
      if (userCart.length > 0) {
        try {
          const productsResponse = await axios.get(`${API_URL}/course`);
          let products = Array.isArray(productsResponse.data)
            ? productsResponse.data
            : [];

          try {
            const staticResponse = await fetch("/All_Products_500.json", {
              cache: "no-store",
            });

            if (staticResponse.ok) {
              const staticJson = await staticResponse.json();
              const staticProducts = Array.isArray(staticJson)
                ? staticJson
                : [];

              const existingIds = new Set(
                products.map((product) => String(product?.id)),
              );

              products = [
                ...products,
                ...staticProducts.filter(
                  (product) => !existingIds.has(String(product?.id)),
                ),
              ];
            }
          } catch (_) {}

          const normalize = (value) =>
            String(value || "")
              .trim()
              .toLowerCase()
              .replace(/\s+/g, " ");

          const repaired = [];

          for (const item of userCart) {
            const existingProductId = String(
              item.productId || item.courseId || item.c_id || "",
            );

            let product = null;

            if (existingProductId) {
              product =
                products.find((p) => String(p?.id) === existingProductId) ||
                null;
            }

            if (!product && item.c_name) {
              const candidates = products.filter(
                (p) => normalize(p?.c_name) === normalize(item.c_name),
              );

              product =
                candidates.find(
                  (p) => Number(p?.c_price || 0) === Number(item.c_price || 0),
                ) ||
                candidates[0] ||
                null;
            }

            if (product?.id && !existingProductId) {
              const repairedItem = {
                ...item,
                productId: String(product.id),
              };

              await axios.patch(`${API_URL}/cart/${item.id}`, {
                productId: String(product.id),
              });

              repaired.push(repairedItem);
            } else {
              repaired.push(item);
            }
          }

          userCart = repaired;
        } catch (error) {
          console.error("Cart product repair error:", error);
        }
      }

      /*
        Merge duplicate rows:
        ONE product = ONE cart row.
        Example:
        product 538 qty 1
        product 538 qty 1
        product 538 qty 1
        becomes:
        product 538 qty 3
      */
      const groups = new Map();

      userCart.forEach((item) => {
        const productId = String(
          item.productId || item.courseId || item.c_id || item.id || "",
        );

        if (!productId) return;

        if (!groups.has(productId)) {
          groups.set(productId, []);
        }

        groups.get(productId).push(item);
      });

      const finalCart = [];

      for (const rows of groups.values()) {
        const primary = rows[0];

        if (rows.length === 1) {
          finalCart.push(primary);
          continue;
        }

        const totalQty = rows.reduce(
          (sum, row) => sum + Math.max(1, Math.floor(Number(row.qty || 1))),
          0,
        );

        await axios.patch(`${API_URL}/cart/${primary.id}`, {
          qty: totalQty,
          userId,
        });

        for (const duplicate of rows.slice(1)) {
          try {
            await axios.delete(`${API_URL}/cart/${duplicate.id}`);
          } catch (error) {
            console.error("Duplicate cart delete error:", error);
          }
        }

        finalCart.push({
          ...primary,
          userId,
          qty: totalQty,
        });
      }

      setCart(finalCart);
      return finalCart;
    } catch (error) {
      console.error("Load cart error:", error);

      /*
        Do not silently destroy the current React cart state if JSON Server
        temporarily fails.
      */
      return [];
    }
  }, [user, getUserId, getServerCart]);

  // Returns the number of units still available globally after all active cart
  // reservations are counted. c_stock itself is not changed until an order is
  // successfully completed.
  const getAvailableStock = useCallback(
    async (product) => {
      if (!product) return 0;

      const productId = getProductId(product);
      const stock = getStock(product);
      if (!productId || getStatus(product) === "hidden") return 0;
      if (stock <= 0) return 0;

      try {
        const rawCart = await getServerCart();
        const serverCart = rawCart;
        const reserved = serverCart
          .filter((item) => String(item.productId) === productId)
          .reduce((sum, item) => sum + Math.max(0, Number(item.qty || 0)), 0);

        return Math.max(0, stock - reserved);
      } catch (error) {
        console.error("Stock availability error:", error);
        return stock;
      }
    },
    [getServerCart],
  );

  // Maximum quantity the current customer can hold in the cart. The current
  // customer's existing reservation is excluded from the reserved amount.
  const getAvailableToAdd = useCallback(
    async (itemOrProduct) => {
      if (!itemOrProduct) return 0;

      const productId = getProductId(itemOrProduct);
      const stock = getStock(itemOrProduct);
      if (!productId || getStatus(itemOrProduct) === "hidden") return 0;

      try {
        const rawCart = await getServerCart();
        const serverCart = rawCart;
        const currentUserId = getUserId();

        const totalReserved = serverCart
          .filter((item) => String(item.productId) === productId)
          .reduce((sum, item) => sum + Math.max(0, Number(item.qty || 0)), 0);

        const ownReserved = serverCart
          .filter(
            (item) =>
              String(item.productId) === productId &&
              String(item.userId || "") === currentUserId,
          )
          .reduce((sum, item) => sum + Math.max(0, Number(item.qty || 0)), 0);

        return Math.max(0, stock - (totalReserved - ownReserved));
      } catch (error) {
        console.error("Customer stock limit error:", error);
        return stock;
      }
    },
    [getServerCart, getUserId],
  );

  // Keep exactly one cart row per user + product.
  // Older versions of the app could create duplicate rows for the same product.
  // This helper merges those rows into the first row and keeps the total quantity.
  const consolidateDuplicateProductRows = async (
    serverCart,
    productId,
    userId,
  ) => {
    const rows = serverCart.filter(
      (item) =>
        String(item.productId || "") === String(productId) &&
        String(item.userId || "") === String(userId),
    );

    if (rows.length <= 1) {
      return rows[0] || null;
    }

    const [primary, ...duplicates] = rows;
    const totalQty = rows.reduce(
      (sum, item) => sum + Math.max(1, Math.floor(Number(item.qty || 1))),
      0,
    );

    await axios.patch(`${API_URL}/cart/${primary.id}`, {
      qty: totalQty,
    });

    await Promise.all(
      duplicates.map((item) =>
        axios.delete(`${API_URL}/cart/${item.id}`).catch(() => null),
      ),
    );

    return { ...primary, qty: totalQty };
  };

  const addToCart = async (product, quantity = 1) => {
    if (!user || Object.keys(user).length === 0) {
      throw new Error("LOGIN_REQUIRED");
    }
    if (!product) throw new Error("Product is missing");

    const requested = Math.max(1, Math.floor(Number(quantity) || 1));
    const userId = getUserId();
    const productId = getProductId(product);
    if (!productId) throw new Error("PRODUCT_ID_MISSING");

    const rawCart = await getServerCart();
    let serverCart = rawCart;

    // Fix legacy duplicate rows before calculating quantity/stock.
    const mergedExisting = await consolidateDuplicateProductRows(
      serverCart,
      productId,
      userId,
    );

    if (mergedExisting) {
      serverCart = serverCart.filter(
        (item) =>
          !(
            String(item.productId || "") === productId &&
            String(item.userId || "") === userId &&
            String(item.id) !== String(mergedExisting.id)
          ),
      );
      const index = serverCart.findIndex(
        (item) => String(item.id) === String(mergedExisting.id),
      );
      if (index >= 0) serverCart[index] = mergedExisting;
    }

    // Prefer the latest database copy when available so an admin stock change
    // is immediately respected.
    let latestProduct = product;
    try {
      const response = await axios.get(
        `${API_URL}/course/${encodeURIComponent(productId)}`,
      );
      if (response?.data) latestProduct = { ...product, ...response.data };
    } catch (_) {
      // Static products may not exist in /course yet.
    }

    if (getStatus(latestProduct) === "hidden") {
      const error = new Error("PRODUCT_HIDDEN");
      error.code = "PRODUCT_HIDDEN";
      throw error;
    }

    const stock = getStock(latestProduct);
    const existing = serverCart.find(
      (item) =>
        String(item.productId) === productId &&
        String(item.userId || "") === userId,
    );

    const totalReserved = serverCart
      .filter((item) => String(item.productId) === productId)
      .reduce((sum, item) => sum + Math.max(0, Number(item.qty || 0)), 0);

    const ownReserved = Number(existing?.qty || 0);
    const maxForThisUser = Math.max(0, stock - (totalReserved - ownReserved));
    const nextQty = ownReserved + requested;

    if (stock <= 0 || maxForThisUser <= 0) {
      const error = new Error("OUT_OF_STOCK");
      error.code = "OUT_OF_STOCK";
      error.available = 0;
      throw error;
    }

    if (nextQty > maxForThisUser) {
      const error = new Error("STOCK_LIMIT");
      error.code = "STOCK_LIMIT";
      error.available = maxForThisUser - ownReserved;
      throw error;
    }

    if (existing) {
      await axios.patch(`${API_URL}/cart/${existing.id}`, {
        qty: nextQty,
        c_stock: stock,
      });
    } else {
      await axios.post(`${API_URL}/cart`, {
        id: Date.now().toString(),
        userId,
        productId,
        c_name: latestProduct.c_name || "Product",
        c_shop: latestProduct.c_shop || "Abhira & Aura",
        c_collection: latestProduct.c_collection || "",
        c_price: Number(latestProduct.c_price || 0),
        c_mrp: Number(latestProduct.c_mrp || latestProduct.c_price || 0),
        c_discount: latestProduct.c_discount || "",
        c_description: latestProduct.c_description || "",
        c_category: latestProduct.c_category || "",
        c_subCategory: latestProduct.c_subCategory || "",
        c_img: latestProduct.c_img || "",
        c_imgs: Array.isArray(latestProduct.c_imgs) ? latestProduct.c_imgs : [],
        c_deliveryDays: Number(latestProduct.c_deliveryDays || 5),
        c_deliveryCharge: Number(latestProduct.c_deliveryCharge || 0),
        c_returnDays: Number(latestProduct.c_returnDays || 10),
        c_rating: Number(latestProduct.c_rating || 4.5),
        c_reviews: Number(latestProduct.c_reviews || 120),
        c_stock: stock,
        qty: requested,
      });
    }

    await loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("inventoryUpdated"));
    return true;
  };

  const updateCartQuantity = async (item, quantity) => {
    if (!user || Object.keys(user).length === 0) return;
    if (String(item?.userId || "") !== getUserId()) return;

    const nextQty = Math.max(1, Math.floor(Number(quantity) || 1));
    const productId = String(item.productId || "");
    const rawCart = await getServerCart();
    const serverCart = rawCart;

    let product = item;
    try {
      const response = await axios.get(
        `${API_URL}/course/${encodeURIComponent(productId)}`,
      );
      if (response?.data) product = { ...item, ...response.data };
    } catch (_) {}

    const stock = getStock(product);
    const totalReserved = serverCart
      .filter((cartItem) => String(cartItem.productId) === productId)
      .reduce(
        (sum, cartItem) => sum + Math.max(0, Number(cartItem.qty || 0)),
        0,
      );
    const ownReserved = Number(item.qty || 0);
    const maxForThisUser = Math.max(0, stock - (totalReserved - ownReserved));

    if (nextQty > maxForThisUser) {
      const error = new Error("STOCK_LIMIT");
      error.code = "STOCK_LIMIT";
      error.available = maxForThisUser;
      throw error;
    }

    await axios.patch(`${API_URL}/cart/${item.id}`, {
      qty: nextQty,
      c_stock: stock,
    });

    await loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("inventoryUpdated"));
  };

  const removeFromCart = async (item) => {
    if (!user || Object.keys(user).length === 0) return;
    if (String(item?.userId || "") !== getUserId()) return;

    await axios.delete(`${API_URL}/cart/${item.id}`);
    await loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("inventoryUpdated"));
  };

  // Final order helper. Call this only after payment/order success. It converts
  // active cart reservations into actual inventory reduction.
  const finalizeInventoryForItems = async (items) => {
    const list = Array.isArray(items) ? items : [];
    if (!list.length) return;

    for (const item of list) {
      const productId = String(item.productId || item.id || "");
      const qty = Math.max(1, Number(item.qty || 1));
      if (!productId) continue;

      try {
        const response = await axios.get(
          `${API_URL}/course/${encodeURIComponent(productId)}`,
        );
        const product = response?.data;
        if (!product) continue;

        const currentStock = getStock(product);
        const nextStock = Math.max(0, currentStock - qty);
        await axios.patch(`${API_URL}/course/${product.id}`, {
          c_stock: nextStock,
        });
      } catch (error) {
        console.error("Inventory finalization error:", error);
      }
    }

    window.dispatchEvent(new Event("inventoryUpdated"));
  };

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  useEffect(() => {
    const handleRefresh = () => loadCart();
    window.addEventListener("cartUpdated", handleRefresh);
    return () => window.removeEventListener("cartUpdated", handleRefresh);
  }, [loadCart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        loadCart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        getAvailableStock,
        getAvailableToAdd,
        finalizeInventoryForItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
