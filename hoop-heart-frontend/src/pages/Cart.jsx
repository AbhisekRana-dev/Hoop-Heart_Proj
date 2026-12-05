// import React, { useContext, useEffect, useMemo, useState } from "react";

// import {
//   FaArrowRight,
//   FaBookmark,
//   FaCheckCircle,
//   FaChevronDown,
//   FaChevronUp,
//   FaExclamationCircle,
//   FaHeart,
//   FaMapMarkerAlt,
//   FaMinus,
//   FaPlus,
//   FaShieldAlt,
//   FaShoppingBag,
//   FaTag,
//   FaTrash,
//   FaTruck,
// } from "react-icons/fa";

// import { Link, useNavigate } from "react-router-dom";

// import axios from "axios";

// import toast from "react-hot-toast";

// import { Auth } from "../context/AuthContext";

// import { CartContext } from "../context/CartContext";

// const API_URL = "http://localhost:3000";

// const Cart = () => {
//   const { user } = useContext(Auth);

//   const { cart, loadCart } = useContext(CartContext);

//   const navigate = useNavigate();

//   const [savedItems, setSavedItems] = useState([]);

//   const [addresses, setAddresses] = useState([]);

//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [deliveryAvailable, setDeliveryAvailable] = useState(false);
//   const [deliveryMessage, setDeliveryMessage] = useState("");

//   const [couponCode, setCouponCode] = useState("");

//   const [appliedCoupon, setAppliedCoupon] = useState(null);

//   const [couponLoading, setCouponLoading] = useState(false);

//   const [priceOpen, setPriceOpen] = useState(true);

//   // =========================================================

//   // ADDRESS

//   // =========================================================

//   const getFullAddress = (address) => {
//     if (!address) {
//       return "";
//     }

//     if (address.fullAddress) {
//       return address.fullAddress;
//     }

//     return [
//       address.houseNo,

//       address.area,

//       address.city,

//       address.state,

//       address.pincode,
//     ]

//       .filter(Boolean)

//       .join(", ");
//   };

//   const loadAddresses = async () => {
//     try {
//       const response = await axios.get(`${API_URL}/address`);
//       const data = Array.isArray(response.data) ? response.data : [];

//       setAddresses(data);

//       if (data.length === 0) {
//         setSelectedAddress(null);
//         localStorage.removeItem("selectedAddressId");
//         setDeliveryAvailable(false);
//         setDeliveryMessage("Please add a delivery address.");
//         return;
//       }

//       const savedAddressId = localStorage.getItem("selectedAddressId");

//       let selected = null;

//       if (savedAddressId) {
//         selected = data.find(
//           (address) => String(address.id) === String(savedAddressId),
//         );
//       }

//       if (!selected) {
//         selected = data.find((address) => address.selected === true);
//       }

//       if (!selected) {
//         selected = data[0];
//       }

//       localStorage.setItem("selectedAddressId", String(selected.id));
//       setSelectedAddress(selected);

//       await checkDeliveryAvailability(selected);
//     } catch (error) {
//       console.log("Address loading error:", error);
//       setSelectedAddress(null);
//       setDeliveryAvailable(false);
//       setDeliveryMessage("Unable to load delivery address.");
//     }
//   };

//   const checkDeliveryAvailability = async (address) => {
//     try {
//       if (!address) {
//         setDeliveryAvailable(false);
//         setDeliveryMessage("Please add a delivery address.");
//         return;
//       }

//       const userPincode = String(address.pincode || "")
//         .trim()
//         .replace(/\s/g, "");

//       if (!userPincode) {
//         setDeliveryAvailable(false);
//         setDeliveryMessage("Pincode is missing from this address.");
//         return;
//       }

//       const response = await axios.get(`${API_URL}/deliverySettings`);
//       const settings = response.data;

//       let rawPincodes = "";

//       if (Array.isArray(settings)) {
//         rawPincodes = settings.flatMap(
//           (item) =>
//             item?.deliveryPincodes ||
//             item?.pincodes ||
//             item?.allowedPincodes ||
//             item?.pincode ||
//             [],
//         );
//       } else if (typeof settings === "string") {
//         rawPincodes = settings;
//       } else {
//         rawPincodes =
//           settings?.deliveryPincodes ||
//           settings?.pincodes ||
//           settings?.allowedPincodes ||
//           settings?.pincode ||
//           [];
//       }

//       const allowedPincodes = (
//         Array.isArray(rawPincodes)
//           ? rawPincodes
//           : String(rawPincodes).split(",")
//       )
//         .flatMap((value) => String(value).split(","))
//         .map((pin) => pin.trim().replace(/\s/g, ""))
//         .filter(Boolean);

//       const matched = allowedPincodes.includes(userPincode);

//       if (matched) {
//         setDeliveryAvailable(true);
//         setDeliveryMessage("Delivery available");
//       } else {
//         setDeliveryAvailable(false);
//         setDeliveryMessage(
//           `Delivery is currently not available to pincode ${userPincode}.`,
//         );
//       }
//     } catch (error) {
//       console.log("Delivery settings error:", error);
//       setDeliveryAvailable(false);
//       setDeliveryMessage(
//         "Unable to check delivery availability for this pincode.",
//       );
//     }
//   };

//   // =========================================================

//   // LOAD SAVED ITEMS

//   // =========================================================

//   const loadSavedItems = async () => {
//     if (!user || Object.keys(user).length === 0) {
//       setSavedItems([]);
//       return;
//     }

//     try {
//       const response = await axios.get(`${API_URL}/saveLater`);
//       const records = Array.isArray(response.data) ? response.data : [];

//       const userId = String(user.id || user.email || user.username || "");

//       // "wishlist" records belong to the Wishlist page.
//       // The Cart page shows only Saved for Later records.
//       const items = records.filter(
//         (item) =>
//           item.type !== "wishlist" &&
//           (!item.userId || String(item.userId) === userId),
//       );

//       setSavedItems(items);
//     } catch (error) {
//       console.log("Saved items error:", error);
//       setSavedItems([]);
//     }
//   };

//   // =========================================================

//   // INITIAL LOAD

//   // =========================================================

//   useEffect(() => {
//     loadCart();

//     loadSavedItems();

//     loadAddresses();

//     const handleCartUpdate = () => {
//       loadCart();

//       loadSavedItems();
//     };

//     const handleAddressUpdated = () => {
//       loadAddresses();
//     };

//     window.addEventListener("cartUpdated", handleCartUpdate);

//     window.addEventListener("addressUpdated", handleAddressUpdated);

//     return () => {
//       window.removeEventListener("cartUpdated", handleCartUpdate);

//       window.removeEventListener("addressUpdated", handleAddressUpdated);
//     };
//   }, []);

//   // =========================================================

//   // HELPERS

//   // =========================================================

//   const getMRP = (item) => {
//     const price = Number(item.c_price || 0);

//     const mrp = Number(item.c_mrp ?? price);

//     return mrp >= price ? mrp : price;
//   };

//   const getSellingPrice = (item) => {
//     return Number(item.c_price || 0);
//   };

//   const getItemDiscount = (item) => {
//     const mrp = getMRP(item);

//     const price = getSellingPrice(item);

//     return Math.max(0, mrp - price);
//   };

//   const getDiscountPercent = (item) => {
//     const mrp = getMRP(item);

//     const discount = getItemDiscount(item);

//     if (mrp <= 0) {
//       return 0;
//     }

//     return Math.round((discount / mrp) * 100);
//   };

//   const getDeliveryCharge = (item) => {
//     const charge = Number(item.c_deliveryCharge ?? 0);

//     return charge >= 0 ? charge : 0;
//   };

//   const getDeliveryDate = (item) => {
//     const days = Number(item.c_deliveryDays || 5);

//     const date = new Date();

//     date.setDate(date.getDate() + days);

//     return date;
//   };

//   // =========================================================

//   // CART TOTALS

//   // =========================================================

//   const totals = useMemo(() => {
//     let mrpTotal = 0;
//     let sellingTotal = 0;
//     let productDiscount = 0;
//     let deliveryCharge = 0;

//     cart.forEach((item) => {
//       const qty = Math.max(1, Number(item.qty || 1));
//       const mrp = Number(getMRP(item) || 0);
//       const price = Number(getSellingPrice(item) || 0);
//       const discount = Number(getItemDiscount(item) || 0);
//       const delivery = Number(getDeliveryCharge(item) || 0);

//       mrpTotal += mrp * qty;
//       sellingTotal += price * qty;
//       productDiscount += discount * qty;
//       deliveryCharge += delivery * qty;
//     });

//     return {
//       mrpTotal,
//       sellingTotal,
//       productDiscount,
//       deliveryCharge,
//     };
//   }, [cart]);

//   // =========================================================

//   // COUPON

//   // =========================================================

//   const couponDiscount = useMemo(() => {
//     if (!appliedCoupon) {
//       return 0;
//     }

//     const subtotal = totals.sellingTotal;

//     const minimumOrder = Number(appliedCoupon.minimumOrder || 0);

//     if (subtotal < minimumOrder) {
//       return 0;
//     }

//     if (appliedCoupon.type === "percent") {
//       const percentage = Number(appliedCoupon.value || 0);

//       const calculated = (subtotal * percentage) / 100;

//       const maximum = Number(appliedCoupon.maximumDiscount || calculated);

//       return Math.min(calculated, maximum);
//     }

//     return Math.min(Number(appliedCoupon.value || 0), subtotal);
//   }, [appliedCoupon, totals.sellingTotal]);

//   const totalAmount = Math.max(
//     0,

//     totals.sellingTotal + totals.deliveryCharge - couponDiscount,
//   );

//   const totalSaving = totals.productDiscount + couponDiscount;

//   // =========================================================

//   // UPDATE QUANTITY

//   // =========================================================

//   const updateQuantity = async (item, quantity) => {
//     const nextQuantity = Math.max(1, Number(quantity || 1));

//     try {
//       await axios.patch(`${API_URL}/cart/${item.id}`, {
//         qty: nextQuantity,
//       });

//       await loadCart();
//       window.dispatchEvent(new Event("cartUpdated"));
//     } catch (error) {
//       console.log("Quantity update error:", error);
//       toast.error("Unable to update quantity");
//     }
//   };

//   // =========================================================

//   // REMOVE CART ITEM

//   // =========================================================

//   const removeFromCart = async (item) => {
//     try {
//       await axios.delete(`${API_URL}/cart/${item.id}`);

//       toast.success("Removed from cart");

//       await loadCart();

//       window.dispatchEvent(new Event("cartUpdated"));
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to remove item");
//     }
//   };

//   // =========================================================

//   // SAVE FOR LATER

//   // =========================================================

//   const addToWishlist = async (item) => {
//     if (!user || Object.keys(user).length === 0) {
//       toast.error("Please login to use wishlist");
//       navigate("/login");
//       return;
//     }

//     try {
//       const userId = String(user.id || user.email || user.username || "");
//       const productId = String(item.productId || item.id);

//       const response = await axios.get(`${API_URL}/saveLater`);
//       const records = Array.isArray(response.data) ? response.data : [];

//       const existing = records.find(
//         (record) =>
//           record.type === "wishlist" &&
//           String(record.userId || "") === userId &&
//           String(record.productId) === productId,
//       );

//       if (!existing) {
//         await axios.post(`${API_URL}/saveLater`, {
//           id: Date.now().toString(),
//           type: "wishlist",
//           userId,
//           productId,
//           c_name: item.c_name,
//           c_shop: item.c_shop || "Abhira & Aura",
//           c_collection: item.c_collection || "",
//           c_price: Number(item.c_price || 0),
//           c_mrp: Number(item.c_mrp || item.c_price || 0),
//           c_discount: item.c_discount || "",
//           c_deliveryCharge: Number(item.c_deliveryCharge || 0),
//           c_deliveryDays: Number(item.c_deliveryDays || 5),
//           c_returnDays: Number(item.c_returnDays || 10),
//           c_rating: Number(item.c_rating || 4.5),
//           c_reviews: Number(item.c_reviews || 120),
//           c_img: item.c_img || "",
//           c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],
//           qty: 1,
//           createdAt: new Date().toISOString(),
//         });
//       }

//       window.dispatchEvent(new Event("wishlistUpdated"));
//       toast.success("Added to wishlist ❤️");
//     } catch (error) {
//       console.log("Wishlist error:", error);
//       toast.error("Unable to add item to wishlist");
//     }
//   };

//   const saveForLater = async (item) => {
//     if (!user || Object.keys(user).length === 0) {
//       toast.error("Please login first");
//       navigate("/login", {
//         state: {
//           returnTo: "/cart",
//         },
//       });
//       return;
//     }

//     try {
//       const productId = String(item.productId || item.courseId || item.id);

//       const userId = String(user.id || user.email || user.username || "");

//       const response = await axios.get(`${API_URL}/saveLater`);
//       const records = Array.isArray(response.data) ? response.data : [];

//       const alreadySaved = records.some(
//         (saved) =>
//           saved.type !== "wishlist" &&
//           (!saved.userId || String(saved.userId) === userId) &&
//           String(saved.productId) === productId,
//       );

//       if (!alreadySaved) {
//         await axios.post(`${API_URL}/saveLater`, {
//           id: Date.now().toString(),
//           type: "saved",
//           userId,
//           productId,
//           c_name: item.c_name,
//           c_shop: item.c_shop || "Abhira & Aura",
//           c_collection: item.c_collection || "",
//           c_price: Number(item.c_price || 0),
//           c_mrp: Number(item.c_mrp || item.c_price || 0),
//           c_discount: item.c_discount || "",
//           c_deliveryCharge: Number(item.c_deliveryCharge || 0),
//           c_deliveryDays: Number(item.c_deliveryDays || 5),
//           c_returnDays: Number(item.c_returnDays || 10),
//           c_rating: Number(item.c_rating || 4.5),
//           c_reviews: Number(item.c_reviews || 120),
//           c_img: item.c_img || "",
//           c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],
//           qty: Math.max(1, Number(item.qty || 1)),
//         });
//       }

//       await axios.delete(`${API_URL}/cart/${item.id}`);

//       toast.success("Saved for later");
//       await loadCart();
//       await loadSavedItems();

//       window.dispatchEvent(new Event("cartUpdated"));
//     } catch (error) {
//       console.log("Save for later error:", error);
//       toast.error("Unable to save item");
//     }
//   };

//   // =========================================================

//   // REMOVE SAVED ITEM

//   // =========================================================

//   const removeSavedItem = async (item) => {
//     try {
//       await axios.delete(`${API_URL}/saveLater/${item.id}`);

//       toast.success("Removed from saved items");

//       await loadSavedItems();
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to remove saved item");
//     }
//   };

//   // =========================================================

//   // MOVE TO CART

//   // =========================================================

//   const moveToCart = async (item) => {
//     if (!user || Object.keys(user).length === 0) {
//       toast.error("Please login first");
//       navigate("/login", {
//         state: {
//           returnTo: "/cart",
//         },
//       });
//       return;
//     }

//     try {
//       const userId = String(user.id || user.email || user.username || "");

//       const productId = String(item.productId || item.id);

