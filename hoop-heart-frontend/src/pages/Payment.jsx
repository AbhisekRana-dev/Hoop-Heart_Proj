// import React, { useMemo, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   FaArrowLeft,
//   FaWallet,
//   FaCreditCard,
//   FaGift,
//   FaMoneyBillWave,
//   FaLock,
//   FaShieldAlt,
//   FaCheckCircle,
//   FaClock,
//   FaQrcode,
// } from "react-icons/fa";

// const API_URL = "http://localhost:3000";
// const DEMO_UPI_ID = "demo@upi";

// const money = (value) =>
//   `₹${Math.max(0, Number(value || 0)).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

// const METHODS = [
//   {
//     value: "upi",
//     label: "UPI",
//     description: "Scan QR or open a UPI app",
//     icon: FaWallet,
//   },
//   {
//     value: "card",
//     label: "Credit / Debit Card",
//     description: "Visa, Mastercard or RuPay",
//     icon: FaCreditCard,
//   },
//   {
//     value: "giftcard",
//     label: "Abhira & Aura Gift Card",
//     description: "Redeem your gift-card balance",
//     icon: FaGift,
//   },
//   {
//     value: "cod",
//     label: "Cash on Delivery",
//     description: "Pay when your order arrives",
//     icon: FaMoneyBillWave,
//   },
// ];

// export default function Payment() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const payload = location.state || {};
//   const items = Array.isArray(payload.items) ? payload.items : [];
//   const totals = payload.totals || {};
//   const [method, setMethod] = useState(payload.paymentMethod || "upi");
//   const [processing, setProcessing] = useState(false);
//   const [card, setCard] = useState({
//     name: "",
//     number: "",
//     expiry: "",
//     cvv: "",
//   });
//   const [giftCode, setGiftCode] = useState(payload.giftCard?.code || "");
//   const [giftInfo, setGiftInfo] = useState(payload.giftCard || null);
//   const [checkingGift, setCheckingGift] = useState(false);
//   const [demoConfirmed, setDemoConfirmed] = useState(false);

//   const total = Number(totals.total || 0);
//   const upiUri = useMemo(() => {
//     const query = new URLSearchParams({
//       pa: DEMO_UPI_ID,
//       pn: "HoopAndHeartDemo",
//       am: total.toFixed(2),
//       cu: "INR",
//       tn: "Abhira & Aura demo order",
//     });
//     return `upi://pay?${query.toString()}`;
//   }, [total]);
//   const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=${encodeURIComponent(upiUri)}`;

//   if (!payload.items || !payload.totals) {
//     return (
//       <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
//         <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
//           <h1 className="text-2xl font-bold">Payment session not found</h1>
//           <p className="mt-2 text-slate-600">
//             Please return to checkout and click Continue again.
//           </p>
//           <button
//             onClick={() => navigate("/checkout")}
//             className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white"
//           >
//             Back to checkout
//           </button>
//         </div>
//       </main>
//     );
//   }

//   const checkGiftCard = async () => {
//     const code = giftCode.trim().toUpperCase();
//     if (!code) return toast.error("Enter a gift card code");
//     try {
//       setCheckingGift(true);
//       const response = await axios.get(`${API_URL}/giftCards`, {
//         params: { code },
//       });
//       const found = (response.data || []).find(
//         (g) =>
//           String(g.code || "").toUpperCase() === code && g.active !== false,
//       );
//       if (!found) {
//         setGiftInfo(null);
//         toast.error("Gift card not found or inactive");
//         return;
//       }
//       const balance = Number(found.balance ?? found.amount ?? 0);
//       if (balance < total) {
//         setGiftInfo(null);
//         toast.error(
//           `Gift card balance (${money(balance)}) is less than the order total (${money(total)}).`,
//         );
//         return;
//       }
//       setGiftInfo({ id: found.id, code, balance, appliedAmount: total });
//       toast.success("Gift card verified for this demo order");
//     } catch (error) {
//       console.error(error);
//       toast.error("Could not check gift card. Check JSON Server /giftCards.");
//     } finally {
//       setCheckingGift(false);
//     }
//   };

//   const completeDemoOrder = async () => {
//     if (!items.length) return toast.error("No order items were found.");
//     if (method === "giftcard" && !giftInfo)
//       return toast.error("Verify a valid gift card first.");

//     if (method === "card") {
//       const digits = card.number.replace(/\D/g, "");
//       const [monthText, yearText] = card.expiry.split("/");
//       const month = Number(monthText);
//       const year = Number(`20${yearText}`);
//       const expiryDate = new Date(year, month, 0, 23, 59, 59);
//       if (
//         !card.name.trim() ||
//         digits.length !== 16 ||
//         !/^\d{2}\/\d{2}$/.test(card.expiry) ||
//         month < 1 ||
//         month > 12 ||
//         !Number.isFinite(expiryDate.getTime()) ||
//         expiryDate < new Date() ||
//         !/^\d{3,4}$/.test(card.cvv)
//       ) {
//         toast.error(
//           "Enter a valid demo card name, 16-digit number, future MM/YY expiry and CVV.",
//         );
//         return;
//       }
//     }

//     try {
//       setProcessing(true);
//       const isCOD = method === "cod";
//       const isGift = method === "giftcard";
//       const labels = {
//         upi: "UPI (Demo)",
//         card: "Credit / Debit Card (Demo)",
//         giftcard: "Abhira & Aura Gift Card",
//         cod: "Cash on Delivery",
//       };
//       const paymentStatus = isCOD
//         ? "Pending - Cash on Delivery"
//         : isGift
//           ? "Redeemed by Gift Card"
//           : "Demo payment successful (not a real transaction)";
//       const order = {
//         userId: payload.userId || "",
//         customerName: payload.customerName || "Customer",
//         customerEmail: payload.customerEmail || "",
//         items: items.map((item) => ({
//           productId: item.productId ?? item.id,
//           name: item.c_name || item.name || "Product",
//           image: item.c_img || item.image || "",
//           unitPrice: Number(item.c_price ?? item.price ?? 0),
//           quantity: Math.max(1, Number(item.qty || item.quantity || 1)),
//         })),
//         address: payload.address || null,
//         paymentMethod: labels[method],
//         paymentStatus,
//         orderStatus: "Placed",
//         mrpTotal: Number(totals.mrpTotal || 0),
//         discount: Number(totals.discount || 0),
//         platformFee: Number(totals.platformFee || 0),
//         deliveryCharge: Number(totals.delivery || 0),
//         giftCardDiscount: Number(totals.couponDiscount || 0),
//         total,
//         demoPayment: !isCOD && !isGift,
//         createdAt: new Date().toISOString(),
//       };
//       const response = await axios.post(`${API_URL}/orders`, order);

//       if (isGift && giftInfo?.id != null) {
//         await axios.patch(`${API_URL}/giftCards/${giftInfo.id}`, {
//           balance: Math.max(
//             0,
//             Number(giftInfo.balance || 0) -
//               Number(giftInfo.appliedAmount || total),
//           ),
//         });
//       }

//       if (!payload.buyNow) {
//         const cartResponse = await axios.get(`${API_URL}/cart`);
//         const orderItemIds = new Set(items.map((item) => String(item.id)));
//         const userCartItems = (cartResponse.data || []).filter(
//           (item) =>
//             String(item.userId || "") === String(payload.userId || "") &&
//             orderItemIds.has(String(item.id)),
//         );
//         await Promise.all(
//           userCartItems.map((item) =>
//             axios.delete(`${API_URL}/cart/${item.id}`),
//           ),
//         );
//       }

//       setDemoConfirmed(true);
//       toast.success(
//         isCOD ? "Order placed. Pay on delivery." : "Demo order completed!",
//       );
//       navigate("/success", {
//         replace: true,
//         state: {
//           orderId: response.data?.id,
//           paymentMethod: method,
//           paymentMethodLabel: labels[method],
//           paymentStatus,
//           orderStatus: "Placed",
//           amount: total,
//           items: items.map((item) => ({
//             id: item.id,
//             productId: item.productId ?? item.id,
//             c_name: item.c_name || item.name || "Product",
//             c_img: item.c_img || item.image || "",
//             c_price: Number(item.c_price ?? item.price ?? 0),
//             qty: Math.max(1, Number(item.qty || item.quantity || 1)),
//           })),
//           address: payload.address,
//           demoPayment: !isCOD && !isGift,
//         },
//       });
//     } catch (error) {
//       console.error("Demo order error:", error);
//       toast.error(
//         "Could not save the order. Check that JSON Server is running and db.json has an orders collection.",
//       );
//     } finally {
//       setProcessing(false);
//     }
//   };

//   const selected = METHODS.find((entry) => entry.value === method);

//   return (
//     <main className="min-h-screen bg-[#f3f5f9] px-3 py-5 text-slate-900 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[1440px] overflow-hidden rounded-2xl bg-white shadow-xl">
//         <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-5 sm:px-8">
//           <button
//             onClick={() => navigate("/checkout")}
//             className="inline-flex items-center gap-3 font-semibold hover:text-blue-700"
//           >
//             <FaArrowLeft /> Back to checkout
//           </button>
//           <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
//             <FaLock /> Secure demo checkout
//           </div>
//         </header>

//         <div className="grid grid-cols-1 gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)]">
//           <section className="border-b border-slate-200 p-5 sm:p-8 lg:border-b-0 lg:border-r">
//             <div className="mb-6">
//               <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
//                 Abhira & Aura
//               </p>
//               <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
//                 Complete Payment
//               </h1>
//               <p className="mt-2 text-sm text-slate-500">
//                 Choose a method and complete a demo transaction.
//               </p>
//             </div>

//             <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
//               {METHODS.map((entry) => {
//                 const Icon = entry.icon;
//                 const active = method === entry.value;
//                 return (
//                   <button
//                     key={entry.value}
//                     type="button"
//                     onClick={() => setMethod(entry.value)}
//                     className={`flex min-h-24 items-start gap-3 rounded-xl border p-4 text-left transition ${
//                       active
//                         ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100"
//                         : "border-slate-200 bg-white hover:border-blue-300"
//                     }`}
//                   >
//                     <Icon
//                       className={`mt-1 text-xl ${active ? "text-blue-700" : "text-slate-500"}`}
//                     />
//                     <span className="min-w-0 flex-1">
//                       <span className="block font-bold">{entry.label}</span>
//                       <span className="mt-1 block text-xs leading-5 text-slate-500">
//                         {entry.description}
//                       </span>
//                     </span>
//                     <span
//                       className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${active ? "border-blue-600" : "border-slate-300"}`}
//                     >
//                       {active && (
//                         <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
//                       )}
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>

