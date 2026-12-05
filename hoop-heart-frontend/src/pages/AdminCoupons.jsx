import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FaTicketAlt, FaPlus, FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";
import { Auth } from "../context/AuthContext";

const ENDPOINT = "/api/coupons";
const money = (v) => "₹" + Number(v || 0).toLocaleString("en-IN");
const emptyForm = {
  code: "", title: "", description: "", discountType: "percent", discountValue: "10",
  maxDiscount: "250", minOrder: "999", usageLimit: "", startsAt: "", expiresAt: "", active: true,
};
const toLocal = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export default function AdminCoupons() {
  const { user } = useContext(Auth);
  const navigate = useNavigate();
  const [token, setToken] = useState(() => sessionStorage.getItem("hh_coupon_admin_token") || "");
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [form, setForm] = useState(emptyForm);
  const isAdmin = String(user?.role || "").toLowerCase() === "admin";

  async function callApi(method, payload, authToken) {
    const response = await fetch(ENDPOINT, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...((authToken || token) ? { Authorization: "Bearer " + (authToken || token) } : {}),
      },
      ...(payload ? { body: JSON.stringify(payload) } : {}),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "Coupon request failed.");
    return data;
  }

  async function refresh(authToken) {
    const data = await callApi("GET", null, authToken);
    setCoupons(Array.isArray(data.coupons) ? data.coupons : []);
  }

  useEffect(() => {
    let active = true;
    async function start() {
      if (!isAdmin) { setLoading(false); return; }
      try {
        let current = token;
        if (!current) {
          if (!user?.email || !user?.password) throw new Error("Please log out and sign in again with your admin account.");
          const session = await callApi("POST", { action: "adminSession", email: user.email, password: user.password }, "");
          current = session.token;
          if (!current) throw new Error("Admin verification failed.");
          sessionStorage.setItem("hh_coupon_admin_token", current);
          if (active) setToken(current);
        }
        await refresh(current);
      } catch (error) {
        sessionStorage.removeItem("hh_coupon_admin_token");
        if (active) { setToken(""); toast.error(error.message); }
      } finally {
        if (active) setLoading(false);
      }
    }
    start();
    return () => { active = false; };
  }, [isAdmin, user, token]);

  const update = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
  };

  const create = () => { setEditingId(""); setForm(emptyForm); setShowForm(true); };
  const edit = (coupon) => {
    setEditingId(coupon.id);
    setForm({
      code: coupon.code, title: coupon.title, description: coupon.description || "",
      discountType: coupon.discountType, discountValue: String(coupon.discountValue),
      maxDiscount: coupon.maxDiscount == null ? "" : String(coupon.maxDiscount),
      minOrder: String(coupon.minOrder || 0), usageLimit: coupon.usageLimit == null ? "" : String(coupon.usageLimit),
      startsAt: toLocal(coupon.startsAt), expiresAt: toLocal(coupon.expiresAt), active: coupon.active,
    });
    setShowForm(true);
  };

  const save = async (event) => {
    event.preventDefault();
    try {
      setSaving(true);
      await callApi(editingId ? "PUT" : "POST", {
        ...form,
        startsAt: form.startsAt ? new Date(form.startsAt).toISOString() : "",
        expiresAt: form.expiresAt ? new Date(form.expiresAt).toISOString() : "",
        action: editingId ? "update" : "create",
        ...(editingId ? { id: editingId } : {}),
      });
      toast.success(editingId ? "Coupon updated." : "Coupon published.");
      setShowForm(false); setEditingId(""); setForm(emptyForm);
      await refresh();
    } catch (error) { toast.error(error.message); }
    finally { setSaving(false); }
  };

  const toggle = async (coupon) => {
    try {
      await callApi("PUT", {
        action: "update", id: coupon.id, code: coupon.code, title: coupon.title,
        description: coupon.description, discountType: coupon.discountType,
        discountValue: coupon.discountValue, maxDiscount: coupon.maxDiscount ?? "",
        minOrder: coupon.minOrder, usageLimit: coupon.usageLimit ?? "",
        startsAt: coupon.startsAt || "", expiresAt: coupon.expiresAt || "", active: !coupon.active,
      });
      toast.success(coupon.active ? "Coupon paused." : "Coupon activated.");
      await refresh();
    } catch (error) { toast.error(error.message); }
  };

  const remove = async (coupon) => {
    if (!window.confirm("Delete " + coupon.code + "? Used coupons cannot be deleted.")) return;
    try {
      await callApi("DELETE", { action: "delete", id: coupon.id });
      toast.success("Coupon deleted.");
      await refresh();
    } catch (error) { toast.error(error.message); }
  };

  if (!user) return <Notice title="Admin sign-in required" message="Sign in with an administrator account to manage coupons." action={() => navigate("/login", { state: { returnTo: "/admin/coupons" } })} />;
  if (!isAdmin) return <Notice title="Admin access only" message="Your account does not have permission to manage coupons." action={() => navigate("/")} />;

  const activeCount = coupons.filter((item) => item.active).length;
  const redemptionCount = coupons.reduce((sum, item) => sum + Number(item.usageCount || 0), 0);

  return (
    <main className="min-h-screen bg-slate-950 px-3 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-bold tracking-wide text-blue-300"><FaTicketAlt /> PROMOTIONS CONTROL</span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Coupon Management</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">Create offers, set eligibility rules and control coupon availability at checkout.</p>
          </div>
          <button onClick={create} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold hover:bg-blue-500"><FaPlus /> Create coupon</button>
        </header>

        <section className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Metric label="Total coupons" value={coupons.length} />
          <Metric label="Enabled coupons" value={activeCount} />
          <Metric label="Redemptions" value={redemptionCount} />
        </section>

        {showForm && (
          <section className="mb-8 overflow-hidden rounded-3xl border border-blue-400/25 bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4 sm:px-7">
              <div><h2 className="text-xl font-bold">{editingId ? "Edit coupon" : "Create new coupon"}</h2><p className="mt-1 text-xs text-slate-400">Set the offer, eligibility and validity period.</p></div>
              <button type="button" onClick={() => setShowForm(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800"><FaTimes /></button>
            </div>
            <form onSubmit={save} className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">
              <Field label="Coupon code"><input className="coupon-field" name="code" required maxLength={32} value={form.code} onChange={update} placeholder="HOOP10" /></Field>
              <Field label="Offer title"><input className="coupon-field" name="title" required value={form.title} onChange={update} placeholder="Welcome offer" /></Field>
              <Field label="Discount type"><select className="coupon-field" name="discountType" value={form.discountType} onChange={update}><option value="percent">Percentage (%)</option><option value="fixed">Fixed amount (₹)</option></select></Field>
              <Field label={form.discountType === "percent" ? "Discount percentage" : "Discount amount (₹)"}><input className="coupon-field" name="discountValue" type="number" min="0.01" step="0.01" required value={form.discountValue} onChange={update} /></Field>
              <Field label="Maximum discount (₹) · optional"><input className="coupon-field" name="maxDiscount" type="number" min="0" step="0.01" value={form.maxDiscount} onChange={update} placeholder="No cap" /></Field>
              <Field label="Minimum order (₹)"><input className="coupon-field" name="minOrder" type="number" min="0" step="1" value={form.minOrder} onChange={update} /></Field>
              <Field label="Total usage limit · optional"><input className="coupon-field" name="usageLimit" type="number" min="1" step="1" value={form.usageLimit} onChange={update} placeholder="Unlimited" /></Field>
              <Field label="Starts at · optional"><input className="coupon-field" name="startsAt" type="datetime-local" value={form.startsAt} onChange={update} /></Field>
              <Field label="Expires at · optional"><input className="coupon-field" name="expiresAt" type="datetime-local" value={form.expiresAt} onChange={update} /></Field>
              <label className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-sm font-semibold"><input type="checkbox" name="active" checked={form.active} onChange={update} className="h-4 w-4 accent-blue-500" /> Coupon is active</label>
              <div className="sm:col-span-2 lg:col-span-3"><label className="mb-2 block text-sm font-semibold text-slate-300">Description · optional</label><textarea className="coupon-field resize-y" rows={2} name="description" value={form.description} onChange={update} placeholder="Short message shown to shoppers" /></div>
              <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row lg:col-span-3">
                <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-300 hover:bg-slate-800">Cancel</button>
                <button disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold hover:bg-blue-500 disabled:opacity-60"><FaSave /> {saving ? "Saving..." : editingId ? "Save changes" : "Publish coupon"}</button>
              </div>
            </form>
          </section>
        )}

        <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">
          <div className="flex flex-col gap-2 border-b border-slate-800 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div><h2 className="text-xl font-bold">Your coupons</h2><p className="mt-1 text-xs text-slate-400">Only active, in-date coupons can be applied at checkout.</p></div>
            <span className="text-sm text-slate-400">{coupons.length} offer{coupons.length === 1 ? "" : "s"}</span>
          </div>
          {loading ? <div className="p-10 text-center text-slate-400">Loading coupon settings...</div> :
            coupons.length === 0 ? <div className="p-10 text-center"><FaTicketAlt className="mx-auto text-4xl text-slate-600" /><h3 className="mt-4 text-lg font-bold">No coupons created yet</h3><p className="mt-1 text-sm text-slate-400">Create your first offer to make it available at checkout.</p><button onClick={create} className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold">Create first coupon</button></div> :
            <div className="grid gap-3 p-4 sm:p-5 lg:grid-cols-2">
              {coupons.map((coupon) => (
                <article key={coupon.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0"><div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-dashed border-blue-400/40 bg-blue-500/10 px-3 py-2"><FaTicketAlt className="shrink-0 text-blue-300" /><span className="break-all font-extrabold tracking-wider text-blue-200">{coupon.code}</span></div><h3 className="mt-3 text-lg font-bold">{coupon.title}</h3>{coupon.description && <p className="mt-1 text-sm text-slate-400">{coupon.description}</p>}</div>
                    <span className={"rounded-full px-3 py-1 text-xs font-bold " + (coupon.active ? "bg-emerald-500/10 text-emerald-300" : "bg-slate-800 text-slate-400")}>{coupon.active ? "Active" : "Paused"}</span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-900 p-3 text-sm">
                    <Info label="Offer" value={coupon.discountType === "percent" ? coupon.discountValue + "% off" : money(coupon.discountValue) + " off"} />
                    <Info label="Minimum order" value={money(coupon.minOrder)} />
                    <Info label="Uses" value={coupon.usageCount + " / " + (coupon.usageLimit == null ? "∞" : coupon.usageLimit)} />
                    <Info label="Expiry" value={coupon.expiresAt ? new Date(coupon.expiresAt).toLocaleDateString("en-IN") : "No expiry"} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button onClick={() => edit(coupon)} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold hover:bg-slate-800"><FaEdit /> Edit</button>
                    <button onClick={() => toggle(coupon)} className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold hover:bg-slate-800">{coupon.active ? "Pause coupon" : "Activate"}</button>
                    <button onClick={() => remove(coupon)} className="inline-flex items-center gap-2 rounded-lg border border-rose-900/60 px-3 py-2 text-sm font-semibold text-rose-300 hover:bg-rose-950/40"><FaTrash /> Delete</button>
                  </div>
                </article>
              ))}
            </div>
          }
        </section>
      </div>
      <style>{".coupon-field{width:100%;min-width:0;border:1px solid #334155;border-radius:12px;background:#0b1220;color:#f8fafc;padding:12px 13px;font-size:14px;outline:none}.coupon-field:focus{border-color:#3b82f6;box-shadow:0 0 0 3px rgba(59,130,246,.14)}.coupon-field::placeholder{color:#64748b}"}</style>
    </main>
  );
}

function Metric({ label, value }) {
  return <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5"><p className="text-sm text-slate-400">{label}</p><p className="mt-1 text-3xl font-extrabold">{value}</p></div>;
}
function Field({ label, children }) {
  return <label className="block min-w-0"><span className="mb-2 block text-sm font-semibold text-slate-300">{label}</span>{children}</label>;
}
function Info({ label, value }) {
  return <div><p className="text-xs text-slate-500">{label}</p><p className="mt-1 font-bold">{value}</p></div>;
}
function Notice({ title, message, action }) {
  return <main className="min-h-screen bg-slate-950 px-4 py-16 text-white"><div className="mx-auto max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-8 text-center"><FaTicketAlt className="mx-auto text-4xl text-blue-400" /><h1 className="mt-4 text-2xl font-bold">{title}</h1><p className="mt-2 text-slate-400">{message}</p><button onClick={action} className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold">Continue</button></div></main>;
}