//       const response = await axios.get(`${API_URL}/cart`);
//       const cartRecords = Array.isArray(response.data) ? response.data : [];

//       const existing = cartRecords.find(
//         (cartItem) =>
//           String(cartItem.productId) === productId &&
//           String(cartItem.userId || "") === userId,
//       );

//       if (existing) {
//         // Moving a saved item should NOT unexpectedly double the quantity.
//         // Keep the existing cart quantity unchanged.
//         await axios.patch(`${API_URL}/cart/${existing.id}`, {
//           qty: Math.max(1, Number(existing.qty || 1)),
//         });
//       } else {
//         await axios.post(`${API_URL}/cart`, {
//           id: Date.now().toString(),
//           userId,
//           productId,
//           c_name: item.c_name,
//           c_shop: item.c_shop || "Abhira & Aura",
//           c_collection: item.c_collection || "",
//           c_price: Number(item.c_price || 0),
//           c_mrp: Number(item.c_mrp || item.c_price || 0),
//           c_discount: item.c_discount || "",
//           c_deliveryCharge: Number(item.c_deliveryCharge || 0),
//           c_deliveryDays: Number(item.c_deliveryDays || 5),
//           c_returnDays: Number(item.c_returnDays || 10),
//           c_rating: Number(item.c_rating || 4.5),
//           c_reviews: Number(item.c_reviews || 120),
//           c_img: item.c_img || "",
//           c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],
//           qty: Math.max(1, Number(item.qty || 1)),
//         });
//       }

//       await axios.delete(`${API_URL}/saveLater/${item.id}`);

//       toast.success("Added to cart 🛒");

//       await loadCart();
//       await loadSavedItems();

//       window.dispatchEvent(new Event("cartUpdated"));
//     } catch (error) {
//       console.log("Move to cart error:", error);
//       toast.error("Unable to add item to cart");
//     }
//   };

//   // =========================================================

//   // APPLY COUPON

//   // =========================================================

//   const applyCoupon = async () => {
//     if (!couponCode.trim()) {
//       toast.error("Enter a coupon code");

//       return;
//     }

//     try {
//       setCouponLoading(true);

//       const response = await axios.get(`${API_URL}/coupons`);

//       const coupon = response.data.find(
//         (item) =>
//           String(item.code).toUpperCase() === couponCode.trim().toUpperCase() &&
//           item.active === true,
//       );

//       if (!coupon) {
//         toast.error("Invalid coupon");

//         return;
//       }

//       const minimumOrder = Number(coupon.minimumOrder || 0);

//       if (totals.sellingTotal < minimumOrder) {
//         toast.error(
//           `Minimum order ₹${minimumOrder.toLocaleString("en-IN")} required`,
//         );

//         return;
//       }

//       setAppliedCoupon(coupon);

//       toast.success(`${coupon.code} applied`);
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to apply coupon");
//     } finally {
//       setCouponLoading(false);
//     }
//   };

//   // =========================================================

//   // REMOVE COUPON

//   // =========================================================

//   const removeCoupon = () => {
//     setAppliedCoupon(null);

//     setCouponCode("");

//     toast.success("Coupon removed");
//   };

//   // =========================================================

//   // CHANGE ADDRESS

//   // =========================================================

//   const handleChangeAddress = () => {
//     navigate("/saved-address", {
//       state: {
//         returnTo: "/cart",
//       },
//     });
//   };

//   // =========================================================

//   // PLACE ORDER

//   // =========================================================

//   const handlePlaceOrder = () => {
//     if (cart.length === 0) {
//       toast.error("Your cart is empty");
//       return;
//     }

//     if (!selectedAddress) {
//       toast.error("Please add a delivery address before payment");

//       navigate("/saved-address", {
//         state: {
//           returnTo: "/cart",
//         },
//       });

//       return;
//     }

//     if (!deliveryAvailable) {
//       toast.error("Delivery is not available for this pincode");
//       return;
//     }

//     navigate("/checkout");
//   };

//   // =========================================================

//   // EMPTY CART

//   // =========================================================

//   if (cart.length === 0 && savedItems.length === 0) {
//     return (
//       <div className="min-h-screen bg-gray-50 dark:bg-[#111827] flex items-center justify-center px-5">
//         <div className="text-center">
//           <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//             <FaShoppingBag className="text-blue-600 text-3xl" />
//           </div>

//           <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
//             Your Cart is Empty
//           </h1>

//           <p className="mt-3 text-gray-500 dark:text-gray-400">
//             Add something you love to your cart.
//           </p>

//           <Link
//             to="/designs"
//             className="inline-flex items-center gap-2 mt-7 px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//           >
//             Explore Designs
//             <FaArrowRight />
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   // =========================================================

//   // MAIN

//   // =========================================================

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-[#111827] px-4 sm:px-6 py-8">
//       <div className="max-w-7xl mx-auto">
//         {/* ADDRESS */}

//         {cart.length > 0 && (
//           <div className="mb-5 bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl">
//             <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//               <div className="flex gap-3">
//                 <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//                   <FaMapMarkerAlt className="text-blue-600" />
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold text-gray-900 dark:text-white">
//                     Deliver to
//                   </p>

//                   {selectedAddress ? (
//                     <>
//                       <p className="mt-1 font-bold text-gray-900 dark:text-white">
//                         {selectedAddress.name}{" "}
//                         <span className="font-medium text-gray-500">
//                           {selectedAddress.pincode}
//                         </span>
//                       </p>

//                       <p className="text-sm text-gray-500 dark:text-gray-400">
//                         {getFullAddress(selectedAddress)}
//                       </p>

//                       {deliveryAvailable && (
//                         <p className="mt-2 text-sm font-semibold text-green-600 dark:text-green-400">
//                           Delivery available for this pincode
//                         </p>
//                       )}

//                       {!deliveryAvailable && deliveryMessage && (
//                         <p className="mt-2 text-sm font-semibold text-red-500 dark:text-red-400">
//                           {deliveryMessage}
//                         </p>
//                       )}
//                     </>
//                   ) : (
//                     <p className="text-sm text-red-500">
//                       No delivery address selected
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleChangeAddress}
//                 className="px-5 py-2.5 rounded-lg border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-500/10"
//               >
//                 {selectedAddress ? "Change" : "Add Address"}
//               </button>
//             </div>
//           </div>
//         )}

//         <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
//           {/* LEFT */}

//           <div>
//             {cart.length === 0 && savedItems.length > 0 && (
//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-2xl shadow-sm p-7 sm:p-9 text-center">
//                 <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//                   <FaShoppingBag className="text-blue-600 dark:text-blue-400 text-3xl" />
//                 </div>
//                 <h1 className="mt-5 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
//                   Your Cart is Empty
//                 </h1>
//                 <p className="mt-2 text-gray-500 dark:text-gray-400">
//                   You still have saved items below. Add one to your cart when
//                   you are ready.
//                 </p>
//                 <Link
//                   to="/designs"
//                   className="inline-flex items-center gap-2 mt-5 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
//                 >
//                   Continue Shopping
//                   <FaArrowRight />
//                 </Link>
//               </div>
//             )}

//             {cart.length > 0 && (
//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden">
//                 <div className="px-6 py-5 border-b border-gray-200 dark:border-[#3B5B92] flex justify-between">
//                   <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//                     My Cart
//                   </h1>

//                   <span className="text-sm text-gray-500">
//                     {cart.length} {cart.length === 1 ? "item" : "items"}
//                   </span>
//                 </div>

//                 <div className="p-5 space-y-5">
//                   {cart.map((item) => {
//                     const qty = Math.max(1, Number(item.qty || 1));

//                     const mrp = getMRP(item);

//                     const price = getSellingPrice(item);

//                     const discount = getItemDiscount(item);

//                     const discountPercent = getDiscountPercent(item);

//                     const deliveryCharge = getDeliveryCharge(item);

//                     const deliveryDate = getDeliveryDate(item);

//                     return (
//                       <div
//                         key={item.id}
//                         className="border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden"
//                       >
//                         <div className="p-5">
//                           <div className="flex gap-5">
//                             <Link
//                               to={`/details/${item.productId || item.id}`}
//                               state={{
//                                 product: item,
//                               }}
//                               className="w-32 h-32 shrink-0 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#3B5B92] flex items-center justify-center overflow-hidden"
//                             >
//                               <img
//                                 src={item.c_img}
//                                 alt={item.c_name}
//                                 className="w-full h-full object-contain p-2"
//                               />
//                             </Link>

//                             <div className="flex-1 min-w-0">
//                               <div className="flex justify-between gap-3">
//                                 <div>
//                                   <Link
//                                     to={`/details/${item.productId || item.id}`}
//                                     state={{
//                                       product: item,
//                                     }}
//                                     className="text-lg font-bold text-gray-900 dark:text-white hover:text-blue-600"
//                                   >
//                                     {item.c_name}
//                                   </Link>

//                                   <p className="mt-1 text-sm text-gray-500">
//                                     {item.c_shop || "Abhira & Aura"}
//                                   </p>
//                                 </div>
//                               </div>

//                               <div className="mt-3 flex items-center gap-2">
//                                 <span className="px-2 py-1 rounded bg-green-600 text-white text-xs font-bold">
//                                   {item.c_rating || 4.5} ★
//                                 </span>

//                                 <span className="text-sm text-gray-500">
//                                   ({item.c_reviews || 120} Ratings)
//                                 </span>
//                               </div>

//                               <div className="mt-4 flex flex-wrap items-center gap-3">
//                                 <span className="text-2xl font-bold text-gray-900 dark:text-white">
//                                   ₹{price.toLocaleString("en-IN")}
//                                 </span>

//                                 {mrp > price && (
//                                   <span className="text-sm text-gray-400 line-through">
//                                     ₹{mrp.toLocaleString("en-IN")}
//                                   </span>
//                                 )}

//                                 {discountPercent > 0 && (
//                                   <span className="text-sm font-bold text-green-600">
//                                     {discountPercent}% off
//                                   </span>
//                                 )}
//                               </div>

//                               <div className="mt-4 flex items-center gap-3">
//                                 <span className="text-sm text-gray-500">
//                                   Qty:
//                                 </span>

//                                 <div className="flex items-center border border-gray-300 dark:border-[#3B5B92] rounded-lg overflow-hidden">
//                                   <button
//                                     type="button"
//                                     disabled={qty <= 1}
//                                     onClick={() =>
//                                       updateQuantity(item, qty - 1)
//                                     }
//                                     className="w-10 h-9 flex items-center justify-center disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-[#263653]"
//                                   >
//                                     <FaMinus className="text-xs" />
//                                   </button>

//                                   <span className="w-12 h-9 flex items-center justify-center border-x border-gray-300 dark:border-[#3B5B92] font-semibold text-gray-900 dark:text-white">
//                                     {qty}
//                                   </span>

//                                   <button
//                                     type="button"
//                                     onClick={() =>
//                                       updateQuantity(item, qty + 1)
//                                     }
//                                     className="w-10 h-9 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#263653]"
//                                   >
//                                     <FaPlus className="text-xs" />
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>

//                           <div className="mt-5 flex items-center justify-between border border-blue-200 dark:border-blue-800 rounded-xl px-4 py-3">
//                             <div className="flex items-center gap-3">
//                               <FaTag className="text-blue-600" />

//                               <span className="text-sm text-gray-700 dark:text-gray-300">
//                                 Save extra with Coupon
//                               </span>
//                             </div>

//                             <button
//                               type="button"
//                               onClick={() =>
//                                 document.getElementById("coupon-input")?.focus()
//                               }
//                               className="text-blue-600 font-bold text-sm"
//                             >
//                               APPLY
//                             </button>
//                           </div>

//                           <div className="mt-5 flex items-center gap-3 text-sm">
//                             <FaTruck className="text-blue-600" />

//                             <span className="font-bold text-gray-900 dark:text-white">
//                               EXPRESS
//                             </span>

//                             <span className="text-gray-500 dark:text-gray-400">
//                               Delivery by{" "}
//                               {deliveryDate.toLocaleDateString("en-IN", {
//                                 weekday: "short",

//                                 day: "2-digit",

//                                 month: "short",
//                               })}
//                             </span>

//                             {deliveryCharge === 0 && (
//                               <span className="text-green-600 font-semibold">
//                                 FREE
//                               </span>
//                             )}
//                           </div>
//                         </div>

//                         <div className="grid grid-cols-3 border-t border-gray-200 dark:border-[#3B5B92]">
//                           <button
//                             type="button"
//                             onClick={() => saveForLater(item)}
//                             className="h-14 flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#263653]"
//                           >
//                             <FaBookmark />
//                             Save for later
//                           </button>

//                           <button
//                             type="button"
//                             onClick={() => removeFromCart(item)}
//                             className="h-14 border-x border-gray-200 dark:border-[#3B5B92] flex items-center justify-center gap-2 text-sm font-semibold text-red-500 hover:bg-red-50"
//                           >
//                             <FaTrash />
//                             Remove
//                           </button>

//                           <Link
//                             to={`/details/${item.productId || item.id}`}
//                             state={{
//                               product: item,
//                             }}
//                             className="h-14 flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
//                           >
//                             View details
//                           </Link>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}

//             {/* SAVED FOR LATER */}

//             {savedItems.length > 0 && (
//               <div className="mt-7">
//                 <div className="flex justify-between items-center mb-4">
//                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
//                     Saved for Later
//                   </h2>

//                   <span className="text-sm text-gray-500">
//                     {savedItems.length} items
//                   </span>
//                 </div>

//                 <div className="space-y-4">
//                   {savedItems.map((item) => (
//                     <div
//                       key={item.id}
//                       className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl p-5"
//                     >
//                       <div className="flex gap-5 items-center">
//                         <Link
//                           to={`/details/${item.productId}`}
//                           state={{
//                             product: item,
//                           }}
//                           className="w-28 h-28 shrink-0 bg-gray-50 dark:bg-[#111827] rounded-lg flex items-center justify-center overflow-hidden"
//                         >
//                           <img
//                             src={item.c_img}
//                             alt={item.c_name}
//                             className="w-full h-full object-contain p-2"
//                           />
//                         </Link>

//                         <div className="flex-1">
//                           <Link
//                             to={`/details/${item.productId}`}
//                             state={{
//                               product: item,
//                             }}
//                             className="text-lg font-bold text-gray-900 dark:text-white"
//                           >
//                             {item.c_name}
//                           </Link>

//                           <p className="mt-1 text-sm text-gray-500">
//                             {item.c_shop}
//                           </p>

//                           <p className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
//                             ₹{Number(item.c_price || 0).toLocaleString("en-IN")}
//                           </p>
//                         </div>

//                         <div className="flex flex-col gap-2">
//                           <button
//                             type="button"
//                             onClick={() => moveToCart(item)}
//                             className="px-5 py-2.5 rounded-lg text-blue-600 border border-blue-200 dark:border-blue-800 font-semibold hover:bg-blue-50"
//                           >
//                             Add to Cart
//                           </button>

//                           <button
//                             type="button"
//                             onClick={() => removeSavedItem(item)}
//                             className="px-5 py-2.5 rounded-lg text-red-500 border border-red-200 dark:border-red-800 font-semibold hover:bg-red-50"
//                           >
//                             Remove
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* RIGHT */}