//             {method === "upi" && (
//               <div className="rounded-2xl border border-blue-100 bg-slate-50 p-5 text-center sm:p-7">
//                 <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
//                   <FaQrcode />
//                 </div>
//                 <h2 className="mt-3 text-xl font-bold">Scan QR and Pay</h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Demo only — no money will be transferred.
//                 </p>
//                 <div className="mx-auto mt-5 w-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
//                   <img
//                     src={qrUrl}
//                     alt="Demo UPI QR code"
//                     className="h-56 w-56"
//                   />
//                 </div>
//                 <p className="mt-4 text-xs text-slate-500">
//                   Demo UPI ID: {DEMO_UPI_ID}
//                 </p>
//                 <p className="mt-2 text-sm text-slate-600">Amount payable</p>
//                 <p className="text-3xl font-extrabold">{money(total)}</p>
//                 <a
//                   href={upiUri}
//                   className="mt-4 inline-flex rounded-xl border border-blue-600 px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
//                 >
//                   Open UPI app (demo)
//                 </a>
//                 <div className="mt-4 rounded-lg bg-amber-50 p-3 text-left text-xs leading-5 text-amber-800">
//                   This QR uses a placeholder demo UPI ID. Do not use it to send
//                   money. Use the button below to simulate a successful payment
//                   for testing.
//                 </div>
//               </div>
//             )}

//             {method === "card" && (
//               <div className="rounded-2xl border border-slate-200 p-5">
//                 <div className="mb-5 flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700">
//                     <FaCreditCard />
//                   </div>
//                   <div>
//                     <h2 className="font-bold">Card details</h2>
//                     <p className="text-sm text-slate-500">
//                       Use test details only. No card data is saved.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="space-y-4">
//                   <label className="block text-sm font-semibold">
//                     Cardholder name
//                     <input
//                       value={card.name}
//                       onChange={(e) =>
//                         setCard({ ...card, name: e.target.value })
//                       }
//                       autoComplete="off"
//                       placeholder="Name on card"
//                       className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                     />
//                   </label>
//                   <label className="block text-sm font-semibold">
//                     Card number
//                     <input
//                       value={card.number}
//                       onChange={(e) =>
//                         setCard({
//                           ...card,
//                           number: e.target.value
//                             .replace(/\D/g, "")
//                             .slice(0, 16)
//                             .replace(/(\d{4})(?=\d)/g, "$1 "),
//                         })
//                       }
//                       inputMode="numeric"
//                       autoComplete="off"
//                       placeholder="1234 5678 9012 3456"
//                       className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                     />
//                   </label>
//                   <div className="grid grid-cols-2 gap-3">
//                     <label className="block text-sm font-semibold">
//                       Expiry MM/YY
//                       <input
//                         value={card.expiry}
//                         onChange={(e) => {
//                           let v = e.target.value.replace(/\D/g, "").slice(0, 4);
//                           if (v.length > 2)
//                             v = `${v.slice(0, 2)}/${v.slice(2)}`;
//                           setCard({ ...card, expiry: v });
//                         }}
//                         placeholder="MM/YY"
//                         autoComplete="off"
//                         className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                       />
//                     </label>
//                     <label className="block text-sm font-semibold">
//                       CVV
//                       <input
//                         type="password"
//                         value={card.cvv}
//                         onChange={(e) =>
//                           setCard({
//                             ...card,
//                             cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
//                           })
//                         }
//                         inputMode="numeric"
//                         placeholder="•••"
//                         autoComplete="off"
//                         className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                       />
//                     </label>
//                   </div>
//                   <p className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
//                     Demo card form only. Do not enter real card details. No card
//                     data is sent or stored.
//                   </p>
//                 </div>
//               </div>
//             )}

//             {method === "giftcard" && (
//               <div className="rounded-2xl border border-slate-200 p-5">
//                 <div className="flex items-center gap-3">
//                   <FaGift className="text-2xl text-blue-700" />
//                   <div>
//                     <h2 className="font-bold">Abhira & Aura Gift Card</h2>
//                     <p className="text-sm text-slate-500">
//                       Validate a code in your local demo database.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mt-4 flex flex-col gap-2 sm:flex-row">
//                   <input
//                     value={giftCode}
//                     onChange={(e) => {
//                       setGiftCode(e.target.value.toUpperCase());
//                       setGiftInfo(null);
//                     }}
//                     placeholder="Enter gift card code"
//                     className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-600"
//                   />
//                   <button
//                     type="button"
//                     onClick={checkGiftCard}
//                     disabled={checkingGift}
//                     className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white disabled:opacity-60"
//                   >
//                     {checkingGift ? "Checking..." : "Verify card"}
//                   </button>
//                 </div>
//                 {giftInfo && (
//                   <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
//                     <FaCheckCircle className="mr-2 inline" />
//                     Verified · Balance {money(giftInfo.balance)} · Applied{" "}
//                     {money(giftInfo.appliedAmount)}
//                   </p>
//                 )}
//               </div>
//             )}

//             {method === "cod" && (
//               <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
//                 <div className="flex items-start gap-3">
//                   <FaMoneyBillWave className="mt-1 text-2xl text-emerald-700" />
//                   <div>
//                     <h2 className="font-bold text-emerald-900">
//                       Cash on Delivery
//                     </h2>
//                     <p className="mt-1 text-sm leading-6 text-emerald-800">
//                       Place the order now and pay the delivery partner when it
//                       arrives.
//                     </p>
//                     <p className="mt-3 font-bold text-emerald-900">
//                       Pay on delivery: {money(total)}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </section>

//           <aside className="bg-slate-50 p-5 sm:p-8">
//             <div className="sticky top-5 space-y-5">
//               <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//                 <div className="border-b border-slate-200 bg-blue-50 px-5 py-4">
//                   <h2 className="text-lg font-bold">Price Details</h2>
//                   <p className="mt-1 text-sm text-slate-500">
//                     {items.length} {items.length === 1 ? "product" : "products"}{" "}
//                     in your order
//                   </p>
//                 </div>
//                 <div className="space-y-4 p-5">
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">
//                       MRP (incl. of all taxes)
//                     </span>
//                     <span>{money(totals.mrpTotal)}</span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Discount on MRP</span>
//                     <span className="font-semibold text-emerald-700">
//                       − {money(totals.discount)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Platform Fee</span>
//                     <span>{money(totals.platformFee)}</span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Delivery Charges</span>
//                     <span
//                       className={
//                         Number(totals.delivery) === 0
//                           ? "font-semibold text-emerald-700"
//                           : ""
//                       }
//                     >
//                       {Number(totals.delivery) === 0
//                         ? "FREE"
//                         : money(totals.delivery)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Coupon / Gift Card</span>
//                     <span className="font-semibold text-emerald-700">
//                       − {money(totals.couponDiscount)}
//                     </span>
//                   </div>
//                   <div className="border-t border-dashed border-slate-300 pt-4">
//                     <div className="flex justify-between gap-4 text-lg font-extrabold">
//                       <span>Total Amount</span>
//                       <span className="text-blue-700">{money(total)}</span>
//                     </div>
//                     <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800">
//                       You save{" "}
//                       {money(
//                         Number(totals.discount || 0) +
//                           Number(totals.couponDiscount || 0),
//                       )}{" "}
//                       on this order
//                     </div>
//                   </div>
//                 </div>
//               </section>

//               <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//                 <div className="flex items-start gap-3">
//                   <FaShieldAlt className="mt-1 text-xl text-emerald-600" />
//                   <div>
//                     <h3 className="font-bold">Safe & Secure Payment</h3>
//                     <p className="mt-1 text-sm leading-5 text-slate-500">
//                       This is a demo checkout. It will not charge real money.
//                     </p>
//                   </div>
//                 </div>
//                 <button
//                   type="button"
//                   disabled={processing}
//                   onClick={completeDemoOrder}
//                   className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-3 text-lg font-extrabold text-slate-950 shadow-sm transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {processing
//                     ? "Processing demo..."
//                     : method === "cod"
//                       ? `Place Order · ${money(total)}`
//                       : method === "giftcard"
//                         ? `Redeem Gift Card · ${money(total)}`
//                         : `Simulate Demo Payment · ${money(total)}`}
//                 </button>
//                 <p className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
//                   <FaClock /> Demo only · No real payment is made
//                 </p>
//               </section>

//               <section className="rounded-xl border border-slate-200 bg-white p-4">
//                 <h3 className="font-bold">Order items</h3>
//                 <div className="mt-3 space-y-3">
//                   {items.map((item, i) => (
//                     <div
//                       key={item.id ?? item.productId ?? i}
//                       className="flex items-center gap-3"
//                     >
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
//                         {item.c_img || item.image ? (
//                           <img
//                             src={item.c_img || item.image}
//                             alt=""
//                             className="h-full w-full object-contain"
//                           />
//                         ) : (
//                           <span className="text-xs text-slate-400">Item</span>
//                         )}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <p className="truncate text-sm font-semibold">
//                           {item.c_name || item.name || "Product"}
//                         </p>
//                         <p className="text-xs text-slate-500">
//                           Qty: {Number(item.qty || item.quantity || 1)}
//                         </p>
//                       </div>
//                       <p className="shrink-0 text-sm font-semibold">
//                         {money(
//                           Number(item.c_price ?? item.price ?? 0) *
//                             Number(item.qty || item.quantity || 1),
//                         )}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             </div>
//           </aside>
//         </div>
//       </div>
//     </main>
//   );
// }

// import React, { useMemo, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   FaArrowLeft,
//   FaWallet,
//   FaCreditCard,
//   FaGift,
//   FaMoneyBillWave,
//   FaLock,
//   FaShieldAlt,
//   FaCheckCircle,
//   FaClock,
//   FaQrcode,
// } from "react-icons/fa";

// const API_URL = "http://localhost:3000";
// const UPI_ID = "r.abhisek2002-2@okaxis";

