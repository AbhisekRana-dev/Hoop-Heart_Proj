import React, { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { Auth } from "../context/AuthContext";
import { FaArrowLeft, FaMapMarkerAlt, FaShoppingBag, FaTag, FaShieldAlt, FaCheckCircle, FaTimes } from "react-icons/fa";

const API = "https://abhira-aura-api.onrender.com";
const money = (value) => "₹" + Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function Checkout() {
  const { user } = useContext(Auth);
  const navigate = useNavigate();
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user || !Object.keys(user).length) {
        toast.error("Please login first");
        navigate("/login", { state: { returnTo: "/checkout" } });
        return;
      }
      try {
        setLoading(true);
        const userId = String(user.id || user.email || user.username || "");
        const results = await Promise.all([
          axios.get(API + "/address"),
          location.state?.buyNowItem ? Promise.resolve({ data: [] }) : axios.get(API + "/cart"),
        ]);
        const addresses = (results[0].data || []).filter((item) => !item.userId || String(item.userId) === userId);
        const selectedId = localStorage.getItem("selectedAddressId");
        const selected = addresses.find((item) => String(item.id) === String(selectedId)) ||
          addresses.find((item) => item.selected === true) || addresses[0] || null;
        const cartItems = location.state?.buyNowItem
          ? [{ ...location.state.buyNowItem, qty: 1 }]
          : (results[1].data || []).filter((item) => String(item.userId || "") === userId);
        if (active) {
          setAddress(selected);
          setItems(cartItems);
        }
      } catch (error) {
        console.error("Checkout load error:", error);
        toast.error("Unable to load checkout. Please refresh and try again.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [user, navigate, location.state]);

  const totals = useMemo(() => {
    let subtotal = 0;
    let mrpTotal = 0;
    items.forEach((item) => {
      const qty = Math.max(1, Number(item.qty ?? item.quantity ?? 1));
      const price = Math.max(0, Number(item.c_price ?? item.price ?? 0));
      const mrp = Math.max(price, Number(item.c_mrp ?? item.mrp ?? price));
      subtotal += price * qty;
      mrpTotal += mrp * qty;
    });
    const discount = Math.max(0, mrpTotal - subtotal);
    const platformFee = 10;
    const delivery = 0;
    const couponDiscount = Math.min(subtotal, Math.max(0, Number(appliedCoupon?.discount || 0)));
    return {
      mrpTotal, subtotal, discount, platformFee, delivery, couponDiscount,
      couponCode: appliedCoupon?.code || "",
      couponId: appliedCoupon?.id || "",
      total: Math.max(0, subtotal + platformFee + delivery - couponDiscount),
    };
  }, [items, appliedCoupon]);

  async function applyCoupon(event) {
    if (event) event.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) return toast.error("Enter a coupon code first.");
    if (!items.length || totals.subtotal <= 0) return toast.error("Add an item before applying a coupon.");
    try {
      setCheckingCoupon(true);
      const response = await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "validate", code, orderAmount: totals.subtotal }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "This coupon could not be applied.");
      setAppliedCoupon({
        id: result.coupon.id,
        code: result.coupon.code,
        title: result.coupon.title,
        discount: Number(result.discount || 0),
      });
      setCouponCode(result.coupon.code);
      toast.success("Coupon applied. You saved " + money(result.discount) + ".");
    } catch (error) {
      setAppliedCoupon(null);
      toast.error(error.message || "Could not verify this coupon.");
    } finally {
      setCheckingCoupon(false);
    }
  }

  function removeCoupon() {
    setAppliedCoupon(null);
    setCouponCode("");
    toast.success("Coupon removed.");
  }

  function continuePayment() {
    if (!address) {
      toast.error("Please add a delivery address");
      navigate("/saved-address", { state: { returnTo: "/checkout" } });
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
        customerName: user?.name || user?.fullName || user?.username || "Customer",
        buyNow: Boolean(location.state?.buyNowItem),
      },
    });
  }

  if (loading) {
    return <main className="min-h-screen bg-[#0f1728] px-4 text-white grid place-items-center"><p className="text-slate-300">Preparing your checkout...</p></main>;
  }

  return (
    <main className="min-h-screen bg-[#0b1220] px-3 py-6 text-white sm:px-5 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <button type="button" onClick={() => navigate(-1)} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200"><FaArrowLeft /> Back to shopping</button>

        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Abhira & Aura checkout</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Review your order</h1>
          <p className="mt-2 text-sm text-slate-400">Confirm your delivery details and apply an offer before payment.</p>
        </div>

        {!items.length ? (
          <section className="rounded-3xl border border-slate-800 bg-[#131e31] p-8 text-center sm:p-12">
            <FaShoppingBag className="mx-auto text-5xl text-blue-400" />
            <h2 className="mt-5 text-2xl font-bold">Your cart is empty</h2>
            <p className="mt-2 text-slate-400">Explore the collection and add something you love.</p>
            <button onClick={() => navigate("/designs")} className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-bold hover:bg-blue-500">Continue shopping</button>
          </section>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,.85fr)] lg:gap-7">
            <div className="space-y-5">
              <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#131e31]">
                <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-4 sm:px-5">
                  <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300"><FaMapMarkerAlt /></span><div><h2 className="font-bold">Delivery address</h2><p className="text-xs text-slate-400">Where should we deliver?</p></div></div>
                  <button onClick={() => navigate("/saved-address", { state: { returnTo: "/checkout" } })} className="rounded-lg border border-blue-400/30 px-3 py-2 text-sm font-semibold text-blue-300 hover:bg-blue-500/10">{address ? "Change" : "Add address"}</button>
                </div>
                <div className="px-4 py-4 sm:px-5">
                  {address ? (
                    <div className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 ring-4 ring-emerald-400/10"></span>
                      <div className="min-w-0">
                        <p className="font-bold text-white">{address.name || address.fullName || user?.username || "Customer"}</p>
                        <p className="mt-1 break-words text-sm leading-6 text-slate-300">{address.fullAddress || address.address || address.street || [address.houseNo, address.area].filter(Boolean).join(", ")}</p>
                        <p className="text-sm text-slate-400">{[address.city, address.state, address.pincode || address.pin].filter(Boolean).join(", ")}</p>
                        {address.phone && <p className="mt-1 text-sm text-slate-400">Phone: {address.phone}</p>}
                      </div>
                    </div>
                  ) : <p className="text-sm text-amber-300">Please add a delivery address to continue.</p>}
                </div>
              </section>

              <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#131e31]">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-4 sm:px-5">
                  <div><h2 className="font-bold">Order items</h2><p className="mt-1 text-xs text-slate-400">{items.length} product{items.length === 1 ? "" : "s"} in this order</p></div>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-slate-300">{items.reduce((sum, item) => sum + Math.max(1, Number(item.qty ?? item.quantity ?? 1)), 0)} items</span>
                </div>
                <div className="divide-y divide-slate-800 px-4 sm:px-5">
                  {items.map((item, index) => {
                    const qty = Math.max(1, Number(item.qty ?? item.quantity ?? 1));
                    const price = Number(item.c_price ?? item.price ?? 0);
                    const name = item.c_name || item.name || "Abhira & Aura product";
                    const image = item.c_img || item.image || item.imageUrl || "";
                    return (
                      <div key={item.id ?? item.productId ?? index} className="flex min-w-0 gap-3 py-4 sm:gap-4">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-700 bg-white sm:h-24 sm:w-24"><img src={image} alt={name} className="h-full w-full object-contain p-1" /></div>
                        <div className="flex min-w-0 flex-1 flex-col justify-center">
                          <h3 className="break-words text-sm font-bold leading-5 text-white sm:text-base">{name}</h3>
                          <p className="mt-1 text-xs text-slate-400">{item.c_shop || item.shop || "Abhira & Aura"}</p>
                          <p className="mt-2 text-xs text-slate-400">Qty: {qty} × {money(price)}</p>
                        </div>
                        <p className="shrink-0 self-center text-sm font-extrabold text-white sm:text-base">{money(price * qty)}</p>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-4 sm:p-5">
                <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300"><FaShieldAlt /></span><div><h3 className="font-bold text-emerald-100">Safe and secure shopping</h3><p className="mt-1 text-sm leading-6 text-slate-400">Your order details are saved securely. Online payment confirmation is shown only after verification by the payment provider.</p></div></div>
              </section>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24">
              <section className="rounded-2xl border border-slate-800 bg-[#131e31] p-4 sm:p-5">
                <div className="mb-4 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300"><FaTag /></span><div><h2 className="font-bold">Apply coupon</h2><p className="text-xs text-slate-400">Unlock an offer on this order</p></div></div>
                {appliedCoupon ? (
                  <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0"><p className="text-xs font-semibold text-emerald-300">COUPON APPLIED</p><p className="mt-1 break-all font-extrabold tracking-wider text-white">{appliedCoupon.code}</p><p className="mt-1 text-xs text-slate-400">{appliedCoupon.title}</p></div>
                      <button onClick={removeCoupon} aria-label="Remove coupon" className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"><FaTimes /></button>
                    </div>
                    <p className="mt-3 flex items-center gap-2 text-sm font-bold text-emerald-300"><FaCheckCircle /> You saved {money(appliedCoupon.discount)}</p>
                  </div>
                ) : (
                  <form onSubmit={applyCoupon} className="flex flex-col gap-2 sm:flex-row">
                    <input value={couponCode} onChange={(event) => setCouponCode(event.target.value.toUpperCase())} maxLength={32} placeholder="Enter coupon code" className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#0b1220] px-4 py-3 text-sm font-semibold uppercase text-white outline-none placeholder:normal-case placeholder:font-normal placeholder:text-slate-500 focus:border-blue-400" />
                    <button disabled={checkingCoupon} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500 disabled:opacity-60">{checkingCoupon ? "Checking..." : "Apply"}</button>
                  </form>
                )}
                <p className="mt-3 text-xs leading-5 text-slate-500">Coupons are subject to minimum order, validity dates and usage limits.</p>
              </section>

              <section className="rounded-2xl border border-slate-800 bg-[#131e31] p-4 sm:p-5">
                <h2 className="mb-4 text-lg font-extrabold">Price details</h2>
                <Price label="MRP" value={money(totals.mrpTotal)} />
                <Price label="Product discount" value={"− " + money(totals.discount)} positive />
                <Price label="Platform fee" value={money(totals.platformFee)} />
                <Price label="Delivery charges" value="FREE" positive />
                {totals.couponDiscount > 0 && <Price label={"Coupon (" + totals.couponCode + ")"} value={"− " + money(totals.couponDiscount)} positive />}
                <div className="my-3 border-t border-dashed border-slate-700"></div>
                <div className="flex items-center justify-between gap-3"><span className="text-base font-bold">Total amount</span><span className="text-xl font-extrabold text-white">{money(totals.total)}</span></div>
                {(totals.discount + totals.couponDiscount) > 0 && <p className="mt-4 rounded-xl bg-emerald-500/10 p-3 text-center text-sm font-semibold text-emerald-300">You save {money(totals.discount + totals.couponDiscount)} on this order!</p>}
                <button onClick={continuePayment} className="mt-5 w-full rounded-xl bg-amber-400 px-4 py-4 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-950/20 transition hover:bg-amber-300">Continue to payment <span aria-hidden="true">→</span></button>
                <p className="mt-3 text-center text-xs text-slate-500">Taxes and final charges are shown before you place the order.</p>
              </section>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

function Price({ label, value, positive }) {
  return <div className="flex items-start justify-between gap-4 py-2.5 text-sm"><span className="text-slate-400">{label}</span><span className={positive ? "text-emerald-300" : "font-semibold text-slate-200"}>{value}</span></div>;
}