//           {cart.length > 0 && (
//             <div className="lg:sticky lg:top-24 space-y-5">
//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden">
//                 <button
//                   type="button"
//                   onClick={() => setPriceOpen(!priceOpen)}
//                   className="w-full px-6 py-5 flex justify-between items-center border-b border-gray-200 dark:border-[#3B5B92]"
//                 >
//                   <h2 className="text-xl font-bold text-gray-900 dark:text-white">
//                     PRICE DETAILS
//                   </h2>

//                   {priceOpen ? <FaChevronUp /> : <FaChevronDown />}
//                 </button>

//                 {priceOpen && (
//                   <div className="p-6">
//                     <div className="flex justify-between py-3">
//                       <span className="text-gray-500">MRP</span>

//                       <span className="text-gray-900 dark:text-white">
//                         ₹{totals.mrpTotal.toLocaleString("en-IN")}
//                       </span>
//                     </div>

//                     <div className="flex justify-between py-3">
//                       <span className="text-gray-500">Discount</span>

//                       <span className="text-green-600 font-semibold">
//                         - ₹{totals.productDiscount.toLocaleString("en-IN")}
//                       </span>
//                     </div>

//                     <div className="flex justify-between py-3">
//                       <span className="text-gray-500">Delivery Charges</span>

//                       {totals.deliveryCharge === 0 ? (
//                         <span className="text-green-600 font-semibold">
//                           FREE
//                         </span>
//                       ) : (
//                         <span>
//                           ₹{totals.deliveryCharge.toLocaleString("en-IN")}
//                         </span>
//                       )}
//                     </div>

//                     <div className="flex justify-between py-3">
//                       <span className="text-gray-500">Coupon Discount</span>

//                       <span className="text-green-600 font-semibold">
//                         {couponDiscount > 0
//                           ? `- ₹${couponDiscount.toLocaleString("en-IN")}`
//                           : "₹0"}
//                       </span>
//                     </div>

//                     <div className="border-t border-dashed border-gray-300 dark:border-[#3B5B92] my-3" />

//                     <div className="flex justify-between py-3">
//                       <span className="text-lg font-bold text-gray-900 dark:text-white">
//                         Total Amount
//                       </span>

//                       <span className="text-lg font-bold text-gray-900 dark:text-white">
//                         ₹{totalAmount.toLocaleString("en-IN")}
//                       </span>
//                     </div>

//                     <div className="mt-4 rounded-xl bg-green-50 dark:bg-green-500/10 px-4 py-4 text-center">
//                       <span className="text-green-600 font-semibold">
//                         🎉 You'll save ₹{totalSaving.toLocaleString("en-IN")} on
//                         this order!
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* COUPON */}

//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl p-5">
//                 <div className="flex items-center gap-2 mb-3">
//                   <FaTag className="text-blue-600" />

//                   <h3 className="font-bold text-gray-900 dark:text-white">
//                     Apply Coupon
//                   </h3>
//                 </div>

//                 {appliedCoupon ? (
//                   <div className="rounded-xl bg-green-50 dark:bg-green-500/10 border border-green-200 p-4">
//                     <div className="flex justify-between items-center">
//                       <div>
//                         <p className="font-bold text-green-700">
//                           {appliedCoupon.code}
//                         </p>

//                         <p className="text-xs text-green-600 mt-1">
//                           Coupon applied successfully
//                         </p>
//                       </div>

//                       <FaCheckCircle className="text-green-600" />
//                     </div>

//                     <button
//                       type="button"
//                       onClick={removeCoupon}
//                       className="mt-3 text-sm text-red-500 font-semibold"
//                     >
//                       Remove coupon
//                     </button>
//                   </div>
//                 ) : (
//                   <div className="flex gap-2">
//                     <input
//                       id="coupon-input"
//                       type="text"
//                       value={couponCode}
//                       onChange={(e) =>
//                         setCouponCode(e.target.value.toUpperCase())
//                       }
//                       placeholder="Enter coupon code"
//                       className="flex-1 h-11 px-4 rounded-lg border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
//                     />

//                     <button
//                       type="button"
//                       disabled={couponLoading}
//                       onClick={applyCoupon}
//                       className="px-5 h-11 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//                     >
//                       {couponLoading ? "..." : "Apply"}
//                     </button>
//                   </div>
//                 )}
//               </div>

//               {/* SECURITY */}

//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl p-5 flex gap-4">
//                 <div className="w-11 h-11 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center">
//                   <FaShieldAlt className="text-green-600" />
//                 </div>

//                 <div>
//                   <h3 className="font-bold text-gray-900 dark:text-white">
//                     Safe and secure payments
//                   </h3>

//                   <p className="mt-1 text-sm text-gray-500">
//                     Easy returns and secure shopping experience.
//                   </p>
//                 </div>
//               </div>

//               {/* PLACE ORDER */}

//               <button
//                 type="button"
//                 onClick={handlePlaceOrder}
//                 className="w-full h-14 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg flex items-center justify-center gap-3"
//               >
//                 Place Order
//                 <FaArrowRight />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cart;

// import React, { useContext, useEffect, useMemo, useState } from "react";

// import {
//   FaArrowRight,
//   FaBookmark,
//   FaCheckCircle,
//   FaChevronDown,
//   FaChevronUp,
//   FaExclamationCircle,
//   FaHeart,
//   FaMapMarkerAlt,
//   FaMinus,
//   FaPlus,
//   FaShieldAlt,
//   FaShoppingBag,
//   FaTag,
//   FaTrash,
//   FaTruck,
// } from "react-icons/fa";

// import { Link, useNavigate } from "react-router-dom";

// import axios from "axios";

// import toast from "react-hot-toast";

// import { Auth } from "../context/AuthContext";

// import { CartContext } from "../context/CartContext";

// const API_URL = "http://localhost:3000";

// const Cart = () => {
//   const { user } = useContext(Auth);

//   const { cart = [], loadCart } = useContext(CartContext);

//   const navigate = useNavigate();

//   const [savedItems, setSavedItems] = useState([]);

//   const [suggestedProducts, setSuggestedProducts] = useState([]);

//   const [addresses, setAddresses] = useState([]);

//   const [selectedAddress, setSelectedAddress] = useState(null);

//   const [deliveryAvailable, setDeliveryAvailable] = useState(false);

//   const [deliveryMessage, setDeliveryMessage] = useState("");

//   const [couponCode, setCouponCode] = useState("");

//   const [appliedCoupon, setAppliedCoupon] = useState(null);

//   const [couponLoading, setCouponLoading] = useState(false);

//   const [priceOpen, setPriceOpen] = useState(true);
//   const [feesOpen, setFeesOpen] = useState(false);
//   const [discountsOpen, setDiscountsOpen] = useState(false);

//   // Keeps Price Details responsive immediately when quantity changes.
//   const [quantityOverrides, setQuantityOverrides] = useState({});

//   // =========================================================

//   // ADDRESS

//   // =========================================================

//   const getFullAddress = (address) => {
//     if (!address) {
//       return "";
//     }

//     if (address.fullAddress) {
//       return address.fullAddress;
//     }

//     return [
//       address.houseNo,

//       address.area,

//       address.city,

//       address.state,

//       address.pincode,
//     ]

//       .filter(Boolean)

//       .join(", ");
//   };

//   const loadAddresses = async () => {
//     try {
//       const response = await axios.get(`${API_URL}/address`);

//       const data = Array.isArray(response.data) ? response.data : [];

//       setAddresses(data);

//       if (data.length === 0) {
//         setSelectedAddress(null);

//         localStorage.removeItem("selectedAddressId");

//         setDeliveryAvailable(false);

//         setDeliveryMessage("Please add a delivery address.");

//         return;
//       }

//       const savedAddressId = localStorage.getItem("selectedAddressId");

//       let selected = null;

//       if (savedAddressId) {
//         selected = data.find(
//           (address) => String(address.id) === String(savedAddressId),
//         );
//       }

//       if (!selected) {
//         selected = data.find((address) => address.selected === true);
//       }

//       if (!selected) {
//         selected = data[0];
//       }

//       localStorage.setItem("selectedAddressId", String(selected.id));

//       setSelectedAddress(selected);

//       await checkDeliveryAvailability(selected);
//     } catch (error) {
//       console.log("Address loading error:", error);

//       setSelectedAddress(null);

//       setDeliveryAvailable(false);

//       setDeliveryMessage("Unable to load delivery address.");
//     }
//   };

//   const checkDeliveryAvailability = async (address) => {
//     try {
//       if (!address) {
//         setDeliveryAvailable(false);

//         setDeliveryMessage("Please add a delivery address.");

//         return;
//       }

//       const userPincode = String(address.pincode || "")
//         .trim()

//         .replace(/\s/g, "");

//       if (!userPincode) {
//         setDeliveryAvailable(false);

//         setDeliveryMessage("Pincode is missing from this address.");

//         return;
//       }

//       const response = await axios.get(`${API_URL}/deliverySettings`);

//       const settings = response.data;

//       let rawPincodes = "";

//       if (Array.isArray(settings)) {
//         rawPincodes = settings.flatMap(
//           (item) =>
//             item?.deliveryPincodes ||
//             item?.pincodes ||
//             item?.allowedPincodes ||
//             item?.pincode ||
//             [],
//         );
//       } else if (typeof settings === "string") {
//         rawPincodes = settings;
//       } else {
//         rawPincodes =
//           settings?.deliveryPincodes ||
//           settings?.pincodes ||
//           settings?.allowedPincodes ||
//           settings?.pincode ||
//           [];
//       }

//       const allowedPincodes = (
//         Array.isArray(rawPincodes)
//           ? rawPincodes
//           : String(rawPincodes).split(",")
//       )

//         .flatMap((value) => String(value).split(","))

//         .map((pin) => pin.trim().replace(/\s/g, ""))

//         .filter(Boolean);

//       const matched = allowedPincodes.includes(userPincode);

//       if (matched) {
//         setDeliveryAvailable(true);

//         setDeliveryMessage("Delivery available");
//       } else {
//         setDeliveryAvailable(false);

//         setDeliveryMessage(
//           `Delivery is currently not available to pincode ${userPincode}.`,
//         );
//       }
//     } catch (error) {
//       console.log("Delivery settings error:", error);

//       setDeliveryAvailable(false);

//       setDeliveryMessage(
//         "Unable to check delivery availability for this pincode.",
//       );
//     }
//   };

//   // =========================================================

//   // LOAD SAVED ITEMS

//   // =========================================================

//   const loadSavedItems = async () => {
//     if (!user || Object.keys(user).length === 0) {
//       setSavedItems([]);

//       return;
//     }

//     try {
//       const response = await axios.get(`${API_URL}/saveLater`);

//       const records = Array.isArray(response.data) ? response.data : [];

//       const userId = String(user.id || user.email || user.username || "");

//       // "wishlist" records belong to the Wishlist page.

//       // The Cart page shows only Saved for Later records.

//       const items = records.filter(
//         (item) =>
//           item.type !== "wishlist" &&
//           (!item.userId || String(item.userId) === userId),
//       );

//       setSavedItems(items);
//     } catch (error) {
//       console.log("Saved items error:", error);

//       setSavedItems([]);
//     }
//   };

//   // =========================================================

//   // INITIAL LOAD

//   // =========================================================

//   useEffect(() => {
//     loadCart();

//     loadSavedItems();

//     loadAddresses();

//     // Load product suggestions from the existing product collection.
//     axios
//       .get(`${API_URL}/course`)
//       .then((response) => {
//         const products = Array.isArray(response.data) ? response.data : [];
//         setSuggestedProducts(
//           products.filter(
//             (product) => product && (product.id || product.productId),
//           ),
//         );
//       })
//       .catch((error) => {
//         console.log("Product suggestions could not be loaded:", error);
//         setSuggestedProducts([]);
//       });

//     const handleCartUpdate = () => {
//       loadCart();

//       loadSavedItems();
//     };

//     const handleAddressUpdated = () => {
//       loadAddresses();
//     };

//     window.addEventListener("cartUpdated", handleCartUpdate);

//     window.addEventListener("addressUpdated", handleAddressUpdated);

//     return () => {
//       window.removeEventListener("cartUpdated", handleCartUpdate);

//       window.removeEventListener("addressUpdated", handleAddressUpdated);
//     };
//   }, []);

//   // =========================================================

//   // HELPERS

//   // =========================================================

//   const getMRP = (item) => {
//     const price = Number(item.c_price || 0);

//     const mrp = Number(item.c_mrp ?? price);

//     return mrp >= price ? mrp : price;
//   };

//   const getSellingPrice = (item) => {
//     return Number(item.c_price || 0);
//   };

//   const getItemDiscount = (item) => {
//     const mrp = getMRP(item);

//     const price = getSellingPrice(item);

//     return Math.max(0, mrp - price);
//   };

//   const getDiscountPercent = (item) => {
//     const mrp = getMRP(item);

//     const discount = getItemDiscount(item);

//     if (mrp <= 0) {
//       return 0;
//     }

//     return Math.round((discount / mrp) * 100);
//   };

//   const getDeliveryCharge = (item) => {
//     const charge = Number(item.c_deliveryCharge ?? 0);

//     return charge >= 0 ? charge : 0;
//   };

//   const getDeliveryDate = (item) => {
//     const days = Number(item.c_deliveryDays || 5);

//     const date = new Date();

//     date.setDate(date.getDate() + days);

//     return date;
//   };

//   // =========================================================

//   // CART TOTALS

//   // =========================================================

//   const totals = useMemo(() => {
//     let mrpTotal = 0;
//     let sellingTotal = 0;
//     let productDiscount = 0;
//     let deliveryCharge = 0;

//     (Array.isArray(cart) ? cart : []).forEach((item) => {
//       const itemKey = String(item.id);
//       const qty = Math.max(
//         1,
//         Number(quantityOverrides[itemKey] ?? item.qty ?? 1),
//       );
//       const mrp = Number(getMRP(item) || 0);
//       const price = Number(getSellingPrice(item) || 0);
//       const discount = Number(getItemDiscount(item) || 0);
//       const delivery = Number(getDeliveryCharge(item) || 0);

//       mrpTotal += mrp * qty;
//       sellingTotal += price * qty;
//       productDiscount += discount * qty;
//       deliveryCharge += delivery * qty;
//     });

//     return {
//       mrpTotal,
//       sellingTotal,
//       productDiscount,
//       deliveryCharge,
//     };
//   }, [cart, quantityOverrides]);

//   // =========================================================

//   // COUPON

//   // =========================================================

//   const couponDiscount = useMemo(() => {
//     if (!appliedCoupon) {
//       return 0;
//     }

//     const subtotal = totals.sellingTotal;

//     const minimumOrder = Number(appliedCoupon.minimumOrder || 0);

//     if (subtotal < minimumOrder) {
//       return 0;
//     }

//     if (appliedCoupon.type === "percent") {
//       const percentage = Number(appliedCoupon.value || 0);

//       const calculated = (subtotal * percentage) / 100;

//       const maximum = Number(appliedCoupon.maximumDiscount || calculated);