// const money = (value) =>
//   `₹${Math.max(0, Number(value || 0)).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

// const METHODS = [
//   {
//     value: "upi",
//     label: "UPI",
//     description: "Scan QR or open a UPI app",
//     icon: FaWallet,
//   },
//   {
//     value: "card",
//     label: "Credit / Debit Card",
//     description: "Visa, Mastercard or RuPay",
//     icon: FaCreditCard,
//   },
//   {
//     value: "giftcard",
//     label: "Abhira & Aura Gift Card",
//     description: "Redeem your gift-card balance",
//     icon: FaGift,
//   },
//   {
//     value: "cod",
//     label: "Cash on Delivery",
//     description: "Pay when your order arrives",
//     icon: FaMoneyBillWave,
//   },
// ];

// export default function Payment() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const payload = location.state || {};
//   const items = Array.isArray(payload.items) ? payload.items : [];
//   const totals = payload.totals || {};
//   const [method, setMethod] = useState(payload.paymentMethod || "upi");
//   const [processing, setProcessing] = useState(false);
//   const [card, setCard] = useState({
//     name: "",
//     number: "",
//     expiry: "",
//     cvv: "",
//   });
//   const [giftCode, setGiftCode] = useState(payload.giftCard?.code || "");
//   const [giftInfo, setGiftInfo] = useState(payload.giftCard || null);
//   const [checkingGift, setCheckingGift] = useState(false);
//   const [demoConfirmed, setDemoConfirmed] = useState(false);

//   const total = Number(totals.total || 0);
//   const upiUri = useMemo(() => {
//     const query = new URLSearchParams({
//       pa: UPI_ID,
//       pn: "HoopAndHeart",
//       am: total.toFixed(2),
//       cu: "INR",
//       tn: "HoopAndHeart order payment",
//     });
//     return `upi://pay?${query.toString()}`;
//   }, [total]);
//   const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=${encodeURIComponent(upiUri)}`;

//   if (!payload.items || !payload.totals) {
//     return (
//       <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
//         <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
//           <h1 className="text-2xl font-bold">Payment session not found</h1>
//           <p className="mt-2 text-slate-600">
//             Please return to checkout and click Continue again.
//           </p>
//           <button
//             onClick={() => navigate("/checkout")}
//             className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white"
//           >
//             Back to checkout
//           </button>
//         </div>
//       </main>
//     );
//   }

//   const checkGiftCard = async () => {
//     const code = giftCode.trim().toUpperCase();
//     if (!code) return toast.error("Enter a gift card code");
//     try {
//       setCheckingGift(true);
//       const response = await axios.get(`${API_URL}/giftCards`, {
//         params: { code },
//       });
//       const found = (response.data || []).find(
//         (g) =>
//           String(g.code || "").toUpperCase() === code && g.active !== false,
//       );
//       if (!found) {
//         setGiftInfo(null);
//         toast.error("Gift card not found or inactive");
//         return;
//       }
//       const balance = Number(found.balance ?? found.amount ?? 0);
//       if (balance < total) {
//         setGiftInfo(null);
//         toast.error(
//           `Gift card balance (${money(balance)}) is less than the order total (${money(total)}).`,
//         );
//         return;
//       }
//       setGiftInfo({ id: found.id, code, balance, appliedAmount: total });
//       toast.success("Gift card verified for this demo order");
//     } catch (error) {
//       console.error(error);
//       toast.error("Could not check gift card. Check JSON Server /giftCards.");
//     } finally {
//       setCheckingGift(false);
//     }
//   };

//   const completeDemoOrder = async () => {
//     if (!items.length) return toast.error("No order items were found.");
//     if (method === "giftcard" && !giftInfo)
//       return toast.error("Verify a valid gift card first.");

//     if (method === "card") {
//       const digits = card.number.replace(/\D/g, "");
//       const [monthText, yearText] = card.expiry.split("/");
//       const month = Number(monthText);
//       const year = Number(`20${yearText}`);
//       const expiryDate = new Date(year, month, 0, 23, 59, 59);
//       if (
//         !card.name.trim() ||
//         digits.length !== 16 ||
//         !/^\d{2}\/\d{2}$/.test(card.expiry) ||
//         month < 1 ||
//         month > 12 ||
//         !Number.isFinite(expiryDate.getTime()) ||
//         expiryDate < new Date() ||
//         !/^\d{3,4}$/.test(card.cvv)
//       ) {
//         toast.error(
//           "Enter a valid demo card name, 16-digit number, future MM/YY expiry and CVV.",
//         );
//         return;
//       }
//     }

//     try {
//       setProcessing(true);
//       const isCOD = method === "cod";
//       const isGift = method === "giftcard";
//       const labels = {
//         upi: "UPI (Demo)",
//         card: "Credit / Debit Card (Demo)",
//         giftcard: "Abhira & Aura Gift Card",
//         cod: "Cash on Delivery",
//       };
//       const paymentStatus = isCOD
//         ? "Pending - Cash on Delivery"
//         : isGift
//           ? "Paid by Gift Card"
//           : method === "upi"
//             ? "Pending - Awaiting UPI verification"
//             : "Pending - Awaiting card gateway verification";
//       const order = {
//         userId: payload.userId || "",
//         customerName: payload.customerName || "Customer",
//         customerEmail: payload.customerEmail || "",
//         items: items.map((item) => ({
//           productId: item.productId ?? item.id,
//           name: item.c_name || item.name || "Product",
//           image: item.c_img || item.image || "",
//           unitPrice: Number(item.c_price ?? item.price ?? 0),
//           quantity: Math.max(1, Number(item.qty || item.quantity || 1)),
//         })),
//         address: payload.address || null,
//         paymentMethod: labels[method],
//         paymentStatus,
//         orderStatus:
//           method === "upi" || method === "card" ? "Payment Pending" : "Placed",
//         mrpTotal: Number(totals.mrpTotal || 0),
//         discount: Number(totals.discount || 0),
//         platformFee: Number(totals.platformFee || 0),
//         deliveryCharge: Number(totals.delivery || 0),
//         giftCardDiscount: Number(totals.couponDiscount || 0),
//         total,
//         amount: total,
//         demoPayment: method === "upi" || method === "card",
//         paymentVerified: isGift,
//         createdAt: new Date().toISOString(),
//       };
//       const response = await axios.post(`${API_URL}/orders`, order);

//       if (isGift && giftInfo?.id != null) {
//         await axios.patch(`${API_URL}/giftCards/${giftInfo.id}`, {
//           balance: Math.max(
//             0,
//             Number(giftInfo.balance || 0) -
//               Number(giftInfo.appliedAmount || total),
//           ),
//         });
//       }

//       if (!payload.buyNow && (isCOD || isGift)) {
//         const cartResponse = await axios.get(`${API_URL}/cart`);
//         const orderItemIds = new Set(items.map((item) => String(item.id)));
//         const userCartItems = (cartResponse.data || []).filter(
//           (item) =>
//             String(item.userId || "") === String(payload.userId || "") &&
//             orderItemIds.has(String(item.id)),
//         );
//         await Promise.all(
//           userCartItems.map((item) =>
//             axios.delete(`${API_URL}/cart/${item.id}`),
//           ),
//         );
//       }

//       setDemoConfirmed(true);
//       toast.success(
//         isCOD
//           ? "Order placed. Payment is due on delivery."
//           : isGift
//             ? "Gift card redeemed and order placed."
//             : "Order saved. Payment is pending gateway verification; no payment was confirmed by this demo.",
//       );
//       navigate("/success", {
//         replace: true,
//         state: {
//           orderId: response.data?.id,
//           paymentMethod: method,
//           paymentMethodLabel: labels[method],
//           paymentStatus,
//           orderStatus:
//             method === "upi" || method === "card"
//               ? "Payment Pending"
//               : "Placed",
//           amount: total,
//           total,
//           items: items.map((item) => ({
//             id: item.id,
//             productId: item.productId ?? item.id,
//             c_name: item.c_name || item.name || "Product",
//             c_img: item.c_img || item.image || "",
//             c_price: Number(item.c_price ?? item.price ?? 0),
//             qty: Math.max(1, Number(item.qty || item.quantity || 1)),
//           })),
//           address: payload.address,
//           demoPayment: method === "upi" || method === "card",
//           paymentVerified: isGift,
//         },
//       });
//     } catch (error) {
//       console.error("Demo order error:", error);
//       toast.error(
//         "Could not save the order. Check that JSON Server is running and db.json has an orders collection.",
//       );
//     } finally {
//       setProcessing(false);
//     }
//   };

//   const selected = METHODS.find((entry) => entry.value === method);

//   return (
//     <main className="min-h-screen bg-[#f3f5f9] px-3 py-5 text-slate-900 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[1440px] overflow-hidden rounded-2xl bg-white shadow-xl">
//         <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-5 sm:px-8">
//           <button
//             onClick={() => navigate("/checkout")}
//             className="inline-flex items-center gap-3 font-semibold hover:text-blue-700"
//           >
//             <FaArrowLeft /> Back to checkout
//           </button>
//           <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
//             <FaLock /> Secure demo checkout
//           </div>
//         </header>

//         <div className="grid grid-cols-1 gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)]">
//           <section className="border-b border-slate-200 p-5 sm:p-8 lg:border-b-0 lg:border-r">
//             <div className="mb-6">
//               <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
//                 Abhira & Aura
//               </p>
//               <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
//                 Complete Payment
//               </h1>
//               <p className="mt-2 text-sm text-slate-500">
//                 Choose a payment method. UPI and card payments remain pending
//                 until verified by a payment gateway.
//               </p>
//             </div>

//             <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
//               {METHODS.map((entry) => {
//                 const Icon = entry.icon;
//                 const active = method === entry.value;
//                 return (
//                   <button
//                     key={entry.value}
//                     type="button"
//                     onClick={() => setMethod(entry.value)}
//                     className={`flex min-h-24 items-start gap-3 rounded-xl border p-4 text-left transition ${
//                       active
//                         ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100"
//                         : "border-slate-200 bg-white hover:border-blue-300"
//                     }`}
//                   >
//                     <Icon
//                       className={`mt-1 text-xl ${active ? "text-blue-700" : "text-slate-500"}`}
//                     />
//                     <span className="min-w-0 flex-1">
//                       <span className="block font-bold">{entry.label}</span>
//                       <span className="mt-1 block text-xs leading-5 text-slate-500">
//                         {entry.description}
//                       </span>
//                     </span>
//                     <span
//                       className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${active ? "border-blue-600" : "border-slate-300"}`}
//                     >
//                       {active && (
//                         <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
//                       )}
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>

