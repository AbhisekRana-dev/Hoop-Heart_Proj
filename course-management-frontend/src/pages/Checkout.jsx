// // import React, { useContext, useEffect, useMemo, useState } from "react";
// // import axios from "axios";
// // import toast from "react-hot-toast";
// // import {
// //   FaArrowLeft,
// //   FaChevronDown,
// //   FaChevronUp,
// //   FaCreditCard,
// //   FaMapMarkerAlt,
// //   FaMoneyBillWave,
// //   FaShieldAlt,
// //   FaShoppingBag,
// //   FaUniversity,
// //   FaWallet,
// // } from "react-icons/fa";
// // import { useLocation, useNavigate } from "react-router-dom";
// // import { Auth } from "../context/AuthContext";

// // const API_URL = "http://localhost:3000";

// // const Checkout = () => {
// //   const { user } = useContext(Auth);
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const [cart, setCart] = useState([]);
// //   const [selectedAddress, setSelectedAddress] = useState(null);
// //   const [priceOpen, setPriceOpen] = useState(true);
// //   const [paymentMethod, setPaymentMethod] = useState("upi");
// //   const [loading, setLoading] = useState(true);
// //   const [paying, setPaying] = useState(false);

// //   const isLoggedIn = !!user && Object.keys(user).length > 0;

// //   useEffect(() => {
// //     if (!isLoggedIn) {
// //       toast.error("Please login first");
// //       navigate("/login");
// //       return;
// //     }

// //     const loadCheckout = async () => {
// //       try {
// //         setLoading(true);

// //         const addressResponse = await axios.get(`${API_URL}/address`);
// //         const userId = String(user.id || user.email || user.username || "");

// //         const userAddresses = (addressResponse.data || []).filter(
// //           (address) => !address.userId || String(address.userId) === userId,
// //         );

// //         const savedId = localStorage.getItem("selectedAddressId");

// //         const address =
// //           userAddresses.find((item) => String(item.id) === String(savedId)) ||
// //           userAddresses[0] ||
// //           null;

// //         setSelectedAddress(address);

// //         // BUY NOW = only the product passed from ProductDetails.
// //         if (location.state?.buyNowItem) {
// //           setCart([
// //             {
// //               ...location.state.buyNowItem,
// //               qty: 1,
// //             },
// //           ]);
// //           return;
// //         }

// //         // Normal checkout = all products currently in the user's cart.
// //         const cartResponse = await axios.get(`${API_URL}/cart`);

// //         const userCart = (cartResponse.data || []).filter(
// //           (item) => String(item.userId || "") === userId,
// //         );

// //         setCart(userCart);
// //       } catch (error) {
// //         console.log("Checkout error:", error);
// //         toast.error("Unable to load checkout");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     loadCheckout();
// //   }, [isLoggedIn, user, navigate, location.state]);

// //   const totals = useMemo(() => {
// //     let mrpTotal = 0;
// //     let sellingTotal = 0;

// //     cart.forEach((item) => {
// //       const qty = Math.max(1, Number(item.qty || 1));
// //       const price = Number(item.c_price || 0);
// //       const mrpValue = Number(item.c_mrp ?? price);
// //       const mrp = mrpValue >= price ? mrpValue : price;

// //       mrpTotal += mrp * qty;
// //       sellingTotal += price * qty;
// //     });

// //     return {
// //       mrpTotal,
// //       sellingTotal,
// //       discount: Math.max(0, mrpTotal - sellingTotal),
// //       delivery: 0,
// //       coupon: 0,
// //       total: sellingTotal,
// //     };
// //   }, [cart]);

// //   const handlePayment = async () => {
// //     if (!selectedAddress) {
// //       toast.error("Please add a delivery address");
// //       navigate("/saved-address", {
// //         state: { returnTo: "/checkout" },
// //       });
// //       return;
// //     }

// //     if (cart.length === 0) {
// //       toast.error("There is no item to pay for");
// //       navigate("/cart");
// //       return;
// //     }

// //     try {
// //       setPaying(true);

// //       // Buy Now is a separate checkout.
// //       // Do NOT delete or modify the user's normal cart.
// //       if (!location.state?.buyNowItem) {
// //         const userId = String(user.id || user.email || user.username || "");