//       return Math.min(calculated, maximum);
//     }

//     return Math.min(Number(appliedCoupon.value || 0), subtotal);
//   }, [appliedCoupon, totals.sellingTotal]);

//   // Flipkart-style order summary: product selling total + platform fee + delivery - coupon.
//   const platformFee = cart.length > 0 ? 10 : 0;

//   const totalAmount = Math.max(
//     0,
//     totals.sellingTotal + platformFee + totals.deliveryCharge - couponDiscount,
//   );

//   const totalSaving = totals.productDiscount + couponDiscount;

//   // =========================================================

//   // UPDATE QUANTITY

//   // =========================================================

//   const updateQuantity = async (item, quantity) => {
//     const nextQuantity = Math.max(1, Number(quantity || 1));
//     const itemKey = String(item.id);
//     const previousQuantity = Math.max(
//       1,
//       Number(quantityOverrides[itemKey] ?? item.qty ?? 1),
//     );

//     // Update the displayed quantity and Price Details immediately.
//     setQuantityOverrides((current) => ({
//       ...current,
//       [itemKey]: nextQuantity,
//     }));

//     try {
//       await axios.patch(`${API_URL}/cart/${item.id}`, {
//         qty: nextQuantity,
//       });

//       await loadCart();
//       window.dispatchEvent(new Event("cartUpdated"));
//     } catch (error) {
//       console.log("Quantity update error:", error);
//       // Roll back the optimistic quantity if saving fails.
//       setQuantityOverrides((current) => {
//         const updated = { ...current };
//         if (previousQuantity === Math.max(1, Number(item.qty || 1))) {
//           delete updated[itemKey];
//         } else {
//           updated[itemKey] = previousQuantity;
//         }
//         return updated;
//       });
//       toast.error("Unable to update quantity");
//     }
//   };

//   // =========================================================

//   // REMOVE CART ITEM

//   // =========================================================

//   const removeFromCart = async (item) => {
//     try {
//       await axios.delete(`${API_URL}/cart/${item.id}`);

//       toast.success("Removed from cart");

//       await loadCart();

//       window.dispatchEvent(new Event("cartUpdated"));
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to remove item");
//     }
//   };

//   // =========================================================

//   // SAVE FOR LATER

//   // =========================================================

//   const addToWishlist = async (item) => {
//     if (!user || Object.keys(user).length === 0) {
//       toast.error("Please login to use wishlist");

//       navigate("/login");

//       return;
//     }

//     try {
//       const userId = String(user.id || user.email || user.username || "");

//       const productId = String(item.productId || item.id);

//       const response = await axios.get(`${API_URL}/saveLater`);

//       const records = Array.isArray(response.data) ? response.data : [];

//       const existing = records.find(
//         (record) =>
//           record.type === "wishlist" &&
//           String(record.userId || "") === userId &&
//           String(record.productId) === productId,
//       );

//       if (!existing) {
//         await axios.post(`${API_URL}/saveLater`, {
//           id: Date.now().toString(),

//           type: "wishlist",

//           userId,

//           productId,

//           c_name: item.c_name,

//           c_shop: item.c_shop || "Abhira & Aura",

//           c_collection: item.c_collection || "",

//           c_price: Number(item.c_price || 0),

//           c_mrp: Number(item.c_mrp || item.c_price || 0),

//           c_discount: item.c_discount || "",

//           c_deliveryCharge: Number(item.c_deliveryCharge || 0),

//           c_deliveryDays: Number(item.c_deliveryDays || 5),

//           c_returnDays: Number(item.c_returnDays || 10),

//           c_rating: Number(item.c_rating || 4.5),

//           c_reviews: Number(item.c_reviews || 120),

//           c_img: item.c_img || "",

//           c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],

//           qty: 1,

//           createdAt: new Date().toISOString(),
//         });
//       }

//       window.dispatchEvent(new Event("wishlistUpdated"));

//       toast.success("Added to wishlist ❤️");
//     } catch (error) {
//       console.log("Wishlist error:", error);

//       toast.error("Unable to add item to wishlist");
//     }
//   };

//   const saveForLater = async (item) => {
//     if (!user || Object.keys(user).length === 0) {
//       toast.error("Please login first");

//       navigate("/login", {
//         state: {
//           returnTo: "/cart",
//         },
//       });

//       return;
//     }

//     try {
//       const productId = String(item.productId || item.courseId || item.id);

//       const userId = String(user.id || user.email || user.username || "");

//       const response = await axios.get(`${API_URL}/saveLater`);

//       const records = Array.isArray(response.data) ? response.data : [];

//       const alreadySaved = records.some(
//         (saved) =>
//           saved.type !== "wishlist" &&
//           (!saved.userId || String(saved.userId) === userId) &&
//           String(saved.productId) === productId,
//       );

//       if (!alreadySaved) {
//         await axios.post(`${API_URL}/saveLater`, {
//           id: Date.now().toString(),

//           type: "saved",

//           userId,

//           productId,

//           c_name: item.c_name,

//           c_shop: item.c_shop || "Abhira & Aura",

//           c_collection: item.c_collection || "",

//           c_price: Number(item.c_price || 0),

//           c_mrp: Number(item.c_mrp || item.c_price || 0),

//           c_discount: item.c_discount || "",

//           c_deliveryCharge: Number(item.c_deliveryCharge || 0),

//           c_deliveryDays: Number(item.c_deliveryDays || 5),

//           c_returnDays: Number(item.c_returnDays || 10),

//           c_rating: Number(item.c_rating || 4.5),

//           c_reviews: Number(item.c_reviews || 120),

//           c_img: item.c_img || "",

//           c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],

//           qty: Math.max(1, Number(item.qty || 1)),
//         });
//       }

//       await axios.delete(`${API_URL}/cart/${item.id}`);

//       toast.success("Saved for later");

//       await loadCart();

//       await loadSavedItems();

//       window.dispatchEvent(new Event("cartUpdated"));
//     } catch (error) {
//       console.log("Save for later error:", error);

//       toast.error("Unable to save item");
//     }
//   };

//   // =========================================================

//   // REMOVE SAVED ITEM

//   // =========================================================

//   const removeSavedItem = async (item) => {
//     try {
//       await axios.delete(`${API_URL}/saveLater/${item.id}`);

//       toast.success("Removed from saved items");

//       await loadSavedItems();
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to remove saved item");
//     }
//   };

//   // =========================================================

//   // MOVE TO CART

//   // =========================================================

//   const moveToCart = async (item) => {
//     if (!user || Object.keys(user).length === 0) {
//       toast.error("Please login first");

//       navigate("/login", {
//         state: {
//           returnTo: "/cart",
//         },
//       });

//       return;
//     }

//     try {
//       const userId = String(user.id || user.email || user.username || "");

//       const productId = String(item.productId || item.id);

//       const response = await axios.get(`${API_URL}/cart`);

//       const cartRecords = Array.isArray(response.data) ? response.data : [];

//       const existing = cartRecords.find(
//         (cartItem) =>
//           String(cartItem.productId) === productId &&
//           String(cartItem.userId || "") === userId,
//       );

//       if (existing) {
//         // Moving a saved item should NOT unexpectedly double the quantity.

//         // Keep the existing cart quantity unchanged.

//         await axios.patch(`${API_URL}/cart/${existing.id}`, {
//           qty: Math.max(1, Number(existing.qty || 1)),
//         });
//       } else {
//         await axios.post(`${API_URL}/cart`, {
//           id: Date.now().toString(),

//           userId,

//           productId,

//           c_name: item.c_name,

//           c_shop: item.c_shop || "Abhira & Aura",

//           c_collection: item.c_collection || "",

//           c_price: Number(item.c_price || 0),

//           c_mrp: Number(item.c_mrp || item.c_price || 0),

//           c_discount: item.c_discount || "",

//           c_deliveryCharge: Number(item.c_deliveryCharge || 0),

//           c_deliveryDays: Number(item.c_deliveryDays || 5),

//           c_returnDays: Number(item.c_returnDays || 10),

//           c_rating: Number(item.c_rating || 4.5),

//           c_reviews: Number(item.c_reviews || 120),

//           c_img: item.c_img || "",

//           c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],

//           qty: Math.max(1, Number(item.qty || 1)),
//         });
//       }

//       await axios.delete(`${API_URL}/saveLater/${item.id}`);

//       toast.success("Added to cart 🛒");

//       await loadCart();

//       await loadSavedItems();

//       window.dispatchEvent(new Event("cartUpdated"));
//     } catch (error) {
//       console.log("Move to cart error:", error);

//       toast.error("Unable to add item to cart");
//     }
//   };

//   // Add a suggested product to the cart without creating duplicate rows.
//   const addSuggestedProduct = async (product) => {
//     if (!user || Object.keys(user).length === 0) {
//       toast.error("Please login first");
//       navigate("/login", { state: { returnTo: "/cart" } });
//       return;
//     }

//     try {
//       const userId = String(user.id || user.email || user.username || "");
//       const productId = String(product.productId || product.id);
//       const response = await axios.get(`${API_URL}/cart`);
//       const records = Array.isArray(response.data) ? response.data : [];
//       const existing = records.find(
//         (row) =>
//           String(row.productId || row.id) === productId &&
//           String(row.userId || "") === userId,
//       );

//       if (existing) {
//         const nextQty = Math.max(1, Number(existing.qty || 1)) + 1;
//         await axios.patch(`${API_URL}/cart/${existing.id}`, {
//           qty: nextQty,
//           userId,
//         });
//       } else {
//         await axios.post(`${API_URL}/cart`, {
//           id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
//           userId,
//           productId,
//           c_name: product.c_name || product.name || "Product",
//           c_shop: product.c_shop || "Abhira & Aura",
//           c_collection: product.c_collection || "",
//           c_price: Number(product.c_price || 0),
//           c_mrp: Number(product.c_mrp || product.c_price || 0),
//           c_discount: product.c_discount || "",
//           c_deliveryCharge: Number(product.c_deliveryCharge || 0),
//           c_deliveryDays: Number(product.c_deliveryDays || 5),
//           c_returnDays: Number(product.c_returnDays || 10),
//           c_rating: Number(product.c_rating || 4.5),
//           c_reviews: Number(product.c_reviews || 120),
//           c_img: product.c_img || product.image || "",
//           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
//           qty: 1,
//         });
//       }

//       await loadCart();
//       window.dispatchEvent(new Event("cartUpdated"));
//       toast.success("Product added to cart");
//     } catch (error) {
//       console.error("Add suggested product error:", error);
//       toast.error("Unable to add this product");
//     }
//   };

//   // =========================================================

//   // APPLY COUPON

//   // =========================================================

//   const applyCoupon = async () => {
//     if (!couponCode.trim()) {
//       toast.error("Enter a coupon code");

//       return;
//     }

//     try {
//       setCouponLoading(true);

//       const response = await axios.get(`${API_URL}/coupons`);

//       const coupon = response.data.find(
//         (item) =>
//           String(item.code).toUpperCase() === couponCode.trim().toUpperCase() &&
//           item.active === true,
//       );

//       if (!coupon) {
//         toast.error("Invalid coupon");

//         return;
//       }

//       const minimumOrder = Number(coupon.minimumOrder || 0);

//       if (totals.sellingTotal < minimumOrder) {
//         toast.error(
//           `Minimum order ₹${minimumOrder.toLocaleString("en-IN")} required`,
//         );

//         return;
//       }

//       setAppliedCoupon(coupon);

//       toast.success(`${coupon.code} applied`);
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to apply coupon");
//     } finally {
//       setCouponLoading(false);
//     }
//   };

//   // =========================================================

//   // REMOVE COUPON

//   // =========================================================

//   const removeCoupon = () => {
//     setAppliedCoupon(null);

//     setCouponCode("");

//     toast.success("Coupon removed");
//   };

//   // =========================================================

//   // CHANGE ADDRESS

//   // =========================================================

//   const handleChangeAddress = () => {
//     navigate("/saved-address", {
//       state: {
//         returnTo: "/cart",
//       },
//     });
//   };

//   // =========================================================

//   // PLACE ORDER

//   // =========================================================

//   const handlePlaceOrder = () => {
//     if (cart.length === 0) {
//       toast.error("Your cart is empty");

//       return;
//     }

//     if (!selectedAddress) {
//       toast.error("Please add a delivery address before payment");

//       navigate("/saved-address", {
//         state: {
//           returnTo: "/cart",
//         },
//       });

//       return;
//     }

//     if (!deliveryAvailable) {
//       toast.error("Delivery is not available for this pincode");

//       return;
//     }

//     navigate("/checkout");
//   };

//   // =========================================================

//   // EMPTY CART

//   // =========================================================

//   if (cart.length === 0 && savedItems.length === 0) {
//     return (
//       <div className="min-h-screen bg-gray-50 dark:bg-[#111827] flex items-center justify-center px-5">
//         <div className="text-center">
//           <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//             <FaShoppingBag className="text-blue-600 text-3xl" />
//           </div>

//           <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
//             Your Cart is Empty
//           </h1>

//           <p className="mt-3 text-gray-500 dark:text-gray-400">
//             Add something you love to your cart.
//           </p>

//           <Link
//             to="/designs"
//             className="inline-flex items-center gap-2 mt-7 px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//           >
//             Explore Designs
//             <FaArrowRight />
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   // =========================================================

//   // MAIN

//   // =========================================================

//   return (
//     <div className="min-h-screen w-full overflow-x-clip bg-gray-50 dark:bg-[#111827] px-4 sm:px-6 py-8">
//       <div className="w-full max-w-7xl mx-auto">
//         <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-5 items-start">
//           {/* LEFT */}

//           <div className="min-w-0 w-full">
//             {/* ADDRESS */}

//             {cart.length > 0 && (
//               <div className="mb-5 bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl">
//                 <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                   <div className="flex gap-3">
//                     <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//                       <FaMapMarkerAlt className="text-blue-600" />
//                     </div>

//                     <div>
//                       <p className="text-sm font-semibold text-gray-900 dark:text-white">
//                         Deliver to
//                       </p>

//                       {selectedAddress ? (
//                         <>
//                           <p className="mt-1 font-bold text-gray-900 dark:text-white">
//                             {selectedAddress.name}{" "}
//                             <span className="font-medium text-gray-500">
//                               {selectedAddress.pincode}
//                             </span>
//                           </p>

//                           <p className="text-sm text-gray-500 dark:text-gray-400">
//                             {getFullAddress(selectedAddress)}
//                           </p>

//                           {deliveryAvailable && (
//                             <p className="mt-2 text-sm font-semibold text-green-600 dark:text-green-400">
//                               Delivery available for this pincode
//                             </p>
//                           )}

//                           {!deliveryAvailable && deliveryMessage && (
//                             <p className="mt-2 text-sm font-semibold text-red-500 dark:text-red-400">
//                               {deliveryMessage}
//                             </p>
//                           )}
//                         </>
//                       ) : (
//                         <p className="text-sm text-red-500">
//                           No delivery address selected
//                         </p>
//                       )}
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={handleChangeAddress}
//                     className="px-5 py-2.5 rounded-lg border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-500/10"
//                   >
//                     {selectedAddress ? "Change" : "Add Address"}
//                   </button>
//                 </div>
//               </div>
//             )}