//             {method === "upi" && (
//               <div className="rounded-2xl border border-blue-100 bg-slate-50 p-5 text-center sm:p-7">
//                 <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
//                   <FaQrcode />
//                 </div>
//                 <h2 className="mt-3 text-xl font-bold">Scan QR and Pay</h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Scan using a UPI app. Payment status cannot be verified by
//                   this demo page.
//                 </p>
//                 <div className="mx-auto mt-5 w-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
//                   <img
//                     src={qrUrl}
//                     alt="Demo UPI QR code"
//                     className="h-56 w-56"
//                   />
//                 </div>
//                 <p className="mt-4 text-xs text-slate-500">UPI ID: {UPI_ID}</p>
//                 <p className="mt-2 text-sm text-slate-600">Amount payable</p>
//                 <p className="text-3xl font-extrabold">{money(total)}</p>
//                 <a
//                   href={upiUri}
//                   className="mt-4 inline-flex rounded-xl border border-blue-600 px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
//                 >
//                   Open UPI app
//                 </a>
//                 <div className="mt-4 rounded-lg bg-amber-50 p-3 text-left text-xs leading-5 text-amber-800">
//                   This QR uses your configured UPI ID and the displayed amount.
//                   This website cannot verify whether the transfer succeeded.
//                   Your order will remain payment-pending until a payment gateway
//                   confirms it.
//                 </div>
//               </div>
//             )}

//             {method === "card" && (
//               <div className="rounded-2xl border border-slate-200 p-5">
//                 <div className="mb-5 flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700">
//                     <FaCreditCard />
//                   </div>
//                   <div>
//                     <h2 className="font-bold">Card details</h2>
//                     <p className="text-sm text-slate-500">
//                       Demo form only. No card data is saved or sent to a bank.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="space-y-4">
//                   <label className="block text-sm font-semibold">
//                     Cardholder name
//                     <input
//                       value={card.name}
//                       onChange={(e) =>
//                         setCard({ ...card, name: e.target.value })
//                       }
//                       autoComplete="off"
//                       placeholder="Name on card"
//                       className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                     />
//                   </label>
//                   <label className="block text-sm font-semibold">
//                     Card number
//                     <input
//                       value={card.number}
//                       onChange={(e) =>
//                         setCard({
//                           ...card,
//                           number: e.target.value
//                             .replace(/\D/g, "")
//                             .slice(0, 16)
//                             .replace(/(\d{4})(?=\d)/g, "$1 "),
//                         })
//                       }
//                       inputMode="numeric"
//                       autoComplete="off"
//                       placeholder="1234 5678 9012 3456"
//                       className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                     />
//                   </label>
//                   <div className="grid grid-cols-2 gap-3">
//                     <label className="block text-sm font-semibold">
//                       Expiry MM/YY
//                       <input
//                         value={card.expiry}
//                         onChange={(e) => {
//                           let v = e.target.value.replace(/\D/g, "").slice(0, 4);
//                           if (v.length > 2)
//                             v = `${v.slice(0, 2)}/${v.slice(2)}`;
//                           setCard({ ...card, expiry: v });
//                         }}
//                         placeholder="MM/YY"
//                         autoComplete="off"
//                         className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                       />
//                     </label>
//                     <label className="block text-sm font-semibold">
//                       CVV
//                       <input
//                         type="password"
//                         value={card.cvv}
//                         onChange={(e) =>
//                           setCard({
//                             ...card,
//                             cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
//                           })
//                         }
//                         inputMode="numeric"
//                         placeholder="•••"
//                         autoComplete="off"
//                         className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                       />
//                     </label>
//                   </div>
//                   <p className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
//                     Demo card form only. Do not enter real card details. This
//                     form cannot charge a card; it creates an order pending
//                     gateway verification.
//                   </p>
//                 </div>
//               </div>
//             )}

//             {method === "giftcard" && (
//               <div className="rounded-2xl border border-slate-200 p-5">
//                 <div className="flex items-center gap-3">
//                   <FaGift className="text-2xl text-blue-700" />
//                   <div>
//                     <h2 className="font-bold">Abhira & Aura Gift Card</h2>
//                     <p className="text-sm text-slate-500">
//                       Validate a code in your local demo database.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mt-4 flex flex-col gap-2 sm:flex-row">
//                   <input
//                     value={giftCode}
//                     onChange={(e) => {
//                       setGiftCode(e.target.value.toUpperCase());
//                       setGiftInfo(null);
//                     }}
//                     placeholder="Enter gift card code"
//                     className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-600"
//                   />
//                   <button
//                     type="button"
//                     onClick={checkGiftCard}
//                     disabled={checkingGift}
//                     className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white disabled:opacity-60"
//                   >
//                     {checkingGift ? "Checking..." : "Verify card"}
//                   </button>
//                 </div>
//                 {giftInfo && (
//                   <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
//                     <FaCheckCircle className="mr-2 inline" />
//                     Verified · Balance {money(giftInfo.balance)} · Applied{" "}
//                     {money(giftInfo.appliedAmount)}
//                   </p>
//                 )}
//               </div>
//             )}

//             {method === "cod" && (
//               <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
//                 <div className="flex items-start gap-3">
//                   <FaMoneyBillWave className="mt-1 text-2xl text-emerald-700" />
//                   <div>
//                     <h2 className="font-bold text-emerald-900">
//                       Cash on Delivery
//                     </h2>
//                     <p className="mt-1 text-sm leading-6 text-emerald-800">
//                       Place the order now and pay the delivery partner when it
//                       arrives.
//                     </p>
//                     <p className="mt-3 font-bold text-emerald-900">
//                       Pay on delivery: {money(total)}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </section>

//           <aside className="bg-slate-50 p-5 sm:p-8">
//             <div className="sticky top-5 space-y-5">
//               <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//                 <div className="border-b border-slate-200 bg-blue-50 px-5 py-4">
//                   <h2 className="text-lg font-bold">Price Details</h2>
//                   <p className="mt-1 text-sm text-slate-500">
//                     {items.length} {items.length === 1 ? "product" : "products"}{" "}
//                     in your order
//                   </p>
//                 </div>
//                 <div className="space-y-4 p-5">
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">
//                       MRP (incl. of all taxes)
//                     </span>
//                     <span>{money(totals.mrpTotal)}</span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Discount on MRP</span>
//                     <span className="font-semibold text-emerald-700">
//                       − {money(totals.discount)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Platform Fee</span>
//                     <span>{money(totals.platformFee)}</span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Delivery Charges</span>
//                     <span
//                       className={
//                         Number(totals.delivery) === 0
//                           ? "font-semibold text-emerald-700"
//                           : ""
//                       }
//                     >
//                       {Number(totals.delivery) === 0
//                         ? "FREE"
//                         : money(totals.delivery)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Coupon / Gift Card</span>
//                     <span className="font-semibold text-emerald-700">
//                       − {money(totals.couponDiscount)}
//                     </span>
//                   </div>
//                   <div className="border-t border-dashed border-slate-300 pt-4">
//                     <div className="flex justify-between gap-4 text-lg font-extrabold">
//                       <span>Total Amount</span>
//                       <span className="text-blue-700">{money(total)}</span>
//                     </div>
//                     <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800">
//                       You save{" "}
//                       {money(
//                         Number(totals.discount || 0) +
//                           Number(totals.couponDiscount || 0),
//                       )}{" "}
//                       on this order
//                     </div>
//                   </div>
//                 </div>
//               </section>

//               <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//                 <div className="flex items-start gap-3">
//                   <FaShieldAlt className="mt-1 text-xl text-emerald-600" />
//                   <div>
//                     <h3 className="font-bold">Safe & Secure Payment</h3>
//                     <p className="mt-1 text-sm leading-5 text-slate-500">
//                       UPI/card payments require gateway verification. COD
//                       remains unpaid until delivery.
//                     </p>
//                   </div>
//                 </div>
//                 <button
//                   type="button"
//                   disabled={processing}
//                   onClick={completeDemoOrder}
//                   className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-3 text-lg font-extrabold text-slate-950 shadow-sm transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {processing
//                     ? "Processing demo..."
//                     : method === "cod"
//                       ? `Place Order · ${money(total)}`
//                       : method === "giftcard"
//                         ? `Redeem Gift Card · ${money(total)}`
//                         : `Create Payment-Pending Order · ${money(total)}`}
//                 </button>
//                 <p className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
//                   <FaClock /> Online payment status is not verified on this demo
//                 </p>
//               </section>

//               <section className="rounded-xl border border-slate-200 bg-white p-4">
//                 <h3 className="font-bold">Order items</h3>
//                 <div className="mt-3 space-y-3">
//                   {items.map((item, i) => (
//                     <div
//                       key={item.id ?? item.productId ?? i}
//                       className="flex items-center gap-3"
//                     >
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
//                         {item.c_img || item.image ? (
//                           <img
//                             src={item.c_img || item.image}
//                             alt=""
//                             className="h-full w-full object-contain"
//                           />
//                         ) : (
//                           <span className="text-xs text-slate-400">Item</span>
//                         )}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <p className="truncate text-sm font-semibold">
//                           {item.c_name || item.name || "Product"}
//                         </p>
//                         <p className="text-xs text-slate-500">
//                           Qty: {Number(item.qty || item.quantity || 1)}
//                         </p>
//                       </div>
//                       <p className="shrink-0 text-sm font-semibold">
//                         {money(
//                           Number(item.c_price ?? item.price ?? 0) *
//                             Number(item.qty || item.quantity || 1),
//                         )}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             </div>
//           </aside>
//         </div>
//       </div>
//     </main>
//   );
// }

// import React, { useMemo, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   FaArrowLeft,
//   FaWallet,
//   FaCreditCard,
//   FaGift,
//   FaMoneyBillWave,
//   FaLock,
//   FaShieldAlt,
//   FaCheckCircle,
//   FaClock,
//   FaQrcode,
// } from "react-icons/fa";

