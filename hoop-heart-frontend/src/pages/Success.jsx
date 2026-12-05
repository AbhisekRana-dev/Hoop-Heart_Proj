import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaCheckCircle,
  FaArrowLeft,
  FaHome,
  FaShoppingBag,
  FaWallet,
  FaCreditCard,
  FaGift,
  FaMoneyBillWave,
  FaReceipt,
  FaShieldAlt,
} from "react-icons/fa";

const formatINR = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

const METHOD_DETAILS = {
  upi: {
    label: "UPI",
    icon: FaWallet,
    note: "Complete the UPI payment in your UPI app if a payment request is shown.",
  },
  card: {
    label: "Credit / Debit Card",
    icon: FaCreditCard,
    note: "Card payment status must be confirmed by your payment provider.",
  },
  giftcard: {
    label: "Abhira & Aura Gift Card",
    icon: FaGift,
    note: "Your gift-card redemption is shown here for your order record.",
  },
  cod: {
    label: "Cash on Delivery",
    icon: FaMoneyBillWave,
    note: "Pay when your order is delivered.",
  },
};

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};

  const methodKey = String(state.paymentMethod || "cod").toLowerCase();
  const method = METHOD_DETAILS[methodKey] || {
    label: state.paymentMethodLabel || state.paymentMethod || "Not specified",
    icon: FaReceipt,
    note: "Keep this page as your order confirmation.",
  };
  const PaymentIcon = method.icon;
  const amount = Number(state.amount || state.total || 0);
  const orderId = state.orderId || `HH${Date.now().toString().slice(-8)}`;
  const isCOD = methodKey === "cod";
  const paymentStatus =
    state.paymentStatus ||
    (isCOD ? "Pay on delivery" : "Awaiting payment confirmation");

  return (
    <main className="min-h-screen bg-[#0f1728] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
        >
          <FaArrowLeft />
          Back
        </button>

        <section className="overflow-hidden rounded-2xl border border-[#31517f] bg-[#172033] shadow-2xl">
          <div className="border-b border-[#31517f] px-6 py-9 text-center sm:px-10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15">
              <FaCheckCircle className="text-5xl text-emerald-400" />
            </div>
            <img
              src="/abhira-aura-logo.svg"
              alt="Abhira&Aura — The Art of Everyday Elegance"
              width="1200"
              height="330"
              className="mx-auto mb-4 h-auto w-[min(100%,330px)] object-contain"
            />
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              {isCOD ? "Your order has been placed!" : "Order confirmation"}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              {isCOD
                ? "Thank you for shopping with us. You can pay when your order arrives."
                : "Your order details are ready. Online payment is only confirmed after your payment provider verifies it."}
            </p>
          </div>

          <div className="space-y-5 p-5 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#33476b] bg-[#111827] p-4">
                <p className="text-sm text-slate-400">Order reference</p>
                <p className="mt-2 break-all text-lg font-bold">{orderId}</p>
              </div>
              <div className="rounded-xl border border-[#33476b] bg-[#111827] p-4">
                <p className="text-sm text-slate-400">Order amount</p>
                <p className="mt-2 text-2xl font-bold text-white">
                  {formatINR(amount)}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#33476b] bg-[#111827] p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/15 text-xl text-blue-400">
                  <PaymentIcon />
                </span>
                <div>
                  <h2 className="font-bold">Payment method</h2>
                  <p className="mt-1 text-sm text-slate-300">{method.label}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#33476b] pt-4">
                <span className="text-sm text-slate-400">Payment status</span>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    isCOD
                      ? "bg-amber-400/10 text-amber-300"
                      : "bg-blue-400/10 text-blue-300"
                  }`}
                >
                  {paymentStatus}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                {method.note}
              </p>
            </div>

            {state.items?.length > 0 && (
              <div className="rounded-xl border border-[#33476b] bg-[#111827] p-5">
                <h2 className="mb-3 font-bold">Items ordered</h2>
                <div className="space-y-3">
                  {state.items.map((item, index) => (
                    <div
                      key={item.id || item.productId || index}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium">
                          {item.c_name || item.name || "Product"}
                        </p>
                        <p className="mt-1 text-slate-400">
                          Qty: {Number(item.qty || 1)}
                        </p>
                      </div>
                      <p className="shrink-0 font-semibold">
                        {formatINR(
                          Number(item.c_price || item.price || 0) *
                            Number(item.qty || 1),
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3 rounded-xl bg-emerald-500/10 p-4">
              <FaShieldAlt className="mt-1 shrink-0 text-emerald-400" />
              <p className="text-sm leading-6 text-slate-300">
                Keep your order reference for future support. Never share your
                card PIN, CVV, or UPI PIN with anyone.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => navigate("/orders")}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-yellow-300"
              >
                <FaShoppingBag />
                View my orders
              </button>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#40577b] px-5 py-3 font-semibold transition hover:bg-white/5"
              >
                <FaHome />
                Continue shopping
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