//             {cart.length === 0 && savedItems.length > 0 && (
//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-2xl shadow-sm p-7 sm:p-9 text-center">
//                 <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//                   <FaShoppingBag className="text-blue-600 dark:text-blue-400 text-3xl" />
//                 </div>

//                 <h1 className="mt-5 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
//                   Your Cart is Empty
//                 </h1>

//                 <p className="mt-2 text-gray-500 dark:text-gray-400">
//                   You still have saved items below. Add one to your cart when
//                   you are ready.
//                 </p>

//                 <Link
//                   to="/designs"
//                   className="inline-flex items-center gap-2 mt-5 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
//                 >
//                   Continue Shopping
//                   <FaArrowRight />
//                 </Link>
//               </div>
//             )}

//             {cart.length > 0 && (
//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden">
//                 <div className="px-6 py-5 border-b border-gray-200 dark:border-[#3B5B92] flex justify-between">
//                   <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//                     My Cart
//                   </h1>

//                   <span className="text-sm text-gray-500">
//                     {cart.length} {cart.length === 1 ? "item" : "items"}
//                   </span>
//                 </div>

//                 <div className="p-5 space-y-5">
//                   {cart.map((item) => {
//                     const qty = Math.max(
//                       1,
//                       Number(
//                         quantityOverrides[String(item.id)] ?? item.qty ?? 1,
//                       ),
//                     );

//                     const mrp = getMRP(item);

//                     const price = getSellingPrice(item);

//                     const discount = getItemDiscount(item);

//                     const discountPercent = getDiscountPercent(item);

//                     const deliveryCharge = getDeliveryCharge(item);

//                     const deliveryDate = getDeliveryDate(item);

//                     return (
//                       <div
//                         key={item.id}
//                         className="border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden"
//                       >
//                         <div className="p-5">
//                           <div className="flex gap-5">
//                             <Link
//                               to={`/details/${item.productId || item.id}`}
//                               state={{
//                                 product: item,
//                               }}
//                               className="w-32 h-32 shrink-0 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#3B5B92] flex items-center justify-center overflow-hidden"
//                             >
//                               <img
//                                 src={item.c_img}
//                                 alt={item.c_name}
//                                 className="w-full h-full object-contain p-2"
//                               />
//                             </Link>

//                             <div className="flex-1 min-w-0">
//                               <div className="flex justify-between gap-3">
//                                 <div>
//                                   <Link
//                                     to={`/details/${item.productId || item.id}`}
//                                     state={{
//                                       product: item,
//                                     }}
//                                     className="text-lg font-bold text-gray-900 dark:text-white hover:text-blue-600"
//                                   >
//                                     {item.c_name}
//                                   </Link>

//                                   <p className="mt-1 text-sm text-gray-500">
//                                     {item.c_shop || "Abhira & Aura"}
//                                   </p>
//                                 </div>
//                               </div>

//                               <div className="mt-3 flex items-center gap-2">
//                                 <span className="px-2 py-1 rounded bg-green-600 text-white text-xs font-bold">
//                                   {item.c_rating || 4.5} ★
//                                 </span>

//                                 <span className="text-sm text-gray-500">
//                                   ({item.c_reviews || 120} Ratings)
//                                 </span>
//                               </div>

//                               <div className="mt-4 flex flex-wrap items-center gap-3">
//                                 <span className="text-2xl font-bold text-gray-900 dark:text-white">
//                                   ₹{(price * qty).toLocaleString("en-IN")}
//                                 </span>

//                                 {mrp > price && (
//                                   <span className="text-sm text-gray-400 line-through">
//                                     ₹{(mrp * qty).toLocaleString("en-IN")}
//                                   </span>
//                                 )}

//                                 {discountPercent > 0 && (
//                                   <span className="text-sm font-bold text-green-600">
//                                     {discountPercent}% off
//                                   </span>
//                                 )}
//                               </div>

//                               <div className="mt-4 flex items-center gap-3">
//                                 <span className="text-sm text-gray-500">
//                                   Qty:
//                                 </span>

//                                 <div className="flex items-center border border-gray-300 dark:border-[#3B5B92] rounded-lg overflow-hidden">
//                                   <button
//                                     type="button"
//                                     disabled={qty <= 1}
//                                     onClick={() =>
//                                       updateQuantity(item, qty - 1)
//                                     }
//                                     className="w-10 h-9 flex items-center justify-center disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-[#263653]"
//                                   >
//                                     <FaMinus className="text-xs" />
//                                   </button>

//                                   <span className="w-12 h-9 flex items-center justify-center border-x border-gray-300 dark:border-[#3B5B92] font-semibold text-gray-900 dark:text-white">
//                                     {qty}
//                                   </span>

//                                   <button
//                                     type="button"
//                                     onClick={() =>
//                                       updateQuantity(item, qty + 1)
//                                     }
//                                     className="w-10 h-9 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#263653]"
//                                   >
//                                     <FaPlus className="text-xs" />
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>

//                           <div className="mt-5 flex items-center justify-between border border-blue-200 dark:border-blue-800 rounded-xl px-4 py-3">
//                             <div className="flex items-center gap-3">
//                               <FaTag className="text-blue-600" />

//                               <span className="text-sm text-gray-700 dark:text-gray-300">
//                                 Save extra with Coupon
//                               </span>
//                             </div>

//                             <button
//                               type="button"
//                               onClick={() =>
//                                 document.getElementById("coupon-input")?.focus()
//                               }
//                               className="text-blue-600 font-bold text-sm"
//                             >
//                               APPLY
//                             </button>
//                           </div>

//                           <div className="mt-5 flex items-center gap-3 text-sm">
//                             <FaTruck className="text-blue-600" />

//                             <span className="font-bold text-gray-900 dark:text-white">
//                               EXPRESS
//                             </span>

//                             <span className="text-gray-500 dark:text-gray-400">
//                               Delivery by{" "}
//                               {deliveryDate.toLocaleDateString("en-IN", {
//                                 weekday: "short",

//                                 day: "2-digit",

//                                 month: "short",
//                               })}
//                             </span>

//                             {deliveryCharge === 0 && (
//                               <span className="text-green-600 font-semibold">
//                                 FREE
//                               </span>
//                             )}
//                           </div>
//                         </div>

//                         <div className="grid grid-cols-3 border-t border-gray-200 dark:border-[#3B5B92]">
//                           <button
//                             type="button"
//                             onClick={() => saveForLater(item)}
//                             className="h-14 flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#263653]"
//                           >
//                             <FaBookmark />
//                             Save for later
//                           </button>

//                           <button
//                             type="button"
//                             onClick={() => removeFromCart(item)}
//                             className="h-14 border-x border-gray-200 dark:border-[#3B5B92] flex items-center justify-center gap-2 text-sm font-semibold text-red-500 hover:bg-red-50"
//                           >
//                             <FaTrash />
//                             Remove
//                           </button>

//                           <Link
//                             to={`/details/${item.productId || item.id}`}
//                             state={{
//                               product: item,
//                             }}
//                             className="h-14 flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
//                           >
//                             View details
//                           </Link>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}

//             {/* PRODUCT SUGGESTIONS */}
//             {suggestedProducts.filter((product) => {
//               const pid = String(product.productId || product.id);
//               return !cart.some(
//                 (item) => String(item.productId || item.id) === pid,
//               );
//             }).length > 0 && (
//               <section className="mt-7 bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden">
//                 <div className="px-5 py-4 border-b border-gray-200 dark:border-[#3B5B92]">
//                   <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
//                     Recently Viewed / Items you may have missed
//                   </h2>
//                   <p className="mt-1 text-sm text-gray-500">
//                     Recently viewed and recommended products from Abhira & Aura.
//                   </p>
//                 </div>
//                 <div className="flex gap-4 overflow-x-auto p-4">
//                   {suggestedProducts
//                     .filter((product) => {
//                       const pid = String(product.productId || product.id);
//                       return !cart.some(
//                         (item) => String(item.productId || item.id) === pid,
//                       );
//                     })
//                     .slice(0, 12)
//                     .map((product) => {
//                       const productId = String(product.productId || product.id);
//                       const productName =
//                         product.c_name || product.name || "Product";
//                       const productPrice = Number(product.c_price || 0);
//                       const productMrp = Math.max(
//                         productPrice,
//                         Number(product.c_mrp || productPrice),
//                       );
//                       const productImage = product.c_img || product.image || "";
//                       const discount =
//                         productMrp > 0
//                           ? Math.round(
//                               ((productMrp - productPrice) / productMrp) * 100,
//                             )
//                           : 0;
//                       return (
//                         <article
//                           key={productId}
//                           className="w-40 sm:w-44 shrink-0 border border-gray-200 dark:border-[#3B5B92] rounded-lg p-3 flex flex-col"
//                         >
//                           <Link
//                             to={`/details/${productId}`}
//                             state={{ product }}
//                             className="h-32 flex items-center justify-center bg-gray-50 dark:bg-[#111827] rounded-md overflow-hidden"
//                           >
//                             {productImage ? (
//                               <img
//                                 src={productImage}
//                                 alt={productName}
//                                 className="w-full h-full object-contain p-2"
//                               />
//                             ) : (
//                               <FaShoppingBag className="text-gray-400 text-3xl" />
//                             )}
//                           </Link>
//                           <Link
//                             to={`/details/${productId}`}
//                             state={{ product }}
//                             className="mt-3 text-sm text-gray-800 dark:text-gray-100 font-medium leading-5 line-clamp-2"
//                           >
//                             {productName}
//                           </Link>
//                           <div className="mt-2 flex flex-wrap items-center gap-2">
//                             <strong className="text-sm text-gray-900 dark:text-white">
//                               ₹{productPrice.toLocaleString("en-IN")}
//                             </strong>
//                             {productMrp > productPrice && (
//                               <span className="text-xs text-gray-400 line-through">
//                                 ₹{productMrp.toLocaleString("en-IN")}
//                               </span>
//                             )}
//                           </div>
//                           {discount > 0 && (
//                             <span className="mt-1 text-xs font-semibold text-green-600">
//                               {discount}% off
//                             </span>
//                           )}
//                           <button
//                             type="button"
//                             onClick={() => addSuggestedProduct(product)}
//                             className="mt-auto pt-3"
//                           >
//                             <span className="block mt-3 w-full rounded-md border border-blue-600 px-2 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10">
//                               Add to Cart
//                             </span>
//                           </button>
//                         </article>
//                       );
//                     })}
//                 </div>
//               </section>
//             )}

//             {/* SAVED FOR LATER */}
//             {savedItems.length > 0 && (
//               <section className="mt-7 bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden">
//                 <div className="px-5 py-4 border-b border-gray-200 dark:border-[#3B5B92] flex items-center justify-between">
//                   <h2 className="text-xl font-bold text-gray-900 dark:text-white">
//                     Saved For Later ({savedItems.length})
//                   </h2>
//                 </div>

//                 <div className="divide-y divide-gray-200 dark:divide-[#3B5B92]">
//                   {savedItems.map((item) => {
//                     const savedPrice = Number(item.c_price || item.price || 0);
//                     const savedMrp = Math.max(
//                       savedPrice,
//                       Number(item.c_mrp || item.mrp || savedPrice),
//                     );
//                     const savedDiscount =
//                       savedMrp > 0
//                         ? Math.round(((savedMrp - savedPrice) / savedMrp) * 100)
//                         : 0;
//                     const savedProductId = item.productId || item.id;

//                     return (
//                       <article
//                         key={item.id}
//                         className="bg-white dark:bg-[#172033]"
//                       >
//                         <div className="flex gap-4 p-4 sm:p-5 items-start sm:items-center">
//                           <Link
//                             to={`/details/${savedProductId}`}
//                             state={{ product: item }}
//                             className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-md bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#3B5B92] flex items-center justify-center overflow-hidden"
//                           >
//                             {item.c_img || item.image ? (
//                               <img
//                                 src={item.c_img || item.image}
//                                 alt={
//                                   item.c_name || item.name || "Saved product"
//                                 }
//                                 className="w-full h-full object-contain p-2"
//                               />
//                             ) : (
//                               <FaShoppingBag className="text-gray-400 text-2xl" />
//                             )}
//                           </Link>

//                           <div className="flex-1 min-w-0">
//                             <Link
//                               to={`/details/${savedProductId}`}
//                               state={{ product: item }}
//                               className="font-medium text-gray-900 dark:text-white hover:text-blue-600 line-clamp-2"
//                             >
//                               {item.c_name || item.name || "Product"}
//                             </Link>
//                             <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
//                               {item.c_shop || "Abhira & Aura"}
//                             </p>
//                             <div className="mt-2 flex items-center gap-2 flex-wrap">
//                               <strong className="text-base text-gray-900 dark:text-white">
//                                 ₹{savedPrice.toLocaleString("en-IN")}
//                               </strong>
//                               {savedMrp > savedPrice && (
//                                 <span className="text-sm text-gray-400 line-through">
//                                   ₹{savedMrp.toLocaleString("en-IN")}
//                                 </span>
//                               )}
//                               {savedDiscount > 0 && (
//                                 <span className="text-xs font-semibold text-green-600">
//                                   {savedDiscount}% off
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                         </div>

//                         <div className="grid grid-cols-2 border-t border-gray-200 dark:border-[#3B5B92]">
//                           <button
//                             type="button"
//                             onClick={() => moveToCart(item)}
//                             className="h-12 flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-[#263653]"
//                           >
//                             <FaShoppingBag className="text-gray-500" />
//                             Move to cart
//                           </button>
//                           <button
//                             type="button"
//                             onClick={() => removeSavedItem(item)}
//                             className="h-12 border-l border-gray-200 dark:border-[#3B5B92] flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-500/10"
//                           >
//                             <FaTrash className="text-gray-500" />
//                             Remove
//                           </button>
//                         </div>
//                       </article>
//                     );
//                   })}
//                 </div>
//               </section>
//             )}
//           </div>

//           {/* RIGHT */}

//           {cart.length > 0 && (
//             <div className="min-w-0 w-full space-y-5 self-start h-fit lg:sticky lg:top-4">
//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-sm overflow-hidden shadow-sm">
//                 <button
//                   type="button"
//                   onClick={() => setPriceOpen((open) => !open)}
//                   className="w-full bg-gray-100 dark:bg-[#202b40] px-5 py-3 border-b border-gray-200 dark:border-[#3B5B92] flex items-center justify-between text-left"
//                 >
//                   <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
//                     Price Details
//                   </h2>
//                   {priceOpen ? (
//                     <FaChevronUp className="text-gray-700 dark:text-gray-200" />
//                   ) : (
//                     <FaChevronDown className="text-gray-700 dark:text-gray-200" />
//                   )}
//                 </button>