// const API_URL = "http://localhost:3000";
// const UPI_ID = "r.abhisek2002-2@okaxis";

// const money = (value) =>
//   `₹${Math.max(0, Number(value || 0)).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

// const METHODS = [
//   {
//     value: "upi",
//     label: "UPI",
//     description: "Scan QR or open a UPI app",
//     icon: FaWallet,
//   },
//   {
//     value: "card",
//     label: "Credit / Debit Card",
//     description: "Visa, Mastercard or RuPay",
//     icon: FaCreditCard,
//   },
//   {
//     value: "giftcard",
//     label: "Abhira & Aura Gift Card",
//     description: "Redeem your gift-card balance",
//     icon: FaGift,
//   },
//   {
//     value: "cod",
//     label: "Cash on Delivery",
//     description: "Pay when your order arrives",
//     icon: FaMoneyBillWave,
//   },
// ];

// export default function Payment() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const payload = location.state || {};
//   const items = Array.isArray(payload.items) ? payload.items : [];
//   const totals = payload.totals || {};
//   const [method, setMethod] = useState(payload.paymentMethod || "upi");
//   const [processing, setProcessing] = useState(false);
//   const [card, setCard] = useState({
//     name: "",
//     number: "",
//     expiry: "",
//     cvv: "",
//   });
//   const [giftCode, setGiftCode] = useState(payload.giftCard?.code || "");
//   const [giftInfo, setGiftInfo] = useState(payload.giftCard || null);
//   const [checkingGift, setCheckingGift] = useState(false);
//   const [demoConfirmed, setDemoConfirmed] = useState(false);

//   const total = Number(totals.total || 0);
//   const upiUri = useMemo(() => {
//     const query = new URLSearchParams({
//       pa: UPI_ID,
//       pn: "HoopAndHeart",
//       am: total.toFixed(2),
//       cu: "INR",
//       tn: "HoopAndHeart order payment",
//     });
//     return `upi://pay?${query.toString()}`;
//   }, [total]);
//   const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=${encodeURIComponent(upiUri)}`;

//   if (!payload.items || !payload.totals) {
//     return (
//       <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
//         <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
//           <h1 className="text-2xl font-bold">Payment session not found</h1>
//           <p className="mt-2 text-slate-600">
//             Please return to checkout and click Continue again.
//           </p>
//           <button
//             onClick={() => navigate("/checkout")}
//             className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white"
//           >
//             Back to checkout
//           </button>
//         </div>
//       </main>
//     );
//   }

//   const checkGiftCard = async () => {
//     const code = giftCode.trim().toUpperCase();
//     if (!code) return toast.error("Enter a gift card code");
//     try {
//       setCheckingGift(true);
//       const response = await axios.get(`${API_URL}/giftCards`, {
//         params: { code },
//       });
//       const found = (response.data || []).find(
//         (g) =>
//           String(g.code || "").toUpperCase() === code && g.active !== false,
//       );
//       if (!found) {
//         setGiftInfo(null);
//         toast.error("Gift card not found or inactive");
//         return;
//       }
//       const balance = Number(found.balance ?? found.amount ?? 0);
//       if (balance < total) {
//         setGiftInfo(null);
//         toast.error(
//           `Gift card balance (${money(balance)}) is less than the order total (${money(total)}).`,
//         );
//         return;
//       }
//       setGiftInfo({ id: found.id, code, balance, appliedAmount: total });
//       toast.success("Gift card verified for this demo order");
//     } catch (error) {
//       console.error(error);
//       toast.error("Could not check gift card. Check JSON Server /giftCards.");
//     } finally {
//       setCheckingGift(false);
//     }
//   };

//   const completeDemoOrder = async () => {
//     if (!items.length) return toast.error("No order items were found.");
//     if (method === "giftcard" && !giftInfo)
//       return toast.error("Verify a valid gift card first.");

//     if (method === "card") {
//       const digits = card.number.replace(/\D/g, "");
//       const [monthText, yearText] = card.expiry.split("/");
//       const month = Number(monthText);
//       const year = Number(`20${yearText}`);
//       const expiryDate = new Date(year, month, 0, 23, 59, 59);
//       if (
//         !card.name.trim() ||
//         digits.length !== 16 ||
//         !/^\d{2}\/\d{2}$/.test(card.expiry) ||
//         month < 1 ||
//         month > 12 ||
//         !Number.isFinite(expiryDate.getTime()) ||
//         expiryDate < new Date() ||
//         !/^\d{3,4}$/.test(card.cvv)
//       ) {
//         toast.error(
//           "Enter a valid demo card name, 16-digit number, future MM/YY expiry and CVV.",
//         );
//         return;
//       }
//     }

//     try {
//       setProcessing(true);
//       const isCOD = method === "cod";
//       const isGift = method === "giftcard";
//       const labels = {
//         upi: "UPI (Demo)",
//         card: "Credit / Debit Card (Demo)",
//         giftcard: "Abhira & Aura Gift Card",
//         cod: "Cash on Delivery",
//       };
//       const paymentStatus = isCOD
//         ? "Pending - Cash on Delivery"
//         : isGift
//           ? "Paid by Gift Card"
//           : method === "upi"
//             ? "Pending - Awaiting UPI verification"
//             : "Pending - Awaiting card gateway verification";
//       let storedUser = {};
//       for (const storage of [sessionStorage, localStorage]) {
//         try {
//           const rawUser = storage.getItem("user");
//           if (rawUser) {
//             storedUser = JSON.parse(rawUser) || {};
//             break;
//           }
//         } catch (storageError) {
//           console.warn(
//             "Could not read current user for order ownership",
//             storageError,
//           );
//         }
//       }
//       const currentUserId = String(
//         payload.userId ??
//           storedUser.id ??
//           storedUser.userId ??
//           storedUser.email ??
//           storedUser.username ??
//           "",
//       );
//       const currentEmail = payload.customerEmail || storedUser.email || "";
//       const order = {
//         userId: currentUserId,
//         customerId: currentUserId,
//         customerName:
//           payload.customerName ||
//           storedUser.name ||
//           storedUser.fullName ||
//           storedUser.username ||
//           "Customer",
//         customerEmail: currentEmail,
//         email: currentEmail,
//         items: items.map((item) => ({
//           productId: item.productId ?? item.id,
//           name: item.c_name || item.name || "Product",
//           image: item.c_img || item.image || "",
//           unitPrice: Number(item.c_price ?? item.price ?? 0),
//           quantity: Math.max(1, Number(item.qty || item.quantity || 1)),
//         })),
//         address: payload.address || null,
//         paymentMethod: labels[method],
//         paymentStatus,
//         orderStatus:
//           method === "upi" || method === "card" ? "Payment Pending" : "Placed",
//         mrpTotal: Number(totals.mrpTotal || 0),
//         discount: Number(totals.discount || 0),
//         platformFee: Number(totals.platformFee || 0),
//         deliveryCharge: Number(totals.delivery || 0),
//         giftCardDiscount: Number(totals.couponDiscount || 0),
//         total,
//         amount: total,
//         orderDate: new Date().toISOString(),
//         demoPayment: method === "upi" || method === "card",
//         paymentVerified: isGift,
//         createdAt: new Date().toISOString(),
//       };
//       const response = await axios.post(`${API_URL}/orders`, order);

//       if (isGift && giftInfo?.id != null) {
//         await axios.patch(`${API_URL}/giftCards/${giftInfo.id}`, {
//           balance: Math.max(
//             0,
//             Number(giftInfo.balance || 0) -
//               Number(giftInfo.appliedAmount || total),
//           ),
//         });
//       }

//       if (!payload.buyNow && (isCOD || isGift)) {
//         const cartResponse = await axios.get(`${API_URL}/cart`);
//         const orderItemIds = new Set(items.map((item) => String(item.id)));
//         const userCartItems = (cartResponse.data || []).filter(
//           (item) =>
//             String(item.userId || "") === String(payload.userId || "") &&
//             orderItemIds.has(String(item.id)),
//         );
//         await Promise.all(
//           userCartItems.map((item) =>
//             axios.delete(`${API_URL}/cart/${item.id}`),
//           ),
//         );
//       }

//       setDemoConfirmed(true);
//       toast.success(
//         isCOD
//           ? "Order placed. Payment is due on delivery."
//           : isGift
//             ? "Gift card redeemed and order placed."
//             : "Order saved. Payment is pending gateway verification; no payment was confirmed by this demo.",
//       );
//       navigate("/success", {
//         replace: true,
//         state: {
//           orderId: response.data?.id,
//           paymentMethod: method,
//           paymentMethodLabel: labels[method],
//           paymentStatus,
//           orderStatus:
//             method === "upi" || method === "card"
//               ? "Payment Pending"
//               : "Placed",
//           amount: total,
//           total,
//           items: items.map((item) => ({
//             id: item.id,
//             productId: item.productId ?? item.id,
//             c_name: item.c_name || item.name || "Product",
//             c_img: item.c_img || item.image || "",
//             c_price: Number(item.c_price ?? item.price ?? 0),
//             qty: Math.max(1, Number(item.qty || item.quantity || 1)),
//           })),
//           address: payload.address,
//           demoPayment: method === "upi" || method === "card",
//           paymentVerified: isGift,
//         },
//       });
//     } catch (error) {
//       console.error("Demo order error:", error);
//       toast.error(
//         "Could not save the order. Check that JSON Server is running and db.json has an orders collection.",
//       );
//     } finally {
//       setProcessing(false);
//     }
//   };

//   const selected = METHODS.find((entry) => entry.value === method);

//   return (
//     <main className="min-h-screen bg-[#f3f5f9] px-3 py-5 text-slate-900 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[1440px] overflow-hidden rounded-2xl bg-white shadow-xl">
//         <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-5 sm:px-8">
//           <button
//             onClick={() => navigate("/checkout")}
//             className="inline-flex items-center gap-3 font-semibold hover:text-blue-700"
//           >
//             <FaArrowLeft /> Back to checkout
//           </button>
//           <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
//             <FaLock /> Secure demo checkout
//           </div>
//         </header>