// //         for (const item of cart) {
// //           if (String(item.userId || "") === userId) {
// //             await axios.delete(`${API_URL}/cart/${item.id}`);
// //           }
// //         }
// //       }

// //       toast.success("Payment Successful 🎉");
// //       navigate("/success");
// //     } catch (error) {
// //       console.log("Payment error:", error);
// //       toast.error("Payment failed");
// //     } finally {
// //       setPaying(false);
// //     }
// //   };

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-[#0f1728] text-white flex items-center justify-center">
// //         Loading payment...
// //       </div>
// //     );
// //   }

// //   if (!isLoggedIn) return null;

// //   return (
// //     <div className="min-h-screen bg-[#0f1728] text-white py-6">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6">
// //         <button
// //           type="button"
// //           onClick={() => navigate(-1)}
// //           className="mb-5 flex items-center gap-2 text-gray-300 hover:text-white"
// //         >
// //           <FaArrowLeft />
// //           Back
// //         </button>

// //         <h1 className="text-3xl sm:text-4xl font-bold">Checkout & Payment</h1>
// //         <p className="mt-1 mb-6 text-gray-400">
// //           Review your order and complete your payment.
// //         </p>

// //         {cart.length === 0 ? (
// //           <div className="rounded-2xl border border-[#33476b] bg-[#172033] p-12 text-center">
// //             <FaShoppingBag className="mx-auto text-5xl text-blue-500" />
// //             <h2 className="mt-5 text-2xl font-bold">Your Cart is Empty</h2>
// //             <button
// //               type="button"
// //               onClick={() => navigate("/designs")}
// //               className="mt-6 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold"
// //             >
// //               Explore Designs
// //             </button>
// //           </div>
// //         ) : (
// //           <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-6">
// //             <div className="space-y-5">
// //               <div className="bg-[#172033] border border-[#3B5B92] rounded-xl overflow-hidden">
// //                 <div className="px-5 py-4 border-b border-[#3B5B92] flex justify-between">
// //                   <div className="flex items-center gap-3">
// //                     <FaMapMarkerAlt className="text-blue-500" />
// //                     <h2 className="font-bold text-lg">Delivery Address</h2>
// //                   </div>

// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       navigate("/saved-address", {
// //                         state: { returnTo: "/checkout" },
// //                       })
// //                     }
// //                     className="text-blue-400 font-semibold"
// //                   >
// //                     Change
// //                   </button>
// //                 </div>

// //                 <div className="p-5">
// //                   {selectedAddress ? (
// //                     <>
// //                       <p className="font-bold">
// //                         {selectedAddress.name ||
// //                           selectedAddress.fullName ||
// //                           "Delivery Address"}
// //                       </p>
// //                       <p className="mt-1 text-gray-300">
// //                         {selectedAddress.address ||
// //                           selectedAddress.fullAddress ||
// //                           selectedAddress.street ||
// //                           ""}
// //                       </p>
// //                       <p className="mt-1 text-gray-400">
// //                         {selectedAddress.city || ""}{" "}
// //                         {selectedAddress.state || ""}{" "}
// //                         {selectedAddress.pincode || selectedAddress.pin || ""}
// //                       </p>
// //                     </>
// //                   ) : (
// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         navigate("/saved-address", {
// //                           state: { returnTo: "/checkout" },
// //                         })
// //                       }
// //                       className="text-blue-400 font-semibold"
// //                     >
// //                       Add delivery address
// //                     </button>
// //                   )}
// //                 </div>
// //               </div>

// //               <div className="bg-[#172033] border border-[#3B5B92] rounded-xl overflow-hidden">
// //                 <div className="px-5 py-4 border-b border-[#3B5B92]">
// //                   <h2 className="font-bold text-lg">
// //                     Order Summary ({cart.length}{" "}
// //                     {cart.length === 1 ? "item" : "items"})
// //                   </h2>
// //                 </div>

// //                 <div className="p-4 space-y-4">
// //                   {cart.map((item) => (
// //                     <div
// //                       key={item.id}
// //                       className="flex gap-4 p-3 rounded-xl border border-[#33476b] bg-[#111827]"
// //                     >
// //                       <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-lg bg-white flex items-center justify-center overflow-hidden">
// //                         <img
// //                           src={item.c_img}
// //                           alt={item.c_name}
// //                           className="w-full h-full object-contain p-2"
// //                         />
// //                       </div>

// //                       <div className="flex-1">
// //                         <h3 className="font-bold">{item.c_name}</h3>
// //                         <p className="text-sm text-gray-400 mt-1">
// //                           {item.c_shop || "Hoop&Heart"}
// //                         </p>
// //                         <p className="mt-2 text-xl font-bold">
// //                           ₹{Number(item.c_price || 0).toLocaleString("en-IN")}
// //                         </p>
// //                         <p className="text-sm text-gray-400">
// //                           Quantity: {Number(item.qty || 1)}
// //                         </p>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>

// //               <div className="bg-[#172033] border border-[#3B5B92] rounded-xl overflow-hidden">
// //                 <div className="px-5 py-4 border-b border-[#3B5B92]">
// //                   <h2 className="font-bold text-lg">Payment Method</h2>
// //                 </div>

// //                 <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
// //                   {[
// //                     ["upi", <FaWallet />, "UPI"],
// //                     ["card", <FaCreditCard />, "Credit / Debit Card"],
// //                     ["netbanking", <FaUniversity />, "Net Banking"],
// //                     ["cod", <FaMoneyBillWave />, "Cash on Delivery"],
// //                   ].map(([value, icon, label]) => (
// //                     <button
// //                       key={value}
// //                       type="button"
// //                       onClick={() => setPaymentMethod(value)}
// //                       className={`flex items-center gap-3 p-4 rounded-xl border text-left ${
// //                         paymentMethod === value
// //                           ? "border-blue-500 bg-blue-500/10"
// //                           : "border-[#33476b] bg-[#111827]"
// //                       }`}
// //                     >
// //                       <span className="text-blue-500 text-xl">{icon}</span>
// //                       <span className="font-semibold flex-1">{label}</span>
// //                       <span
// //                         className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
// //                           paymentMethod === value
// //                             ? "border-blue-500"
// //                             : "border-gray-500"
// //                         }`}
// //                       >
// //                         {paymentMethod === value && (
// //                           <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
// //                         )}
// //                       </span>
// //                     </button>
// //                   ))}
// //                 </div>
// //               </div>
// //             </div>

// //             <div className="lg:sticky lg:top-5 h-fit space-y-5">
// //               <div className="bg-[#172033] border border-[#3B5B92] rounded-xl overflow-hidden">
// //                 <button
// //                   type="button"
// //                   onClick={() => setPriceOpen(!priceOpen)}
// //                   className="w-full px-6 py-5 flex justify-between items-center border-b border-[#3B5B92]"
// //                 >
// //                   <h2 className="text-xl font-bold">PRICE DETAILS</h2>
// //                   {priceOpen ? <FaChevronUp /> : <FaChevronDown />}
// //                 </button>

// //                 {priceOpen && (
// //                   <div className="p-6">
// //                     <div className="flex justify-between py-3">
// //                       <span className="text-gray-400">MRP</span>
// //                       <span>₹{totals.mrpTotal.toLocaleString("en-IN")}</span>
// //                     </div>

// //                     <div className="flex justify-between py-3">
// //                       <span className="text-gray-400">Discount</span>
// //                       <span className="text-green-500 font-semibold">
// //                         - ₹{totals.discount.toLocaleString("en-IN")}
// //                       </span>
// //                     </div>

// //                     <div className="flex justify-between py-3">
// //                       <span className="text-gray-400">Delivery Charges</span>
// //                       <span className="text-green-500 font-semibold">FREE</span>
// //                     </div>

// //                     <div className="flex justify-between py-3">
// //                       <span className="text-gray-400">Coupon Discount</span>
// //                       <span className="text-green-500 font-semibold">₹0</span>
// //                     </div>

// //                     <div className="border-t border-dashed border-[#3B5B92] my-3" />

// //                     <div className="flex justify-between py-3">
// //                       <span className="text-lg font-bold">Total Amount</span>
// //                       <span className="text-lg font-bold">
// //                         ₹{totals.total.toLocaleString("en-IN")}
// //                       </span>
// //                     </div>

// //                     <div className="mt-4 rounded-xl bg-green-500/10 px-4 py-4 text-center">
// //                       <span className="text-green-500 font-semibold">
// //                         🎉 You'll save ₹
// //                         {totals.discount.toLocaleString("en-IN")} on this order!
// //                       </span>
// //                     </div>
// //                   </div>
// //                 )}
// //               </div>

// //               <div className="bg-[#172033] border border-[#3B5B92] rounded-xl p-5">
// //                 <div className="flex items-center gap-3">
// //                   <FaShieldAlt className="text-green-500 text-xl" />
// //                   <div>
// //                     <p className="font-semibold">Safe & Secure Payment</p>
// //                     <p className="text-xs text-gray-500 mt-1">
// //                       Your payment information is protected.
// //                     </p>
// //                   </div>
// //                 </div>

// //                 <button
// //                   type="button"
// //                   disabled={paying || !selectedAddress}
// //                   onClick={handlePayment}
// //                   className="mt-5 w-full h-14 rounded-xl bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 text-black font-bold text-lg"
// //                 >
// //                   {paying
// //                     ? "Processing..."
// //                     : `Pay ₹${totals.total.toLocaleString("en-IN")}`}
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Checkout;
// import React, { useContext, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useLocation, useNavigate } from "react-router-dom";
// import { Auth } from "../context/AuthContext";
// import { FaArrowLeft, FaMapMarkerAlt, FaShoppingBag } from "react-icons/fa";

// const API = "http://localhost:3000";
// const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

// export default function Checkout() {
//   const { user } = useContext(Auth);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [items, setItems] = useState([]);
//   const [address, setAddress] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let active = true;

//     async function load() {
//       if (!user || !Object.keys(user).length) {
//         toast.error("Please login first");
//         navigate("/login");
//         return;
//       }

//       try {
//         setLoading(true);
//         const userId = String(user.id || user.email || user.username || "");

//         const [addressRes, cartRes] = await Promise.all([
//           axios.get(`${API}/address`),
//           location.state?.buyNowItem
//             ? Promise.resolve({ data: [] })
//             : axios.get(`${API}/cart`),
//         ]);

//         const addresses = (addressRes.data || []).filter(
//           (a) => !a.userId || String(a.userId) === userId,
//         );

//         const savedId = localStorage.getItem("selectedAddressId");
//         const selected =
//           addresses.find((a) => String(a.id) === String(savedId)) ||
//           addresses.find((a) => a.selected === true) ||
//           addresses[0] ||
//           null;

//         if (active) setAddress(selected);

//         const cartItems = location.state?.buyNowItem
//           ? [{ ...location.state.buyNowItem, qty: 1 }]
//           : (cartRes.data || []).filter(
//               (item) => String(item.userId || "") === userId,
//             );

//         if (active) setItems(cartItems);
//       } catch (e) {
//         console.error(e);
//         toast.error("Unable to load checkout. Check JSON Server.");
//       } finally {
//         if (active) setLoading(false);
//       }
//     }

//     load();
//     return () => {
//       active = false;
//     };
//   }, [user, navigate, location.state]);

//   const totals = useMemo(() => {
//     let subtotal = 0;
//     let mrp = 0;

//     items.forEach((item) => {
//       const qty = Math.max(1, Number(item.qty ?? item.quantity ?? 1));
//       const price = Math.max(0, Number(item.c_price ?? item.price ?? 0));
//       const original = Math.max(price, Number(item.c_mrp ?? item.mrp ?? price));

//       subtotal += price * qty;
//       mrp += original * qty;
//     });

//     const discount = Math.max(0, mrp - subtotal);
//     const platformFee = 10;
//     const delivery = 0;
//     const coupon = 0;

//     return {
//       mrp,
//       subtotal,
//       discount,
//       platformFee,
//       delivery,
//       coupon,
//       total: Math.max(0, subtotal + platformFee + delivery - coupon),
//     };
//   }, [items]);

//   function continuePayment() {
//     if (!address) {
//       toast.error("Please add a delivery address");
//       navigate("/saved-address", {
//         state: { returnTo: "/checkout" },
//       });
//       return;
//     }

//     if (!items.length || totals.total <= 0) {
//       toast.error("Your cart is empty or the amount is invalid");
//       return;
//     }

//     navigate("/payment", {
//       state: {
//         items,
//         totals,
//         address,
//         buyNow: Boolean(location.state?.buyNowItem),
//       },
//     });
//   }

//   if (loading) {
//     return (
//       <main className="min-h-screen bg-[#0f1728] text-white grid place-items-center">
//         Loading checkout...
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-[#0f1728] text-white px-4 py-8">
//       <div className="max-w-6xl mx-auto">
//         <button
//           onClick={() => navigate(-1)}
//           className="mb-5 flex gap-2 items-center"
//         >
//           <FaArrowLeft /> Back
//         </button>

//         <h1 className="text-3xl font-bold">Checkout</h1>

//         {!items.length ? (
//           <div className="mt-6 rounded-xl bg-[#172033] p-10 text-center">
//             <FaShoppingBag className="mx-auto text-5xl text-blue-400" />
//             <h2 className="mt-4 text-xl font-bold">Your cart is empty</h2>
//             <button
//               onClick={() => navigate("/designs")}
//               className="mt-5 rounded-lg bg-blue-600 px-5 py-3"
//             >
//               Continue Shopping
//             </button>
//           </div>
//         ) : (
//           <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
//             <div className="space-y-5">
//               <section className="rounded-xl border border-slate-700 bg-[#172033] p-5">
//                 <div className="flex justify-between gap-3">
//                   <h2 className="font-bold text-lg">
//                     <FaMapMarkerAlt className="inline mr-2 text-blue-400" />
//                     Delivery Address
//                   </h2>
//                   <button
//                     onClick={() =>
//                       navigate("/saved-address", {
//                         state: { returnTo: "/checkout" },
//                       })
//                     }
//                     className="text-blue-400"
//                   >
//                     Change
//                   </button>
//                 </div>

//                 {address ? (
//                   <div className="mt-4 text-slate-300">
//                     <p className="font-bold text-white">
//                       {address.name ||
//                         address.fullName ||
//                         user?.username ||
//                         "Customer"}
//                     </p>
//                     <p>
//                       {address.fullAddress ||
//                         address.address ||
//                         address.street ||
//                         ""}
//                     </p>
//                     <p>
//                       {[
//                         address.city,
//                         address.state,
//                         address.pincode || address.pin,
//                       ]
//                         .filter(Boolean)
//                         .join(", ")}
//                     </p>
//                     {address.phone && <p>Phone: {address.phone}</p>}
//                   </div>
//                 ) : (
//                   <button
//                     onClick={() =>
//                       navigate("/saved-address", {
//                         state: { returnTo: "/checkout" },
//                       })
//                     }
//                     className="mt-4 text-blue-400"
//                   >
//                     Add delivery address
//                   </button>
//                 )}
//               </section>

//               <section className="rounded-xl border border-slate-700 bg-[#172033] p-5">
//                 <h2 className="font-bold text-lg mb-4">
//                   Order Summary ({items.length} items)
//                 </h2>

//                 {items.map((item, index) => {
//                   const qty = Math.max(
//                     1,
//                     Number(item.qty ?? item.quantity ?? 1),
//                   );
//                   const price = Number(item.c_price ?? item.price ?? 0);

//                   return (
//                     <div
//                       key={item.id ?? item.productId ?? index}
//                       className="flex gap-4 border-t border-slate-700 py-4"
//                     >
//                       <img
//                         src={item.c_img || item.image || item.imageUrl}
//                         alt={item.c_name || item.name || "Product"}
//                         className="w-24 h-24 rounded-lg bg-white object-contain p-2"
//                       />
//                       <div>
//                         <h3 className="font-bold">
//                           {item.c_name || item.name || "Product"}
//                         </h3>
//                         <p className="text-slate-400 text-sm">
//                           {item.c_shop || item.shop || "Hoop&Heart"}
//                         </p>
//                         <p className="mt-2 font-bold">{money(price * qty)}</p>
//                         <p className="text-sm text-slate-400">
//                           Quantity: {qty}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </section>
//             </div>

//             <aside className="h-fit rounded-xl border border-slate-700 bg-[#172033] p-5">
//               <h2 className="text-xl font-bold mb-4">PRICE DETAILS</h2>
//               <Price label="MRP" value={money(totals.mrp)} />
//               <Price
//                 label="Discount"
//                 value={`- ${money(totals.discount)}`}
//                 green
//               />
//               <Price label="Platform Fee" value={money(totals.platformFee)} />
//               <Price label="Delivery Charges" value="FREE" green />
//               <Price
//                 label="Coupon Discount"
//                 value={`- ${money(totals.coupon)}`}
//                 green
//               />
//               <div className="border-t border-dashed border-slate-600 my-3" />
//               <Price label="Total Amount" value={money(totals.total)} bold />

//               <p className="mt-4 rounded-lg bg-green-500/10 p-3 text-center text-green-400">
//                 You save {money(totals.discount)} on this order!
//               </p>

//               <button
//                 onClick={continuePayment}
//                 className="mt-5 w-full rounded-xl bg-yellow-400 p-4 font-bold text-black hover:bg-yellow-300"
//               >
//                 Continue to Payment · {money(totals.total)}
//               </button>
//             </aside>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }

// function Price({ label, value, green, bold }) {
//   return (
//     <div className="flex justify-between gap-4 py-3">
//       <span className={`${bold ? "font-bold text-lg" : "text-slate-400"}`}>
//         {label}
//       </span>
//       <span
//         className={`${green ? "text-green-400" : ""} ${bold ? "font-bold text-lg" : ""}`}
//       >
//         {value}
//       </span>
//     </div>
//   );
// }

// export default Checkout;

import React, { useContext, useEffect, useMemo, useState } from "react";

import axios from "axios";

import toast from "react-hot-toast";

import { useLocation, useNavigate } from "react-router-dom";

import { Auth } from "../context/AuthContext";

import { FaArrowLeft, FaMapMarkerAlt, FaShoppingBag } from "react-icons/fa";

const API = "https://hoop-heart-api.onrender.com";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

export default function Checkout() {
  const { user } = useContext(Auth);

  const navigate = useNavigate();

  const location = useLocation();

  const [items, setItems] = useState([]);

  const [address, setAddress] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      if (!user || !Object.keys(user).length) {
        toast.error("Please login first");

        navigate("/login");

        return;
      }

      try {
        setLoading(true);

        const userId = String(user.id || user.email || user.username || "");

        const [addressRes, cartRes] = await Promise.all([
          axios.get(`${API}/address`),

          location.state?.buyNowItem
            ? Promise.resolve({ data: [] })
            : axios.get(`${API}/cart`),
        ]);

        const addresses = (addressRes.data || []).filter(
          (a) => !a.userId || String(a.userId) === userId,
        );

        const savedId = localStorage.getItem("selectedAddressId");

        const selected =
          addresses.find((a) => String(a.id) === String(savedId)) ||
          addresses.find((a) => a.selected === true) ||
          addresses[0] ||
          null;

        if (active) setAddress(selected);

        const cartItems = location.state?.buyNowItem
          ? [{ ...location.state.buyNowItem, qty: 1 }]
          : (cartRes.data || []).filter(
              (item) => String(item.userId || "") === userId,
            );

        if (active) setItems(cartItems);
      } catch (e) {
        console.error(e);

        toast.error("Unable to load checkout. Check JSON Server.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [user, navigate, location.state]);

  const totals = useMemo(() => {
    let subtotal = 0;

    let mrp = 0;

    items.forEach((item) => {
      const qty = Math.max(1, Number(item.qty ?? item.quantity ?? 1));

      const price = Math.max(0, Number(item.c_price ?? item.price ?? 0));

      const original = Math.max(price, Number(item.c_mrp ?? item.mrp ?? price));

      subtotal += price * qty;

      mrp += original * qty;
    });

    const discount = Math.max(0, mrp - subtotal);

    const platformFee = 10;

    const delivery = 0;

    const coupon = 0;

    return {
      mrp,

      subtotal,

      discount,

      platformFee,

      delivery,

      coupon,

      total: Math.max(0, subtotal + platformFee + delivery - coupon),
    };
  }, [items]);

  function continuePayment() {
    if (!address) {
      toast.error("Please add a delivery address");

      navigate("/saved-address", {
        state: { returnTo: "/checkout" },
      });

      return;
    }

    if (!items.length || totals.total <= 0) {
      toast.error("Your cart is empty or the amount is invalid");

      return;
    }

    navigate("/payment", {
      state: {
        items,

        totals,

        address,

        userId: String(user?.id || user?.email || user?.username || ""),

        customerEmail: user?.email || "",

        customerName:
          user?.name || user?.fullName || user?.username || "Customer",

        buyNow: Boolean(location.state?.buyNowItem),
      },
    });
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0f1728] text-white grid place-items-center">
        Loading checkout...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0f1728] text-white px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-5 flex gap-2 items-center"
        >
          <FaArrowLeft /> Back
        </button>

        <h1 className="text-3xl font-bold">Checkout</h1>

        {!items.length ? (
          <div className="mt-6 rounded-xl bg-[#172033] p-10 text-center">
            <FaShoppingBag className="mx-auto text-5xl text-blue-400" />

            <h2 className="mt-4 text-xl font-bold">Your cart is empty</h2>

            <button
              onClick={() => navigate("/designs")}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-3"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-5">
              <section className="rounded-xl border border-slate-700 bg-[#172033] p-5">
                <div className="flex justify-between gap-3">
                  <h2 className="font-bold text-lg">
                    <FaMapMarkerAlt className="inline mr-2 text-blue-400" />
                    Delivery Address
                  </h2>

                  <button
                    onClick={() =>
                      navigate("/saved-address", {
                        state: { returnTo: "/checkout" },
                      })
                    }
                    className="text-blue-400"
                  >
                    Change
                  </button>
                </div>

                {address ? (
                  <div className="mt-4 text-slate-300">
                    <p className="font-bold text-white">
                      {address.name ||
                        address.fullName ||
                        user?.username ||
                        "Customer"}
                    </p>

                    <p>
                      {address.fullAddress ||
                        address.address ||
                        address.street ||
                        ""}
                    </p>

                    <p>
                      {[
                        address.city,

                        address.state,

                        address.pincode || address.pin,
                      ]

                        .filter(Boolean)

                        .join(", ")}
                    </p>

                    {address.phone && <p>Phone: {address.phone}</p>}
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      navigate("/saved-address", {
                        state: { returnTo: "/checkout" },
                      })
                    }
                    className="mt-4 text-blue-400"
                  >
                    Add delivery address
                  </button>
                )}
              </section>

              <section className="rounded-xl border border-slate-700 bg-[#172033] p-5">
                <h2 className="font-bold text-lg mb-4">
                  Order Summary ({items.length} items)
                </h2>

                {items.map((item, index) => {
                  const qty = Math.max(
                    1,

                    Number(item.qty ?? item.quantity ?? 1),
                  );

                  const price = Number(item.c_price ?? item.price ?? 0);

                  return (
                    <div
                      key={item.id ?? item.productId ?? index}
                      className="flex gap-4 border-t border-slate-700 py-4"
                    >
                      <img
                        src={item.c_img || item.image || item.imageUrl}
                        alt={item.c_name || item.name || "Product"}
                        className="w-24 h-24 rounded-lg bg-white object-contain p-2"
                      />

                      <div>
                        <h3 className="font-bold">
                          {item.c_name || item.name || "Product"}
                        </h3>

                        <p className="text-slate-400 text-sm">
                          {item.c_shop || item.shop || "Hoop&Heart"}
                        </p>

                        <p className="mt-2 font-bold">{money(price * qty)}</p>

                        <p className="text-sm text-slate-400">
                          Quantity: {qty}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </section>
            </div>

            <aside className="h-fit rounded-xl border border-slate-700 bg-[#172033] p-5">
              <h2 className="text-xl font-bold mb-4">PRICE DETAILS</h2>

              <Price label="MRP" value={money(totals.mrp)} />

              <Price
                label="Discount"
                value={`- ${money(totals.discount)}`}
                green
              />

              <Price label="Platform Fee" value={money(totals.platformFee)} />

              <Price label="Delivery Charges" value="FREE" green />

              <Price
                label="Coupon Discount"
                value={`- ${money(totals.coupon)}`}
                green
              />

              <div className="border-t border-dashed border-slate-600 my-3" />

              <Price label="Total Amount" value={money(totals.total)} bold />

              <p className="mt-4 rounded-lg bg-green-500/10 p-3 text-center text-green-400">
                You save {money(totals.discount)} on this order!
              </p>

              <button
                onClick={continuePayment}
                className="mt-5 w-full rounded-xl bg-yellow-400 p-4 font-bold text-black hover:bg-yellow-300"
              >
                Continue to Payment · {money(totals.total)}
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

function Price({ label, value, green, bold }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <span className={`${bold ? "font-bold text-lg" : "text-slate-400"}`}>
        {label}
      </span>

      <span
        className={`${green ? "text-green-400" : ""} ${bold ? "font-bold text-lg" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