//                 {priceOpen && (
//                   <div className="px-5 py-4 text-sm">
//                     <div className="flex items-center justify-between py-3 gap-4">
//                       <span className="text-gray-700 dark:text-gray-300 underline decoration-dotted underline-offset-2">
//                         MRP (incl. of all taxes)
//                       </span>
//                       <span className="text-gray-900 dark:text-white">
//                         ₹{totals.mrpTotal.toLocaleString("en-IN")}
//                       </span>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => setFeesOpen((open) => !open)}
//                       className="w-full flex items-center justify-between py-3 text-left text-gray-800 dark:text-gray-200"
//                     >
//                       <span>Fees</span>
//                       {feesOpen ? (
//                         <FaChevronUp className="text-xs" />
//                       ) : (
//                         <FaChevronDown className="text-xs" />
//                       )}
//                     </button>
//                     {feesOpen && (
//                       <div className="border-b border-dashed border-gray-200 dark:border-[#3B5B92] pb-2">
//                         <div className="flex justify-between py-2 text-gray-500 gap-4">
//                           <span className="underline decoration-dotted underline-offset-2">
//                             Platform Fee
//                           </span>
//                           <span>₹{platformFee.toLocaleString("en-IN")}</span>
//                         </div>
//                         {totals.deliveryCharge > 0 && (
//                           <div className="flex justify-between py-2 text-gray-500 gap-4">
//                             <span>Delivery Charges</span>
//                             <span>
//                               ₹{totals.deliveryCharge.toLocaleString("en-IN")}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                     )}

//                     <button
//                       type="button"
//                       onClick={() => setDiscountsOpen((open) => !open)}
//                       className="w-full flex items-center justify-between py-3 text-left text-gray-800 dark:text-gray-200"
//                     >
//                       <span>Discounts</span>
//                       {discountsOpen ? (
//                         <FaChevronUp className="text-xs" />
//                       ) : (
//                         <FaChevronDown className="text-xs" />
//                       )}
//                     </button>
//                     {discountsOpen && (
//                       <div className="border-b border-gray-200 dark:border-[#3B5B92] pb-2">
//                         <div className="flex justify-between py-2 text-gray-500 gap-4">
//                           <span>Discount on MRP</span>
//                           <span className="text-green-600">
//                             - ₹{totals.productDiscount.toLocaleString("en-IN")}
//                           </span>
//                         </div>
//                         <div className="flex justify-between py-2 text-gray-500 gap-4">
//                           <span className="underline decoration-dotted underline-offset-2">
//                             Coupons Applied ({appliedCoupon ? 1 : 0})
//                           </span>
//                           <span className="text-green-600">
//                             - ₹{couponDiscount.toLocaleString("en-IN")}
//                           </span>
//                         </div>
//                       </div>
//                     )}

//                     <div className="border-t border-gray-300 dark:border-[#3B5B92] mt-2 pt-4 flex items-center justify-between gap-4">
//                       <span className="font-medium text-gray-900 dark:text-white">
//                         Total Amount
//                       </span>
//                       <span className="font-medium text-gray-900 dark:text-white">
//                         ₹{totalAmount.toLocaleString("en-IN")}
//                       </span>
//                     </div>

//                     <div className="mt-4 rounded-md bg-emerald-50 dark:bg-emerald-500/10 px-3 py-3 text-center text-emerald-700 dark:text-emerald-400">
//                       <span>
//                         You'll save{" "}
//                         <strong>₹{totalSaving.toLocaleString("en-IN")}</strong>{" "}
//                         on this order!
//                       </span>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* COUPON

//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl p-5">
//                 <div className="flex items-center gap-2 mb-3">
//                   <FaTag className="text-blue-600" />

//                   <h3 className="font-bold text-gray-900 dark:text-white">
//                     Apply Coupon
//                   </h3>
//                 </div>

//                 {appliedCoupon ? (
//                   <div className="rounded-xl bg-green-50 dark:bg-green-500/10 border border-green-200 p-4">
//                     <div className="flex justify-between items-center">
//                       <div>
//                         <p className="font-bold text-green-700">
//                           {appliedCoupon.code}
//                         </p>

//                         <p className="text-xs text-green-600 mt-1">
//                           Coupon applied successfully
//                         </p>
//                       </div>

//                       <FaCheckCircle className="text-green-600" />
//                     </div>

//                     <button
//                       type="button"
//                       onClick={removeCoupon}
//                       className="mt-3 text-sm text-red-500 font-semibold"
//                     >
//                       Remove coupon
//                     </button>
//                   </div>
//                 ) : (
//                   <div className="flex gap-2">
//                     <input
//                       id="coupon-input"
//                       type="text"
//                       value={couponCode}
//                       onChange={(e) =>
//                         setCouponCode(e.target.value.toUpperCase())
//                       }
//                       placeholder="Enter coupon code"
//                       className="flex-1 h-11 px-4 rounded-lg border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
//                     />

//                     <button
//                       type="button"
//                       disabled={couponLoading}
//                       onClick={applyCoupon}
//                       className="px-5 h-11 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//                     >
//                       {couponLoading ? "..." : "Apply"}
//                     </button>
//                   </div>
//                 )}
//               </div> */}

//               {/* SECURITY */}

//               <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl p-5 flex gap-4">
//                 <div className="w-11 h-11 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center">
//                   <FaShieldAlt className="text-green-600" />
//                 </div>

//                 <div>
//                   <h3 className="font-bold text-gray-900 dark:text-white">
//                     Safe and secure payments
//                   </h3>

//                   <p className="mt-1 text-sm text-gray-500">
//                     Easy returns and secure shopping experience.
//                   </p>
//                 </div>
//               </div>

//               {/* CHECKOUT BAR: total on the left, Place Order on the right */}
//               <div className="w-full bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] shadow-sm rounded-sm p-2 flex items-center justify-between gap-3">
//                 <div className="min-w-0 pl-2">
//                   <div className="text-xs text-gray-400 line-through">
//                     ₹{totals.mrpTotal.toLocaleString("en-IN")}
//                   </div>
//                   <div className="text-xl font-semibold text-gray-900 dark:text-white leading-tight">
//                     ₹{totalAmount.toLocaleString("en-IN")}
//                   </div>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={handlePlaceOrder}
//                   className="shrink-0 min-w-[150px] sm:min-w-[190px] h-12 px-5 rounded-sm bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold text-base flex items-center justify-center gap-2"
//                 >
//                   Place Order
//                   <FaArrowRight />
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cart;

import React, { useContext, useEffect, useMemo, useState } from "react";