//         <div className="grid grid-cols-1 gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)]">
//           <section className="border-b border-slate-200 p-5 sm:p-8 lg:border-b-0 lg:border-r">
//             <div className="mb-6">
//               <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
//                 Abhira & Aura
//               </p>
//               <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
//                 Complete Payment
//               </h1>
//               <p className="mt-2 text-sm text-slate-500">
//                 Choose a payment method. UPI and card payments remain pending
//                 until verified by a payment gateway.
//               </p>
//             </div>

//             <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
//               {METHODS.map((entry) => {
//                 const Icon = entry.icon;
//                 const active = method === entry.value;
//                 return (
//                   <button
//                     key={entry.value}
//                     type="button"
//                     onClick={() => setMethod(entry.value)}
//                     className={`flex min-h-24 items-start gap-3 rounded-xl border p-4 text-left transition ${
//                       active
//                         ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100"
//                         : "border-slate-200 bg-white hover:border-blue-300"
//                     }`}
//                   >
//                     <Icon
//                       className={`mt-1 text-xl ${active ? "text-blue-700" : "text-slate-500"}`}
//                     />
//                     <span className="min-w-0 flex-1">
//                       <span className="block font-bold">{entry.label}</span>
//                       <span className="mt-1 block text-xs leading-5 text-slate-500">
//                         {entry.description}
//                       </span>
//                     </span>
//                     <span
//                       className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${active ? "border-blue-600" : "border-slate-300"}`}
//                     >
//                       {active && (
//                         <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
//                       )}
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>

//             {method === "upi" && (
//               <div className="rounded-2xl border border-blue-100 bg-slate-50 p-5 text-center sm:p-7">
//                 <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
//                   <FaQrcode />
//                 </div>
//                 <h2 className="mt-3 text-xl font-bold">Scan QR and Pay</h2>
//                 <p className="mt-1 text-sm text-slate-500">
//                   Scan using a UPI app. Payment status cannot be verified by
//                   this demo page.
//                 </p>
//                 <div className="mx-auto mt-5 w-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
//                   <img
//                     src={qrUrl}
//                     alt="Demo UPI QR code"
//                     className="h-56 w-56"
//                   />
//                 </div>
//                 <p className="mt-4 text-xs text-slate-500">UPI ID: {UPI_ID}</p>
//                 <p className="mt-2 text-sm text-slate-600">Amount payable</p>
//                 <p className="text-3xl font-extrabold">{money(total)}</p>
//                 <a
//                   href={upiUri}
//                   className="mt-4 inline-flex rounded-xl border border-blue-600 px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
//                 >
//                   Open UPI app
//                 </a>
//                 <div className="mt-4 rounded-lg bg-amber-50 p-3 text-left text-xs leading-5 text-amber-800">
//                   This QR uses your configured UPI ID and the displayed amount.
//                   This website cannot verify whether the transfer succeeded.
//                   Your order will remain payment-pending until a payment gateway
//                   confirms it.
//                 </div>
//               </div>
//             )}

//             {method === "card" && (
//               <div className="rounded-2xl border border-slate-200 p-5">
//                 <div className="mb-5 flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700">
//                     <FaCreditCard />
//                   </div>
//                   <div>
//                     <h2 className="font-bold">Card details</h2>
//                     <p className="text-sm text-slate-500">
//                       Demo form only. No card data is saved or sent to a bank.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="space-y-4">
//                   <label className="block text-sm font-semibold">
//                     Cardholder name
//                     <input
//                       value={card.name}
//                       onChange={(e) =>
//                         setCard({ ...card, name: e.target.value })
//                       }
//                       autoComplete="off"
//                       placeholder="Name on card"
//                       className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                     />
//                   </label>
//                   <label className="block text-sm font-semibold">
//                     Card number
//                     <input
//                       value={card.number}
//                       onChange={(e) =>
//                         setCard({
//                           ...card,
//                           number: e.target.value
//                             .replace(/\D/g, "")
//                             .slice(0, 16)
//                             .replace(/(\d{4})(?=\d)/g, "$1 "),
//                         })
//                       }
//                       inputMode="numeric"
//                       autoComplete="off"
//                       placeholder="1234 5678 9012 3456"
//                       className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                     />
//                   </label>
//                   <div className="grid grid-cols-2 gap-3">
//                     <label className="block text-sm font-semibold">
//                       Expiry MM/YY
//                       <input
//                         value={card.expiry}
//                         onChange={(e) => {
//                           let v = e.target.value.replace(/\D/g, "").slice(0, 4);
//                           if (v.length > 2)
//                             v = `${v.slice(0, 2)}/${v.slice(2)}`;
//                           setCard({ ...card, expiry: v });
//                         }}
//                         placeholder="MM/YY"
//                         autoComplete="off"
//                         className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                       />
//                     </label>
//                     <label className="block text-sm font-semibold">
//                       CVV
//                       <input
//                         type="password"
//                         value={card.cvv}
//                         onChange={(e) =>
//                           setCard({
//                             ...card,
//                             cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
//                           })
//                         }
//                         inputMode="numeric"
//                         placeholder="•••"
//                         autoComplete="off"
//                         className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
//                       />
//                     </label>
//                   </div>
//                   <p className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
//                     Demo card form only. Do not enter real card details. This
//                     form cannot charge a card; it creates an order pending
//                     gateway verification.
//                   </p>
//                 </div>
//               </div>
//             )}

//             {method === "giftcard" && (
//               <div className="rounded-2xl border border-slate-200 p-5">
//                 <div className="flex items-center gap-3">
//                   <FaGift className="text-2xl text-blue-700" />
//                   <div>
//                     <h2 className="font-bold">Abhira & Aura Gift Card</h2>
//                     <p className="text-sm text-slate-500">
//                       Validate a code in your local demo database.
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mt-4 flex flex-col gap-2 sm:flex-row">
//                   <input
//                     value={giftCode}
//                     onChange={(e) => {
//                       setGiftCode(e.target.value.toUpperCase());
//                       setGiftInfo(null);
//                     }}
//                     placeholder="Enter gift card code"
//                     className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-600"
//                   />
//                   <button
//                     type="button"
//                     onClick={checkGiftCard}
//                     disabled={checkingGift}
//                     className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white disabled:opacity-60"
//                   >
//                     {checkingGift ? "Checking..." : "Verify card"}
//                   </button>
//                 </div>
//                 {giftInfo && (
//                   <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
//                     <FaCheckCircle className="mr-2 inline" />
//                     Verified · Balance {money(giftInfo.balance)} · Applied{" "}
//                     {money(giftInfo.appliedAmount)}
//                   </p>
//                 )}
//               </div>
//             )}

//             {method === "cod" && (
//               <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
//                 <div className="flex items-start gap-3">
//                   <FaMoneyBillWave className="mt-1 text-2xl text-emerald-700" />
//                   <div>
//                     <h2 className="font-bold text-emerald-900">
//                       Cash on Delivery
//                     </h2>
//                     <p className="mt-1 text-sm leading-6 text-emerald-800">
//                       Place the order now and pay the delivery partner when it
//                       arrives.
//                     </p>
//                     <p className="mt-3 font-bold text-emerald-900">
//                       Pay on delivery: {money(total)}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </section>

//           <aside className="bg-slate-50 p-5 sm:p-8">
//             <div className="sticky top-5 space-y-5">
//               <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//                 <div className="border-b border-slate-200 bg-blue-50 px-5 py-4">
//                   <h2 className="text-lg font-bold">Price Details</h2>
//                   <p className="mt-1 text-sm text-slate-500">
//                     {items.length} {items.length === 1 ? "product" : "products"}{" "}
//                     in your order
//                   </p>
//                 </div>
//                 <div className="space-y-4 p-5">
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">
//                       MRP (incl. of all taxes)
//                     </span>
//                     <span>{money(totals.mrpTotal)}</span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Discount on MRP</span>
//                     <span className="font-semibold text-emerald-700">
//                       − {money(totals.discount)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Platform Fee</span>
//                     <span>{money(totals.platformFee)}</span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Delivery Charges</span>
//                     <span
//                       className={
//                         Number(totals.delivery) === 0
//                           ? "font-semibold text-emerald-700"
//                           : ""
//                       }
//                     >
//                       {Number(totals.delivery) === 0
//                         ? "FREE"
//                         : money(totals.delivery)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between gap-4 text-sm">
//                     <span className="text-slate-600">Coupon / Gift Card</span>
//                     <span className="font-semibold text-emerald-700">
//                       − {money(totals.couponDiscount)}
//                     </span>
//                   </div>
//                   <div className="border-t border-dashed border-slate-300 pt-4">
//                     <div className="flex justify-between gap-4 text-lg font-extrabold">
//                       <span>Total Amount</span>
//                       <span className="text-blue-700">{money(total)}</span>
//                     </div>
//                     <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800">
//                       You save{" "}
//                       {money(
//                         Number(totals.discount || 0) +
//                           Number(totals.couponDiscount || 0),
//                       )}{" "}
//                       on this order
//                     </div>
//                   </div>
//                 </div>
//               </section>

//               <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//                 <div className="flex items-start gap-3">
//                   <FaShieldAlt className="mt-1 text-xl text-emerald-600" />
//                   <div>
//                     <h3 className="font-bold">Safe & Secure Payment</h3>
//                     <p className="mt-1 text-sm leading-5 text-slate-500">
//                       UPI/card payments require gateway verification. COD
//                       remains unpaid until delivery.
//                     </p>
//                   </div>
//                 </div>
//                 <button
//                   type="button"
//                   disabled={processing}
//                   onClick={completeDemoOrder}
//                   className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-3 text-lg font-extrabold text-slate-950 shadow-sm transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {processing
//                     ? "Processing demo..."
//                     : method === "cod"
//                       ? `Place Order · ${money(total)}`
//                       : method === "giftcard"
//                         ? `Redeem Gift Card · ${money(total)}`
//                         : `Create Payment-Pending Order · ${money(total)}`}
//                 </button>
//                 <p className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
//                   <FaClock /> Online payment status is not verified on this demo
//                 </p>
//               </section>

//               <section className="rounded-xl border border-slate-200 bg-white p-4">
//                 <h3 className="font-bold">Order items</h3>
//                 <div className="mt-3 space-y-3">
//                   {items.map((item, i) => (
//                     <div
//                       key={item.id ?? item.productId ?? i}
//                       className="flex items-center gap-3"
//                     >
//                       <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
//                         {item.c_img || item.image ? (
//                           <img
//                             src={item.c_img || item.image}
//                             alt=""
//                             className="h-full w-full object-contain"
//                           />
//                         ) : (
//                           <span className="text-xs text-slate-400">Item</span>
//                         )}
//                       </div>
//                       <div className="min-w-0 flex-1">
//                         <p className="truncate text-sm font-semibold">
//                           {item.c_name || item.name || "Product"}
//                         </p>
//                         <p className="text-xs text-slate-500">
//                           Qty: {Number(item.qty || item.quantity || 1)}
//                         </p>
//                       </div>
//                       <p className="shrink-0 text-sm font-semibold">
//                         {money(
//                           Number(item.c_price ?? item.price ?? 0) *
//                             Number(item.qty || item.quantity || 1),
//                         )}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             </div>
//           </aside>
//         </div>
//       </div>
//     </main>
//   );
// }

import React, { useMemo, useState } from "react";

import axios from "axios";

import toast from "react-hot-toast";

import { useLocation, useNavigate } from "react-router-dom";

import {
  FaArrowLeft,
  FaWallet,
  FaCreditCard,
  FaGift,
  FaMoneyBillWave,
  FaLock,
  FaShieldAlt,
  FaCheckCircle,
  FaClock,
  FaQrcode,
} from "react-icons/fa";

const API_URL = "https://abhira-aura-api.onrender.com";

const UPI_ID = "r.abhisek2002-2@okaxis";