import {
  FaArrowRight,
  FaBookmark,
  FaCheckCircle,
  FaChevronDown,
  FaChevronUp,
  FaExclamationCircle,
  FaHeart,
  FaMapMarkerAlt,
  FaMinus,
  FaPlus,
  FaShieldAlt,
  FaShoppingBag,
  FaTag,
  FaTrash,
  FaTruck,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";

import axios from "axios";

import toast from "react-hot-toast";

import { Auth } from "../context/AuthContext";

import { CartContext } from "../context/CartContext";

const API_URL = "https://abhira-aura-api.onrender.com";

const Cart = () => {
  const { user } = useContext(Auth);

  const { cart = [], loadCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [savedItems, setSavedItems] = useState([]);

  const [suggestedProducts, setSuggestedProducts] = useState([]);

  const [addresses, setAddresses] = useState([]);

  const [selectedAddress, setSelectedAddress] = useState(null);

  const [deliveryAvailable, setDeliveryAvailable] = useState(false);

  const [deliveryMessage, setDeliveryMessage] = useState("");

  const [couponCode, setCouponCode] = useState("");

  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const [couponLoading, setCouponLoading] = useState(false);

  const [priceOpen, setPriceOpen] = useState(true);
  const [feesOpen, setFeesOpen] = useState(false);
  const [discountsOpen, setDiscountsOpen] = useState(false);

  // Keeps Price Details responsive immediately when quantity changes.
  const [quantityOverrides, setQuantityOverrides] = useState({});

  // =========================================================

  // ADDRESS

  // =========================================================

  const getFullAddress = (address) => {
    if (!address) {
      return "";
    }

    if (address.fullAddress) {
      return address.fullAddress;
    }

    return [
      address.houseNo,

      address.area,

      address.city,

      address.state,

      address.pincode,
    ]

      .filter(Boolean)

      .join(", ");
  };

  const loadAddresses = async () => {
    try {
      const response = await axios.get(`${API_URL}/address`);

      const data = Array.isArray(response.data) ? response.data : [];

      setAddresses(data);

      if (data.length === 0) {
        setSelectedAddress(null);

        localStorage.removeItem("selectedAddressId");

        setDeliveryAvailable(false);

        setDeliveryMessage("Please add a delivery address.");

        return;
      }

      const savedAddressId = localStorage.getItem("selectedAddressId");

      let selected = null;

      if (savedAddressId) {
        selected = data.find(
          (address) => String(address.id) === String(savedAddressId),
        );
      }

      if (!selected) {
        selected = data.find((address) => address.selected === true);
      }

      if (!selected) {
        selected = data[0];
      }

      localStorage.setItem("selectedAddressId", String(selected.id));

      setSelectedAddress(selected);

      await checkDeliveryAvailability(selected);
    } catch (error) {
      console.log("Address loading error:", error);

      setSelectedAddress(null);

      setDeliveryAvailable(false);

      setDeliveryMessage("Unable to load delivery address.");
    }
  };

  const checkDeliveryAvailability = async (address) => {
    try {
      if (!address) {
        setDeliveryAvailable(false);

        setDeliveryMessage("Please add a delivery address.");

        return;
      }

      const userPincode = String(address.pincode || "")
        .trim()

        .replace(/\s/g, "");

      if (!userPincode) {
        setDeliveryAvailable(false);

        setDeliveryMessage("Pincode is missing from this address.");

        return;
      }

      const response = await axios.get(`${API_URL}/deliverySettings`);

      const settings = response.data;

      let rawPincodes = "";

      if (Array.isArray(settings)) {
        rawPincodes = settings.flatMap(
          (item) =>
            item?.deliveryPincodes ||
            item?.pincodes ||
            item?.allowedPincodes ||
            item?.pincode ||
            [],
        );
      } else if (typeof settings === "string") {
        rawPincodes = settings;
      } else {
        rawPincodes =
          settings?.deliveryPincodes ||
          settings?.pincodes ||
          settings?.allowedPincodes ||
          settings?.pincode ||
          [];
      }

      const allowedPincodes = (
        Array.isArray(rawPincodes)
          ? rawPincodes
          : String(rawPincodes).split(",")
      )

        .flatMap((value) => String(value).split(","))

        .map((pin) => pin.trim().replace(/\s/g, ""))

        .filter(Boolean);

      const matched = allowedPincodes.includes(userPincode);

      if (matched) {
        setDeliveryAvailable(true);

        setDeliveryMessage("Delivery available");
      } else {
        setDeliveryAvailable(false);

        setDeliveryMessage(
          `Delivery is currently not available to pincode ${userPincode}.`,
        );
      }
    } catch (error) {
      console.log("Delivery settings error:", error);

      setDeliveryAvailable(false);

      setDeliveryMessage(
        "Unable to check delivery availability for this pincode.",
      );
    }
  };

  // =========================================================

  // LOAD SAVED ITEMS

  // =========================================================

  const loadSavedItems = async () => {
    if (!user || Object.keys(user).length === 0) {
      setSavedItems([]);

      return;
    }

    try {
      const response = await axios.get(`${API_URL}/saveLater`);

      const records = Array.isArray(response.data) ? response.data : [];

      const userId = String(user.id || user.email || user.username || "");

      // "wishlist" records belong to the Wishlist page.

      // The Cart page shows only Saved for Later records.

      const items = records.filter(
        (item) =>
          item.type !== "wishlist" &&
          (!item.userId || String(item.userId) === userId),
      );

      setSavedItems(items);
    } catch (error) {
      console.log("Saved items error:", error);

      setSavedItems([]);
    }
  };

  // =========================================================

  // INITIAL LOAD

  // =========================================================

  useEffect(() => {
    loadCart();

    loadSavedItems();

    loadAddresses();

    // Load product suggestions from the existing product collection.
    axios
      .get(`${API_URL}/course`)
      .then((response) => {
        const products = Array.isArray(response.data) ? response.data : [];
        setSuggestedProducts(
          products.filter(
            (product) => product && (product.id || product.productId),
          ),
        );
      })
      .catch((error) => {
        console.log("Product suggestions could not be loaded:", error);
        setSuggestedProducts([]);
      });

    const handleCartUpdate = () => {
      loadCart();

      loadSavedItems();
    };

    const handleAddressUpdated = () => {
      loadAddresses();
    };

    window.addEventListener("cartUpdated", handleCartUpdate);

    window.addEventListener("addressUpdated", handleAddressUpdated);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);

      window.removeEventListener("addressUpdated", handleAddressUpdated);
    };
  }, []);

  // =========================================================

  // HELPERS

  // =========================================================

  const getMRP = (item) => {
    const price = Number(item.c_price || 0);

    const mrp = Number(item.c_mrp ?? price);

    return mrp >= price ? mrp : price;
  };

  const getSellingPrice = (item) => {
    return Number(item.c_price || 0);
  };

  const getItemDiscount = (item) => {
    const mrp = getMRP(item);

    const price = getSellingPrice(item);

    return Math.max(0, mrp - price);
  };

  const getDiscountPercent = (item) => {
    const mrp = getMRP(item);

    const discount = getItemDiscount(item);

    if (mrp <= 0) {
      return 0;
    }

    return Math.round((discount / mrp) * 100);
  };

  const getDeliveryCharge = (item) => {
    const charge = Number(item.c_deliveryCharge ?? 0);

    return charge >= 0 ? charge : 0;
  };

  const getDeliveryDate = (item) => {
    const days = Number(item.c_deliveryDays || 5);

    const date = new Date();

    date.setDate(date.getDate() + days);

    return date;
  };

  // =========================================================

  // CART TOTALS

  // =========================================================

  const totals = useMemo(() => {
    let mrpTotal = 0;
    let sellingTotal = 0;
    let productDiscount = 0;
    let deliveryCharge = 0;

    (Array.isArray(cart) ? cart : []).forEach((item) => {
      const itemKey = String(item.id);
      const qty = Math.max(
        1,
        Number(quantityOverrides[itemKey] ?? item.qty ?? 1),
      );
      const mrp = Number(getMRP(item) || 0);
      const price = Number(getSellingPrice(item) || 0);
      const discount = Number(getItemDiscount(item) || 0);
      const delivery = Number(getDeliveryCharge(item) || 0);

      mrpTotal += mrp * qty;
      sellingTotal += price * qty;
      productDiscount += discount * qty;
      deliveryCharge += delivery * qty;
    });

    return {
      mrpTotal,
      sellingTotal,
      productDiscount,
      deliveryCharge,
    };
  }, [cart, quantityOverrides]);

  // =========================================================

  // COUPON

  // =========================================================

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon) {
      return 0;
    }

    const subtotal = totals.sellingTotal;

    const minimumOrder = Number(appliedCoupon.minimumOrder || 0);

    if (subtotal < minimumOrder) {
      return 0;
    }

    if (appliedCoupon.type === "percent") {
      const percentage = Number(appliedCoupon.value || 0);

      const calculated = (subtotal * percentage) / 100;

      const maximum = Number(appliedCoupon.maximumDiscount || calculated);

      return Math.min(calculated, maximum);
    }

    return Math.min(Number(appliedCoupon.value || 0), subtotal);
  }, [appliedCoupon, totals.sellingTotal]);

  // Flipkart-style order summary: product selling total + platform fee + delivery - coupon.
  const platformFee = cart.length > 0 ? 10 : 0;

  const totalAmount = Math.max(
    0,
    totals.sellingTotal + platformFee + totals.deliveryCharge - couponDiscount,
  );

  const totalSaving = totals.productDiscount + couponDiscount;

  // =========================================================

  // UPDATE QUANTITY

  // =========================================================

  const updateQuantity = async (item, quantity) => {
    const nextQuantity = Math.max(1, Number(quantity || 1));
    const itemKey = String(item.id);
    const previousQuantity = Math.max(
      1,
      Number(quantityOverrides[itemKey] ?? item.qty ?? 1),
    );

    // Update the displayed quantity and Price Details immediately.
    setQuantityOverrides((current) => ({
      ...current,
      [itemKey]: nextQuantity,
    }));

    try {
      await axios.patch(`${API_URL}/cart/${item.id}`, {
        qty: nextQuantity,
      });

      await loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.log("Quantity update error:", error);
      // Roll back the optimistic quantity if saving fails.
      setQuantityOverrides((current) => {
        const updated = { ...current };
        if (previousQuantity === Math.max(1, Number(item.qty || 1))) {
          delete updated[itemKey];
        } else {
          updated[itemKey] = previousQuantity;
        }
        return updated;
      });
      toast.error("Unable to update quantity");
    }
  };

  // =========================================================

  // REMOVE CART ITEM

  // =========================================================

  const removeFromCart = async (item) => {
    try {
      await axios.delete(`${API_URL}/cart/${item.id}`);

      toast.success("Removed from cart");

      await loadCart();

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.log(error);

      toast.error("Unable to remove item");
    }
  };

  // =========================================================

  // SAVE FOR LATER

  // =========================================================

  const addToWishlist = async (item) => {
    if (!user || Object.keys(user).length === 0) {
      toast.error("Please login to use wishlist");

      navigate("/login");

      return;
    }

    try {
      const userId = String(user.id || user.email || user.username || "");

      const productId = String(item.productId || item.id);

      const response = await axios.get(`${API_URL}/saveLater`);

      const records = Array.isArray(response.data) ? response.data : [];

      const existing = records.find(
        (record) =>
          record.type === "wishlist" &&
          String(record.userId || "") === userId &&
          String(record.productId) === productId,
      );

      if (!existing) {
        await axios.post(`${API_URL}/saveLater`, {
          id: Date.now().toString(),

          type: "wishlist",

          userId,

          productId,

          c_name: item.c_name,

          c_shop: item.c_shop || "Abhira & Aura",

          c_collection: item.c_collection || "",

          c_price: Number(item.c_price || 0),

          c_mrp: Number(item.c_mrp || item.c_price || 0),

          c_discount: item.c_discount || "",

          c_deliveryCharge: Number(item.c_deliveryCharge || 0),

          c_deliveryDays: Number(item.c_deliveryDays || 5),

          c_returnDays: Number(item.c_returnDays || 10),

          c_rating: Number(item.c_rating || 4.5),

          c_reviews: Number(item.c_reviews || 120),

          c_img: item.c_img || "",

          c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],

          qty: 1,

          createdAt: new Date().toISOString(),
        });
      }

      window.dispatchEvent(new Event("wishlistUpdated"));

      toast.success("Added to wishlist ❤️");
    } catch (error) {
      console.log("Wishlist error:", error);

      toast.error("Unable to add item to wishlist");
    }
  };

  const saveForLater = async (item) => {
    if (!user || Object.keys(user).length === 0) {
      toast.error("Please login first");

      navigate("/login", {
        state: {
          returnTo: "/cart",
        },
      });

      return;
    }

    try {
      const productId = String(item.productId || item.courseId || item.id);

      const userId = String(user.id || user.email || user.username || "");

      const response = await axios.get(`${API_URL}/saveLater`);

      const records = Array.isArray(response.data) ? response.data : [];

      const alreadySaved = records.some(
        (saved) =>
          saved.type !== "wishlist" &&
          (!saved.userId || String(saved.userId) === userId) &&
          String(saved.productId) === productId,
      );

      if (!alreadySaved) {
        await axios.post(`${API_URL}/saveLater`, {
          id: Date.now().toString(),

          type: "saved",

          userId,

          productId,

          c_name: item.c_name,

          c_shop: item.c_shop || "Abhira & Aura",

          c_collection: item.c_collection || "",

          c_price: Number(item.c_price || 0),

          c_mrp: Number(item.c_mrp || item.c_price || 0),

          c_discount: item.c_discount || "",

          c_deliveryCharge: Number(item.c_deliveryCharge || 0),

          c_deliveryDays: Number(item.c_deliveryDays || 5),

          c_returnDays: Number(item.c_returnDays || 10),

          c_rating: Number(item.c_rating || 4.5),

          c_reviews: Number(item.c_reviews || 120),

          c_img: item.c_img || "",

          c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],

          qty: Math.max(1, Number(item.qty || 1)),
        });
      }

      await axios.delete(`${API_URL}/cart/${item.id}`);

      toast.success("Saved for later");

      await loadCart();

      await loadSavedItems();

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.log("Save for later error:", error);

      toast.error("Unable to save item");
    }
  };

  // =========================================================

  // REMOVE SAVED ITEM

  // =========================================================

  const removeSavedItem = async (item) => {
    try {
      await axios.delete(`${API_URL}/saveLater/${item.id}`);

      toast.success("Removed from saved items");

      await loadSavedItems();
    } catch (error) {
      console.log(error);

      toast.error("Unable to remove saved item");
    }
  };

  // =========================================================

  // MOVE TO CART

  // =========================================================

  const moveToCart = async (item) => {
    if (!user || Object.keys(user).length === 0) {
      toast.error("Please login first");

      navigate("/login", {
        state: {
          returnTo: "/cart",
        },
      });

      return;
    }

    try {
      const userId = String(user.id || user.email || user.username || "");

      const productId = String(item.productId || item.id);

      const response = await axios.get(`${API_URL}/cart`);

      const cartRecords = Array.isArray(response.data) ? response.data : [];

      const existing = cartRecords.find(
        (cartItem) =>
          String(cartItem.productId) === productId &&
          String(cartItem.userId || "") === userId,
      );

      if (existing) {
        // Moving a saved item should NOT unexpectedly double the quantity.

        // Keep the existing cart quantity unchanged.

        await axios.patch(`${API_URL}/cart/${existing.id}`, {
          qty: Math.max(1, Number(existing.qty || 1)),
        });
      } else {
        await axios.post(`${API_URL}/cart`, {
          id: Date.now().toString(),

          userId,

          productId,

          c_name: item.c_name,

          c_shop: item.c_shop || "Abhira & Aura",

          c_collection: item.c_collection || "",

          c_price: Number(item.c_price || 0),

          c_mrp: Number(item.c_mrp || item.c_price || 0),

          c_discount: item.c_discount || "",

          c_deliveryCharge: Number(item.c_deliveryCharge || 0),

          c_deliveryDays: Number(item.c_deliveryDays || 5),

          c_returnDays: Number(item.c_returnDays || 10),

          c_rating: Number(item.c_rating || 4.5),

          c_reviews: Number(item.c_reviews || 120),

          c_img: item.c_img || "",

          c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],

          qty: Math.max(1, Number(item.qty || 1)),
        });
      }

      await axios.delete(`${API_URL}/saveLater/${item.id}`);

      toast.success("Added to cart 🛒");

      await loadCart();

      await loadSavedItems();

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.log("Move to cart error:", error);

      toast.error("Unable to add item to cart");
    }
  };

  // Add a suggested product to the cart without creating duplicate rows.
  const addSuggestedProduct = async (product) => {
    if (!user || Object.keys(user).length === 0) {
      toast.error("Please login first");
      navigate("/login", { state: { returnTo: "/cart" } });
      return;
    }

    try {
      const userId = String(user.id || user.email || user.username || "");
      const productId = String(product.productId || product.id);
      const response = await axios.get(`${API_URL}/cart`);
      const records = Array.isArray(response.data) ? response.data : [];
      const existing = records.find(
        (row) =>
          String(row.productId || row.id) === productId &&
          String(row.userId || "") === userId,
      );

      if (existing) {
        const nextQty = Math.max(1, Number(existing.qty || 1)) + 1;
        await axios.patch(`${API_URL}/cart/${existing.id}`, {
          qty: nextQty,
          userId,
        });
      } else {
        await axios.post(`${API_URL}/cart`, {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          userId,
          productId,
          c_name: product.c_name || product.name || "Product",
          c_shop: product.c_shop || "Abhira & Aura",
          c_collection: product.c_collection || "",
          c_price: Number(product.c_price || 0),
          c_mrp: Number(product.c_mrp || product.c_price || 0),
          c_discount: product.c_discount || "",
          c_deliveryCharge: Number(product.c_deliveryCharge || 0),
          c_deliveryDays: Number(product.c_deliveryDays || 5),
          c_returnDays: Number(product.c_returnDays || 10),
          c_rating: Number(product.c_rating || 4.5),
          c_reviews: Number(product.c_reviews || 120),
          c_img: product.c_img || product.image || "",
          c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
          qty: 1,
        });
      }

      await loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success("Product added to cart");
    } catch (error) {
      console.error("Add suggested product error:", error);
      toast.error("Unable to add this product");
    }
  };

  // =========================================================

  // APPLY COUPON

  // =========================================================

  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error("Enter a coupon code");

      return;
    }

    try {
      setCouponLoading(true);

      const response = await axios.get(`${API_URL}/coupons`);

      const coupon = response.data.find(
        (item) =>
          String(item.code).toUpperCase() === couponCode.trim().toUpperCase() &&
          item.active === true,
      );

      if (!coupon) {
        toast.error("Invalid coupon");

        return;
      }

      const minimumOrder = Number(coupon.minimumOrder || 0);

      if (totals.sellingTotal < minimumOrder) {
        toast.error(
          `Minimum order ₹${minimumOrder.toLocaleString("en-IN")} required`,
        );

        return;
      }

      setAppliedCoupon(coupon);

      toast.success(`${coupon.code} applied`);
    } catch (error) {
      console.log(error);

      toast.error("Unable to apply coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  // =========================================================

  // REMOVE COUPON

  // =========================================================

  const removeCoupon = () => {
    setAppliedCoupon(null);

    setCouponCode("");

    toast.success("Coupon removed");
  };

  // =========================================================

  // CHANGE ADDRESS

  // =========================================================

  const handleChangeAddress = () => {
    navigate("/saved-address", {
      state: {
        returnTo: "/cart",
      },
    });
  };

  // =========================================================

  // PLACE ORDER

  // =========================================================

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");

      return;
    }

    if (!selectedAddress) {
      toast.error("Please add a delivery address before payment");

      navigate("/saved-address", {
        state: {
          returnTo: "/cart",
        },
      });

      return;
    }

    if (!deliveryAvailable) {
      toast.error("Delivery is not available for this pincode");

      return;
    }

    navigate("/checkout");
  };

  // =========================================================

  // EMPTY CART

  // =========================================================

  if (cart.length === 0 && savedItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#111827] flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
            <FaShoppingBag className="text-blue-600 text-3xl" />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Add something you love to your cart.
          </p>

          <Link
            to="/designs"
            className="inline-flex items-center gap-2 mt-7 px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            Explore Designs
            <FaArrowRight />
          </Link>
        </div>
      </div>
    );
  }

  // =========================================================

  // MAIN

  // =========================================================

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-gray-50 dark:bg-[#111827] px-4 sm:px-6 py-8">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid w-full min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-5 items-start">
          {/* LEFT */}

          <div className="min-w-0 w-full">
            {/* ADDRESS */}

            {cart.length > 0 && (
              <div className="mb-5 bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl">
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                      <FaMapMarkerAlt className="text-blue-600" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        Deliver to
                      </p>

                      {selectedAddress ? (
                        <>
                          <p className="mt-1 font-bold text-gray-900 dark:text-white">
                            {selectedAddress.name}{" "}
                            <span className="font-medium text-gray-500">
                              {selectedAddress.pincode}
                            </span>
                          </p>

                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {getFullAddress(selectedAddress)}
                          </p>

                          {deliveryAvailable && (
                            <p className="mt-2 text-sm font-semibold text-green-600 dark:text-green-400">
                              Delivery available for this pincode
                            </p>
                          )}

                          {!deliveryAvailable && deliveryMessage && (
                            <p className="mt-2 text-sm font-semibold text-red-500 dark:text-red-400">
                              {deliveryMessage}
                            </p>
                          )}
                        </>
                      ) : (
                        <p className="text-sm text-red-500">
                          No delivery address selected
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleChangeAddress}
                    className="px-5 py-2.5 rounded-lg border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-500/10"
                  >
                    {selectedAddress ? "Change" : "Add Address"}
                  </button>
                </div>
              </div>
            )}

            {cart.length === 0 && savedItems.length > 0 && (
              <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-2xl shadow-sm p-7 sm:p-9 text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                  <FaShoppingBag className="text-blue-600 dark:text-blue-400 text-3xl" />
                </div>

                <h1 className="mt-5 text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Your Cart is Empty
                </h1>

                <p className="mt-2 text-gray-500 dark:text-gray-400">
                  You still have saved items below. Add one to your cart when
                  you are ready.
                </p>

                <Link
                  to="/designs"
                  className="inline-flex items-center gap-2 mt-5 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
                >
                  Continue Shopping
                  <FaArrowRight />
                </Link>
              </div>
            )}

            {cart.length > 0 && (
              <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-200 dark:border-[#3B5B92] flex justify-between">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    My Cart
                  </h1>

                  <span className="text-sm text-gray-500">
                    {cart.length} {cart.length === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="p-5 space-y-5">
                  {cart.map((item) => {
                    const qty = Math.max(
                      1,
                      Number(
                        quantityOverrides[String(item.id)] ?? item.qty ?? 1,
                      ),
                    );

                    const mrp = getMRP(item);

                    const price = getSellingPrice(item);

                    const discount = getItemDiscount(item);

                    const discountPercent = getDiscountPercent(item);

                    const deliveryCharge = getDeliveryCharge(item);

                    const deliveryDate = getDeliveryDate(item);

                    return (
                      <div
                        key={item.id}
                        className="border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden"
                      >
                        <div className="p-5">
                          <div className="flex gap-5">
                            <Link
                              to={`/details/${item.productId || item.id}`}
                              state={{
                                product: item,
                              }}
                              className="w-32 h-32 shrink-0 rounded-lg bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#3B5B92] flex items-center justify-center overflow-hidden"
                            >
                              <img
                                src={item.c_img}
                                alt={item.c_name}
                                className="w-full h-full object-contain p-2"
                              />
                            </Link>

                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between gap-3">
                                <div>
                                  <Link
                                    to={`/details/${item.productId || item.id}`}
                                    state={{
                                      product: item,
                                    }}
                                    className="text-lg font-bold text-gray-900 dark:text-white hover:text-blue-600"
                                  >
                                    {item.c_name}
                                  </Link>

                                  <p className="mt-1 text-sm text-gray-500">
                                    {item.c_shop || "Abhira & Aura"}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-3 flex items-center gap-2">
                                <span className="px-2 py-1 rounded bg-green-600 text-white text-xs font-bold">
                                  {item.c_rating || 4.5} ★
                                </span>

                                <span className="text-sm text-gray-500">
                                  ({item.c_reviews || 120} Ratings)
                                </span>
                              </div>

                              <div className="mt-4 flex flex-wrap items-center gap-3">
                                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                                  ₹{(price * qty).toLocaleString("en-IN")}
                                </span>

                                {mrp > price && (
                                  <span className="text-sm text-gray-400 line-through">
                                    ₹{(mrp * qty).toLocaleString("en-IN")}
                                  </span>
                                )}

                                {discountPercent > 0 && (
                                  <span className="text-sm font-bold text-green-600">
                                    {discountPercent}% off
                                  </span>
                                )}
                              </div>

                              <div className="mt-4 flex items-center gap-3">
                                <span className="text-sm text-gray-500">
                                  Qty:
                                </span>

                                <div className="flex items-center border border-gray-300 dark:border-[#3B5B92] rounded-lg overflow-hidden">
                                  <button
                                    type="button"
                                    disabled={qty <= 1}
                                    onClick={() =>
                                      updateQuantity(item, qty - 1)
                                    }
                                    className="w-10 h-9 flex items-center justify-center disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-[#263653]"
                                  >
                                    <FaMinus className="text-xs" />
                                  </button>

                                  <span className="w-12 h-9 flex items-center justify-center border-x border-gray-300 dark:border-[#3B5B92] font-semibold text-gray-900 dark:text-white">
                                    {qty}
                                  </span>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(item, qty + 1)
                                    }
                                    className="w-10 h-9 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#263653]"
                                  >
                                    <FaPlus className="text-xs" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mt-5 flex items-center justify-between border border-blue-200 dark:border-blue-800 rounded-xl px-4 py-3">
                            <div className="flex items-center gap-3">
                              <FaTag className="text-blue-600" />

                              <span className="text-sm text-gray-700 dark:text-gray-300">
                                Save extra with Coupon
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const couponSection =
                                  document.getElementById("coupon-section");
                                couponSection?.scrollIntoView({
                                  behavior: "smooth",
                                  block: "center",
                                });
                                window.setTimeout(() => {
                                  document
                                    .getElementById("coupon-input")
                                    ?.focus();
                                }, 350);
                              }}
                              className="text-blue-600 font-bold text-sm"
                            >
                              APPLY
                            </button>
                          </div>

                          <div className="mt-5 flex items-center gap-3 text-sm">
                            <FaTruck className="text-blue-600" />

                            <span className="font-bold text-gray-900 dark:text-white">
                              EXPRESS
                            </span>

                            <span className="text-gray-500 dark:text-gray-400">
                              Delivery by{" "}
                              {deliveryDate.toLocaleDateString("en-IN", {
                                weekday: "short",

                                day: "2-digit",

                                month: "short",
                              })}
                            </span>

                            {deliveryCharge === 0 && (
                              <span className="text-green-600 font-semibold">
                                FREE
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 border-t border-gray-200 dark:border-[#3B5B92]">
                          <button
                            type="button"
                            onClick={() => saveForLater(item)}
                            className="h-14 flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#263653]"
                          >
                            <FaBookmark />
                            Save for later
                          </button>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item)}
                            className="h-14 border-x border-gray-200 dark:border-[#3B5B92] flex items-center justify-center gap-2 text-sm font-semibold text-red-500 hover:bg-red-50"
                          >
                            <FaTrash />
                            Remove
                          </button>

                          <Link
                            to={`/details/${item.productId || item.id}`}
                            state={{
                              product: item,
                            }}
                            className="h-14 flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
                          >
                            View details
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PRODUCT SUGGESTIONS */}
            {suggestedProducts.filter((product) => {
              const pid = String(product.productId || product.id);
              return !cart.some(
                (item) => String(item.productId || item.id) === pid,
              );
            }).length > 0 && (
              <section className="mt-7 bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-200 dark:border-[#3B5B92]">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                    Recently Viewed / Items you may have missed
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Recently viewed and recommended products from Abhira & Aura.
                  </p>
                </div>
                <div className="flex gap-4 overflow-x-auto p-4">
                  {suggestedProducts
                    .filter((product) => {
                      const pid = String(product.productId || product.id);
                      return !cart.some(
                        (item) => String(item.productId || item.id) === pid,
                      );
                    })
                    .slice(0, 12)
                    .map((product) => {
                      const productId = String(product.productId || product.id);
                      const productName =
                        product.c_name || product.name || "Product";
                      const productPrice = Number(product.c_price || 0);
                      const productMrp = Math.max(
                        productPrice,
                        Number(product.c_mrp || productPrice),
                      );
                      const productImage = product.c_img || product.image || "";
                      const discount =
                        productMrp > 0
                          ? Math.round(
                              ((productMrp - productPrice) / productMrp) * 100,
                            )
                          : 0;
                      return (
                        <article
                          key={productId}
                          className="w-40 sm:w-44 shrink-0 border border-gray-200 dark:border-[#3B5B92] rounded-lg p-3 flex flex-col"
                        >
                          <Link
                            to={`/details/${productId}`}
                            state={{ product }}
                            className="h-32 flex items-center justify-center bg-gray-50 dark:bg-[#111827] rounded-md overflow-hidden"
                          >
                            {productImage ? (
                              <img
                                src={productImage}
                                alt={productName}
                                className="w-full h-full object-contain p-2"
                              />
                            ) : (
                              <FaShoppingBag className="text-gray-400 text-3xl" />
                            )}
                          </Link>
                          <Link
                            to={`/details/${productId}`}
                            state={{ product }}
                            className="mt-3 text-sm text-gray-800 dark:text-gray-100 font-medium leading-5 line-clamp-2"
                          >
                            {productName}
                          </Link>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <strong className="text-sm text-gray-900 dark:text-white">
                              ₹{productPrice.toLocaleString("en-IN")}
                            </strong>
                            {productMrp > productPrice && (
                              <span className="text-xs text-gray-400 line-through">
                                ₹{productMrp.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>
                          {discount > 0 && (
                            <span className="mt-1 text-xs font-semibold text-green-600">
                              {discount}% off
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => addSuggestedProduct(product)}
                            className="mt-auto pt-3"
                          >
                            <span className="block mt-3 w-full rounded-md border border-blue-600 px-2 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10">
                              Add to Cart
                            </span>
                          </button>
                        </article>
                      );
                    })}
                </div>
              </section>
            )}

            {/* SAVED FOR LATER */}
            {savedItems.length > 0 && (
              <section className="mt-7 bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-200 dark:border-[#3B5B92] flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Saved For Later ({savedItems.length})
                  </h2>
                </div>

                <div className="divide-y divide-gray-200 dark:divide-[#3B5B92]">
                  {savedItems.map((item) => {
                    const savedPrice = Number(item.c_price || item.price || 0);
                    const savedMrp = Math.max(
                      savedPrice,
                      Number(item.c_mrp || item.mrp || savedPrice),
                    );
                    const savedDiscount =
                      savedMrp > 0
                        ? Math.round(((savedMrp - savedPrice) / savedMrp) * 100)
                        : 0;
                    const savedProductId = item.productId || item.id;

                    return (
                      <article
                        key={item.id}
                        className="bg-white dark:bg-[#172033]"
                      >
                        <div className="flex gap-4 p-4 sm:p-5 items-start sm:items-center">
                          <Link
                            to={`/details/${savedProductId}`}
                            state={{ product: item }}
                            className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-md bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#3B5B92] flex items-center justify-center overflow-hidden"
                          >
                            {item.c_img || item.image ? (
                              <img
                                src={item.c_img || item.image}
                                alt={
                                  item.c_name || item.name || "Saved product"
                                }
                                className="w-full h-full object-contain p-2"
                              />
                            ) : (
                              <FaShoppingBag className="text-gray-400 text-2xl" />
                            )}
                          </Link>

                          <div className="flex-1 min-w-0">
                            <Link
                              to={`/details/${savedProductId}`}
                              state={{ product: item }}
                              className="font-medium text-gray-900 dark:text-white hover:text-blue-600 line-clamp-2"
                            >
                              {item.c_name || item.name || "Product"}
                            </Link>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                              {item.c_shop || "Abhira & Aura"}
                            </p>
                            <div className="mt-2 flex items-center gap-2 flex-wrap">
                              <strong className="text-base text-gray-900 dark:text-white">
                                ₹{savedPrice.toLocaleString("en-IN")}
                              </strong>
                              {savedMrp > savedPrice && (
                                <span className="text-sm text-gray-400 line-through">
                                  ₹{savedMrp.toLocaleString("en-IN")}
                                </span>
                              )}
                              {savedDiscount > 0 && (
                                <span className="text-xs font-semibold text-green-600">
                                  {savedDiscount}% off
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 border-t border-gray-200 dark:border-[#3B5B92]">
                          <button
                            type="button"
                            onClick={() => moveToCart(item)}
                            className="h-12 flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-[#263653]"
                          >
                            <FaShoppingBag className="text-gray-500" />
                            Move to cart
                          </button>
                          <button
                            type="button"
                            onClick={() => removeSavedItem(item)}
                            className="h-12 border-l border-gray-200 dark:border-[#3B5B92] flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-500/10"
                          >
                            <FaTrash className="text-gray-500" />
                            Remove
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* RIGHT */}

          {cart.length > 0 && (
            <div className="min-w-0 w-full space-y-5 self-start h-fit lg:sticky lg:top-4">
              <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-sm overflow-hidden shadow-sm">
                <div className="w-full bg-gray-100 dark:bg-[#202b40] px-5 py-3 border-b border-gray-200 dark:border-[#3B5B92] text-left">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                    Price Details
                  </h2>
                </div>

                <div className="px-5 py-4 text-sm">
                  <div className="flex items-center justify-between py-3 gap-4">
                    <span className="text-gray-700 dark:text-gray-300 underline decoration-dotted underline-offset-2">
                      MRP (incl. of all taxes)
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      ₹{totals.mrpTotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFeesOpen((open) => !open)}
                    className="w-full flex items-center justify-between py-3 text-left text-gray-800 dark:text-gray-200"
                  >
                    <span className="flex items-center gap-2">
                      Fees{" "}
                      <span className="text-gray-500">
                        {feesOpen ? (
                          <FaChevronUp className="text-xs" />
                        ) : (
                          <FaChevronDown className="text-xs" />
                        )}
                      </span>
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      ₹
                      {(platformFee + totals.deliveryCharge).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </button>
                  {feesOpen && (
                    <div className="border-b border-dashed border-gray-200 dark:border-[#3B5B92] pb-2 pl-2">
                      <div className="flex justify-between py-2 text-gray-500 gap-4">
                        <span className="underline decoration-dotted underline-offset-2">
                          Platform Fee
                        </span>
                        <span>₹{platformFee.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between py-2 text-gray-500 gap-4">
                        <span>Delivery Charges</span>
                        <span>
                          ₹{totals.deliveryCharge.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setDiscountsOpen((open) => !open)}
                    className="w-full flex items-center justify-between py-3 text-left text-gray-800 dark:text-gray-200"
                  >
                    <span className="flex items-center gap-2">
                      Discounts{" "}
                      <span className="text-gray-500">
                        {discountsOpen ? (
                          <FaChevronUp className="text-xs" />
                        ) : (
                          <FaChevronDown className="text-xs" />
                        )}
                      </span>
                    </span>
                    <span className="text-green-600">
                      - ₹
                      {(totals.productDiscount + couponDiscount).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </button>
                  {discountsOpen && (
                    <div className="border-b border-gray-200 dark:border-[#3B5B92] pb-2 pl-2">
                      <div className="flex justify-between py-2 text-gray-500 gap-4">
                        <span>Discount on MRP</span>
                        <span className="text-green-600">
                          - ₹{totals.productDiscount.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="flex justify-between py-2 text-gray-500 gap-4">
                        <span className="underline decoration-dotted underline-offset-2">
                          Coupons Applied ({appliedCoupon ? 1 : 0})
                        </span>
                        <span className="text-green-600">
                          - ₹{couponDiscount.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="border-t border-gray-300 dark:border-[#3B5B92] mt-2 pt-4 flex items-center justify-between gap-4">
                    <span className="font-medium text-gray-900 dark:text-white">
                      Total Amount
                    </span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ₹{totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="mt-4 rounded-md bg-emerald-50 dark:bg-emerald-500/10 px-3 py-3 text-center text-emerald-700 dark:text-emerald-400">
                    <span>
                      You'll save{" "}
                      <strong>₹{totalSaving.toLocaleString("en-IN")}</strong> on
                      this order!
                    </span>
                  </div>
                </div>
              </div>

              {/* COUPON */}

              <div
                id="coupon-section"
                className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl p-5 scroll-mt-24"
              >
                <div className="flex items-center gap-2 mb-3">
                  <FaTag className="text-blue-600" />

                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Apply Coupon
                  </h3>
                </div>

                {appliedCoupon ? (
                  <div className="rounded-xl bg-green-50 dark:bg-green-500/10 border border-green-200 p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold text-green-700">
                          {appliedCoupon.code}
                        </p>

                        <p className="text-xs text-green-600 mt-1">
                          Coupon applied successfully
                        </p>
                      </div>

                      <FaCheckCircle className="text-green-600" />
                    </div>

                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="mt-3 text-sm text-red-500 font-semibold"
                    >
                      Remove coupon
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      id="coupon-input"
                      type="text"
                      value={couponCode}
                      onChange={(e) =>
                        setCouponCode(e.target.value.toUpperCase())
                      }
                      placeholder="Enter coupon code"
                      className="flex-1 h-11 px-4 rounded-lg border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                    />

                    <button
                      type="button"
                      disabled={couponLoading}
                      onClick={applyCoupon}
                      className="px-5 h-11 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                    >
                      {couponLoading ? "..." : "Apply"}
                    </button>
                  </div>
                )}
              </div>

              {/* SECURITY */}

              <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-xl p-5 flex gap-4">
                <div className="w-11 h-11 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center">
                  <FaShieldAlt className="text-green-600" />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Safe and secure payments
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Easy returns and secure shopping experience.
                  </p>
                </div>
              </div>

              {/* CHECKOUT BAR: total on the left, Place Order on the right */}
              <div className="w-full bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] shadow-sm rounded-sm p-2 flex items-center justify-between gap-3">
                <div className="min-w-0 pl-2">
                  <div className="text-xs text-gray-400 line-through">
                    ₹{totals.mrpTotal.toLocaleString("en-IN")}
                  </div>
                  <div className="text-xl font-semibold text-gray-900 dark:text-white leading-tight">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="shrink-0 min-w-[150px] sm:min-w-[190px] h-12 px-5 rounded-sm bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold text-base flex items-center justify-center gap-2"
                >
                  Place Order
                  <FaArrowRight />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