const money = (value) =>
  `₹${Math.max(0, Number(value || 0)).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const METHODS = [
  {
    value: "upi",

    label: "UPI",

    description: "Scan QR or open a UPI app",

    icon: FaWallet,
  },

  {
    value: "card",

    label: "Credit / Debit Card",

    description: "Visa, Mastercard or RuPay",

    icon: FaCreditCard,
  },

  {
    value: "giftcard",

    label: "Abhira & Aura Gift Card",

    description: "Redeem your gift-card balance",

    icon: FaGift,
  },

  {
    value: "cod",

    label: "Cash on Delivery",

    description: "Pay when your order arrives",

    icon: FaMoneyBillWave,
  },
];

export default function Payment() {
  const location = useLocation();

  const navigate = useNavigate();

  const payload = location.state || {};

  const items = Array.isArray(payload.items) ? payload.items : [];

  const totals = payload.totals || {};

  const [method, setMethod] = useState(payload.paymentMethod || "upi");

  const [processing, setProcessing] = useState(false);

  const [card, setCard] = useState({
    name: "",

    number: "",

    expiry: "",

    cvv: "",
  });

  const [giftCode, setGiftCode] = useState(payload.giftCard?.code || "");

  const [giftInfo, setGiftInfo] = useState(payload.giftCard || null);

  const [checkingGift, setCheckingGift] = useState(false);

  const [demoConfirmed, setDemoConfirmed] = useState(false);

  const total = Number(totals.total || 0);

  const upiUri = useMemo(() => {
    const query = new URLSearchParams({
      pa: UPI_ID,

      pn: "HoopAndHeart",

      am: total.toFixed(2),

      cu: "INR",

      tn: "HoopAndHeart order payment",
    });

    return `upi://pay?${query.toString()}`;
  }, [total]);

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=8&data=${encodeURIComponent(upiUri)}`;

  if (!payload.items || !payload.totals) {
    return (
      <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
          <h1 className="text-2xl font-bold">Payment session not found</h1>

          <p className="mt-2 text-slate-600">
            Please return to checkout and click Continue again.
          </p>

          <button
            onClick={() => navigate("/checkout")}
            className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white"
          >
            Back to checkout
          </button>
        </div>
      </main>
    );
  }

  const checkGiftCard = async () => {
    const code = giftCode.trim().toUpperCase();

    if (!code) return toast.error("Enter a gift card code");

    try {
      setCheckingGift(true);

      const response = await axios.get(`${API_URL}/giftCards`, {
        params: { code },
      });

      const found = (response.data || []).find(
        (g) =>
          String(g.code || "").toUpperCase() === code && g.active !== false,
      );

      if (!found) {
        setGiftInfo(null);

        toast.error("Gift card not found or inactive");

        return;
      }

      const balance = Number(found.balance ?? found.amount ?? 0);

      if (balance < total) {
        setGiftInfo(null);

        toast.error(
          `Gift card balance (${money(balance)}) is less than the order total (${money(total)}).`,
        );

        return;
      }

      setGiftInfo({ id: found.id, code, balance, appliedAmount: total });

      toast.success("Gift card verified for this demo order");
    } catch (error) {
      console.error(error);

      toast.error("Could not check gift card. Check JSON Server /giftCards.");
    } finally {
      setCheckingGift(false);
    }
  };

  const completeDemoOrder = async () => {
    if (!items.length) return toast.error("No order items were found.");

    if (method === "giftcard" && !giftInfo)
      return toast.error("Verify a valid gift card first.");

    if (method === "card") {
      const digits = card.number.replace(/\D/g, "");

      const [monthText, yearText] = card.expiry.split("/");

      const month = Number(monthText);

      const year = Number(`20${yearText}`);

      const expiryDate = new Date(year, month, 0, 23, 59, 59);

      if (
        !card.name.trim() ||
        digits.length !== 16 ||
        !/^\d{2}\/\d{2}$/.test(card.expiry) ||
        month < 1 ||
        month > 12 ||
        !Number.isFinite(expiryDate.getTime()) ||
        expiryDate < new Date() ||
        !/^\d{3,4}$/.test(card.cvv)
      ) {
        toast.error(
          "Enter a valid demo card name, 16-digit number, future MM/YY expiry and CVV.",
        );

        return;
      }
    }

    try {
      setProcessing(true);

      const isCOD = method === "cod";

      const isGift = method === "giftcard";

      const labels = {
        upi: "UPI (Demo)",

        card: "Credit / Debit Card (Demo)",

        giftcard: "Abhira & Aura Gift Card",

        cod: "Cash on Delivery",
      };

      const paymentStatus = isCOD
        ? "Pending - Cash on Delivery"
        : isGift
          ? "Paid by Gift Card"
          : method === "upi"
            ? "Pending - Awaiting UPI verification"
            : "Pending - Awaiting card gateway verification";

      let storedUser = {};

      for (const storage of [sessionStorage, localStorage]) {
        try {
          const rawUser = storage.getItem("user");

          if (rawUser) {
            storedUser = JSON.parse(rawUser) || {};

            break;
          }
        } catch (storageError) {
          console.warn(
            "Could not read current user for order ownership",

            storageError,
          );
        }
      }

      const currentUserId = String(
        payload.userId ??
          storedUser.id ??
          storedUser.userId ??
          storedUser.email ??
          storedUser.username ??
          "",
      );

      const currentEmail = payload.customerEmail || storedUser.email || "";

      const order = {
        userId: currentUserId,

        customerId: currentUserId,

        customerName:
          payload.customerName ||
          storedUser.name ||
          storedUser.fullName ||
          storedUser.username ||
          "Customer",

        customerEmail: currentEmail,

        email: currentEmail,

        items: items.map((item) => ({
          productId: item.productId ?? item.id,

          name: item.c_name || item.name || "Product",

          image: item.c_img || item.image || "",

          unitPrice: Number(item.c_price ?? item.price ?? 0),

          quantity: Math.max(1, Number(item.qty || item.quantity || 1)),
        })),

        address: payload.address || null,

        paymentMethod: labels[method],

        paymentStatus,

        orderStatus:
          method === "upi" || method === "card" ? "Payment Pending" : "Placed",

        mrpTotal: Number(totals.mrpTotal || 0),

        discount: Number(totals.discount || 0),

        platformFee: Number(totals.platformFee || 0),

        deliveryCharge: Number(totals.delivery || 0),

        couponId: String(totals.couponId || ""),
        couponCode: String(totals.couponCode || ""),
        couponDiscount: Number(totals.couponDiscount || 0),

        giftCardDiscount: isGift ? Number(giftInfo?.appliedAmount || total) : 0,

        total,

        amount: total,

        orderDate: new Date().toISOString(),

        demoPayment: method === "upi" || method === "card",

        paymentVerified: isGift,

        createdAt: new Date().toISOString(),
      };

      const response = await axios.post(`${API_URL}/orders`, order);

      if (order.couponId && response.data?.id) {
        try {
          const couponResponse = await fetch("/api/coupons", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "redeem",
              id: order.couponId,
              code: order.couponCode,
              orderId: String(response.data.id),
            }),
          });
          if (!couponResponse.ok) {
            const couponError = await couponResponse.json().catch(() => ({}));
            console.warn("Coupon redemption count not updated:", couponError.message);
          }
        } catch (couponError) {
          console.warn("Coupon redemption count not updated:", couponError);
        }
      }

      if (isGift && giftInfo?.id != null) {
        await axios.patch(`${API_URL}/giftCards/${giftInfo.id}`, {
          balance: Math.max(
            0,

            Number(giftInfo.balance || 0) -
              Number(giftInfo.appliedAmount || total),
          ),
        });
      }

      // Clear only cart rows included in this saved order. Buy Now is separate
      // and must not clear the regular cart. UPI/card remain payment-pending
      // until verified by a real payment gateway.
      if (!payload.buyNow && currentUserId) {
        const cartResponse = await axios.get(`${API_URL}/cart`);
        const orderItemIds = new Set(items.map((item) => String(item.id)));
        const userCartItems = (cartResponse.data || []).filter(
          (item) =>
            String(item.userId || "") === currentUserId &&
            orderItemIds.has(String(item.id)),
        );
        await Promise.all(
          userCartItems.map((item) =>
            axios.delete(`${API_URL}/cart/${item.id}`),
          ),
        );
        window.dispatchEvent(new Event("cartUpdated"));
      }

      setDemoConfirmed(true);

      toast.success(
        isCOD
          ? "Order placed. Payment is due on delivery."
          : isGift
            ? "Gift card redeemed and order placed."
            : "Order saved. Payment is pending gateway verification; no payment was confirmed by this demo.",
      );

      navigate("/success", {
        replace: true,

        state: {
          orderId: response.data?.id,

          paymentMethod: method,

          paymentMethodLabel: labels[method],

          paymentStatus,

          orderStatus:
            method === "upi" || method === "card"
              ? "Payment Pending"
              : "Placed",

          amount: total,

          total,

          items: items.map((item) => ({
            id: item.id,

            productId: item.productId ?? item.id,

            c_name: item.c_name || item.name || "Product",

            c_img: item.c_img || item.image || "",

            c_price: Number(item.c_price ?? item.price ?? 0),

            qty: Math.max(1, Number(item.qty || item.quantity || 1)),
          })),

          address: payload.address,

          demoPayment: method === "upi" || method === "card",

          paymentVerified: isGift,
        },
      });
    } catch (error) {
      console.error("Demo order error:", error);

      toast.error(
        "Could not save the order. Check that JSON Server is running and db.json has an orders collection.",
      );
    } finally {
      setProcessing(false);
    }
  };

  const selected = METHODS.find((entry) => entry.value === method);

  return (
    <main className="min-h-screen bg-[#f3f5f9] px-3 py-5 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px] overflow-hidden rounded-2xl bg-white shadow-xl">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-5 sm:px-8">
          <button
            onClick={() => navigate("/checkout")}
            className="inline-flex items-center gap-3 font-semibold hover:text-blue-700"
          >
            <FaArrowLeft /> Back to checkout
          </button>

          <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
            <FaLock /> Secure demo checkout
          </div>
        </header>

        <div className="grid grid-cols-1 gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)]">
          <section className="border-b border-slate-200 p-5 sm:p-8 lg:border-b-0 lg:border-r">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
                Abhira & Aura
              </p>

              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                Complete Payment
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Choose a payment method. UPI and card payments remain pending
                until verified by a payment gateway.
              </p>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {METHODS.map((entry) => {
                const Icon = entry.icon;

                const active = method === entry.value;

                return (
                  <button
                    key={entry.value}
                    type="button"
                    onClick={() => setMethod(entry.value)}
                    className={`flex min-h-24 items-start gap-3 rounded-xl border p-4 text-left transition ${
                      active
                        ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100"
                        : "border-slate-200 bg-white hover:border-blue-300"
                    }`}
                  >
                    <Icon
                      className={`mt-1 text-xl ${active ? "text-blue-700" : "text-slate-500"}`}
                    />

                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{entry.label}</span>

                      <span className="mt-1 block text-xs leading-5 text-slate-500">
                        {entry.description}
                      </span>
                    </span>

                    <span
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${active ? "border-blue-600" : "border-slate-300"}`}
                    >
                      {active && (
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {method === "upi" && (
              <div className="rounded-2xl border border-blue-100 bg-slate-50 p-5 text-center sm:p-7">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
                  <FaQrcode />
                </div>

                <h2 className="mt-3 text-xl font-bold">Scan QR and Pay</h2>

                <p className="mt-1 text-sm text-slate-500">
                  Scan using a UPI app. Payment status cannot be verified by
                  this demo page.
                </p>

                <div className="mx-auto mt-5 w-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                  <img
                    src={qrUrl}
                    alt="Demo UPI QR code"
                    className="h-56 w-56"
                  />
                </div>

                <p className="mt-4 text-xs text-slate-500">UPI ID: {UPI_ID}</p>

                <p className="mt-2 text-sm text-slate-600">Amount payable</p>

                <p className="text-3xl font-extrabold">{money(total)}</p>

                <a
                  href={upiUri}
                  className="mt-4 inline-flex rounded-xl border border-blue-600 px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Open UPI app
                </a>

                <div className="mt-4 rounded-lg bg-amber-50 p-3 text-left text-xs leading-5 text-amber-800">
                  This QR uses your configured UPI ID and the displayed amount.
                  This website cannot verify whether the transfer succeeded.
                  Your order will remain payment-pending until a payment gateway
                  confirms it.
                </div>
              </div>
            )}

            {method === "card" && (
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-700">
                    <FaCreditCard />
                  </div>

                  <div>
                    <h2 className="font-bold">Card details</h2>

                    <p className="text-sm text-slate-500">
                      Demo form only. No card data is saved or sent to a bank.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-sm font-semibold">
                    Cardholder name
                    <input
                      value={card.name}
                      onChange={(e) =>
                        setCard({ ...card, name: e.target.value })
                      }
                      autoComplete="off"
                      placeholder="Name on card"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>

                  <label className="block text-sm font-semibold">
                    Card number
                    <input
                      value={card.number}
                      onChange={(e) =>
                        setCard({
                          ...card,

                          number: e.target.value

                            .replace(/\D/g, "")

                            .slice(0, 16)

                            .replace(/(\d{4})(?=\d)/g, "$1 "),
                        })
                      }
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="1234 5678 9012 3456"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="block text-sm font-semibold">
                      Expiry MM/YY
                      <input
                        value={card.expiry}
                        onChange={(e) => {
                          let v = e.target.value.replace(/\D/g, "").slice(0, 4);

                          if (v.length > 2)
                            v = `${v.slice(0, 2)}/${v.slice(2)}`;

                          setCard({ ...card, expiry: v });
                        }}
                        placeholder="MM/YY"
                        autoComplete="off"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      />
                    </label>

                    <label className="block text-sm font-semibold">
                      CVV
                      <input
                        type="password"
                        value={card.cvv}
                        onChange={(e) =>
                          setCard({
                            ...card,

                            cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                          })
                        }
                        inputMode="numeric"
                        placeholder="•••"
                        autoComplete="off"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      />
                    </label>
                  </div>

                  <p className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                    Demo card form only. Do not enter real card details. This
                    form cannot charge a card; it creates an order pending
                    gateway verification.
                  </p>
                </div>
              </div>
            )}

            {method === "giftcard" && (
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <FaGift className="text-2xl text-blue-700" />

                  <div>
                    <h2 className="font-bold">Abhira & Aura Gift Card</h2>

                    <p className="text-sm text-slate-500">
                      Validate a code in your local demo database.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <input
                    value={giftCode}
                    onChange={(e) => {
                      setGiftCode(e.target.value.toUpperCase());

                      setGiftInfo(null);
                    }}
                    placeholder="Enter gift card code"
                    className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-600"
                  />

                  <button
                    type="button"
                    onClick={checkGiftCard}
                    disabled={checkingGift}
                    className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white disabled:opacity-60"
                  >
                    {checkingGift ? "Checking..." : "Verify card"}
                  </button>
                </div>

                {giftInfo && (
                  <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
                    <FaCheckCircle className="mr-2 inline" />
                    Verified · Balance {money(giftInfo.balance)} · Applied{" "}
                    {money(giftInfo.appliedAmount)}
                  </p>
                )}
              </div>
            )}

            {method === "cod" && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-start gap-3">
                  <FaMoneyBillWave className="mt-1 text-2xl text-emerald-700" />

                  <div>
                    <h2 className="font-bold text-emerald-900">
                      Cash on Delivery
                    </h2>

                    <p className="mt-1 text-sm leading-6 text-emerald-800">
                      Place the order now and pay the delivery partner when it
                      arrives.
                    </p>

                    <p className="mt-3 font-bold text-emerald-900">
                      Pay on delivery: {money(total)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>

          <aside className="bg-slate-50 p-5 sm:p-8">
            <div className="sticky top-5 space-y-5">
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 bg-blue-50 px-5 py-4">
                  <h2 className="text-lg font-bold">Price Details</h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {items.length} {items.length === 1 ? "product" : "products"}{" "}
                    in your order
                  </p>
                </div>

                <div className="space-y-4 p-5">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-600">
                      MRP (incl. of all taxes)
                    </span>

                    <span>{money(totals.mrpTotal)}</span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-600">Discount on MRP</span>

                    <span className="font-semibold text-emerald-700">
                      − {money(totals.discount)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-600">Platform Fee</span>

                    <span>{money(totals.platformFee)}</span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-600">Delivery Charges</span>

                    <span
                      className={
                        Number(totals.delivery) === 0
                          ? "font-semibold text-emerald-700"
                          : ""
                      }
                    >
                      {Number(totals.delivery) === 0
                        ? "FREE"
                        : money(totals.delivery)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-slate-600">Coupon / Gift Card</span>

                    <span className="font-semibold text-emerald-700">
                      − {money(totals.couponDiscount)}
                    </span>
                  </div>

                  <div className="border-t border-dashed border-slate-300 pt-4">
                    <div className="flex justify-between gap-4 text-lg font-extrabold">
                      <span>Total Amount</span>

                      <span className="text-blue-700">{money(total)}</span>
                    </div>

                    <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800">
                      You save{" "}
                      {money(
                        Number(totals.discount || 0) +
                          Number(totals.couponDiscount || 0),
                      )}{" "}
                      on this order
                    </div>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <FaShieldAlt className="mt-1 text-xl text-emerald-600" />

                  <div>
                    <h3 className="font-bold">Safe & Secure Payment</h3>

                    <p className="mt-1 text-sm leading-5 text-slate-500">
                      UPI/card payments require gateway verification. COD
                      remains unpaid until delivery.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={processing}
                  onClick={completeDemoOrder}
                  className="mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-3 text-lg font-extrabold text-slate-950 shadow-sm transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {processing
                    ? "Processing demo..."
                    : method === "cod"
                      ? `Place Order · ${money(total)}`
                      : method === "giftcard"
                        ? `Redeem Gift Card · ${money(total)}`
                        : `Create Payment-Pending Order · ${money(total)}`}
                </button>

                <p className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <FaClock /> Online payment status is not verified on this demo
                </p>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="font-bold">Order items</h3>

                <div className="mt-3 space-y-3">
                  {items.map((item, i) => (
                    <div
                      key={item.id ?? item.productId ?? i}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
                        {item.c_img || item.image ? (
                          <img
                            src={item.c_img || item.image}
                            alt=""
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <span className="text-xs text-slate-400">Item</span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {item.c_name || item.name || "Product"}
                        </p>

                        <p className="text-xs text-slate-500">
                          Qty: {Number(item.qty || item.quantity || 1)}
                        </p>
                      </div>

                      <p className="shrink-0 text-sm font-semibold">
                        {money(
                          Number(item.c_price ?? item.price ?? 0) *
                            Number(item.qty || item.quantity || 1),
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
