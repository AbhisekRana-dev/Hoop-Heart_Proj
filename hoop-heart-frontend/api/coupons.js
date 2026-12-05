"use strict";

import crypto from "node:crypto";

const RENDER_API = "https://abhira-aura-api.onrender.com";
const money = (value) => Math.max(0, Number(value || 0));

function send(res, status, data) {
  return res.status(status).json(data);
}

function bodyOf(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  return {};
}

async function apiRequest(path, options = {}) {
  const response = await fetch(RENDER_API + path, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {}),
    },
  });
  const raw = await response.text();
  let data = null;
  try { data = raw ? JSON.parse(raw) : null; } catch { data = raw; }
  if (!response.ok) {
    const message = data && typeof data === "object" && data.message
      ? data.message
      : "The Abhira & Aura store service could not complete the request.";
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return data;
}

function b64(value) {
  return Buffer.from(value).toString("base64url");
}

function createAdminToken(email, password) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = b64(JSON.stringify({
    sub: String(email).toLowerCase(),
    role: "admin",
    iat: now,
    exp: now + 60 * 60 * 8,
  }));
  const unsigned = header + "." + payload;
  const signature = crypto.createHmac("sha256", String(password))
    .update(unsigned)
    .digest("base64url");
  return unsigned + "." + signature;
}

async function verifyAdminCredentials(email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail || !password) return null;
  const users = await apiRequest("/users?email=" + encodeURIComponent(cleanEmail));
  if (!Array.isArray(users)) return null;
  const user = users.find((entry) =>
    String(entry.email || "").toLowerCase() === cleanEmail
  );
  if (
    !user ||
    String(user.role || "").toLowerCase() !== "admin" ||
    String(user.password || "") !== String(password)
  ) return null;
  return user;
}

async function verifyAdminSession(req) {
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  let payload;
  try {
    payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  } catch {
    return false;
  }
  if (
    payload.role !== "admin" ||
    !payload.sub ||
    Number(payload.exp || 0) <= Math.floor(Date.now() / 1000)
  ) return false;

  const user = await verifyAdminCredentials(payload.sub, "__verify_only__").catch(() => null);
  // Fetch the account directly so the signing key remains the current admin password.
  const users = await apiRequest("/users?email=" + encodeURIComponent(payload.sub));
  const account = Array.isArray(users)
    ? users.find((entry) => String(entry.email || "").toLowerCase() === String(payload.sub).toLowerCase())
    : null;
  if (!account || String(account.role || "").toLowerCase() !== "admin" || !account.password) return false;

  const unsigned = parts[0] + "." + parts[1];
  const expected = crypto.createHmac("sha256", String(account.password))
    .update(unsigned)
    .digest();
  const supplied = Buffer.from(parts[2], "base64url");
  return supplied.length === expected.length && crypto.timingSafeEqual(supplied, expected);
}

function parseCoupon(input) {
  const code = String(input.code || "").trim().toUpperCase();
  const title = String(input.title || "").trim();
  const description = String(input.description || "").trim();
  const discountType = input.discountType === "fixed" ? "fixed" : "percent";
  const discountValue = Number(input.discountValue);
  const minOrder = Number(input.minOrder || 0);
  const maxDiscount = input.maxDiscount === "" || input.maxDiscount == null
    ? null
    : Number(input.maxDiscount);
  const usageLimit = input.usageLimit === "" || input.usageLimit == null
    ? null
    : Number(input.usageLimit);
  const startsAt = input.startsAt ? new Date(input.startsAt) : null;
  const expiresAt = input.expiresAt ? new Date(input.expiresAt) : null;

  if (!/^[A-Z0-9_-]{3,32}$/.test(code)) throw new Error("Use 3–32 letters, numbers, hyphens or underscores for the coupon code.");
  if (!title) throw new Error("Enter a coupon title.");
  if (!Number.isFinite(discountValue) || discountValue <= 0) throw new Error("Discount must be greater than zero.");
  if (discountType === "percent" && discountValue > 100) throw new Error("Percentage discount cannot exceed 100%.");
  if (!Number.isFinite(minOrder) || minOrder < 0) throw new Error("Minimum order must be zero or more.");
  if (maxDiscount !== null && (!Number.isFinite(maxDiscount) || maxDiscount < 0)) throw new Error("Maximum discount must be zero or more.");
  if (usageLimit !== null && (!Number.isInteger(usageLimit) || usageLimit < 1)) throw new Error("Usage limit must be a positive whole number.");
  if (startsAt && Number.isNaN(startsAt.getTime())) throw new Error("Start date is invalid.");
  if (expiresAt && Number.isNaN(expiresAt.getTime())) throw new Error("Expiry date is invalid.");
  if (startsAt && expiresAt && expiresAt <= startsAt) throw new Error("Expiry must be after the start date.");

  return {
    code,
    title,
    description,
    discountType,
    discountValue,
    maxDiscount,
    minOrder,
    usageLimit,
    startsAt: startsAt ? startsAt.toISOString() : null,
    expiresAt: expiresAt ? expiresAt.toISOString() : null,
    active: input.active !== false,
  };
}

function couponDto(row) {
  return {
    id: row.id,
    code: row.code,
    title: row.title,
    description: row.description || "",
    discountType: row.discountType,
    discountValue: Number(row.discountValue),
    maxDiscount: row.maxDiscount == null ? null : Number(row.maxDiscount),
    minOrder: Number(row.minOrder || 0),
    usageLimit: row.usageLimit == null ? null : Number(row.usageLimit),
    usageCount: Number(row.usageCount || 0),
    startsAt: row.startsAt || null,
    expiresAt: row.expiresAt || null,
    active: Boolean(row.active),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

async function listCoupons() {
  const result = await apiRequest("/coupons");
  return Array.isArray(result) ? result : [];
}

async function findCouponByCode(code) {
  const result = await apiRequest("/coupons?code=" + encodeURIComponent(code));
  return Array.isArray(result) ? result[0] || null : null;
}

async function requireUniqueCode(code, exceptId = "") {
  const existing = await findCouponByCode(code);
  if (existing && String(existing.id) !== String(exceptId)) {
    const error = new Error("A coupon with this code already exists.");
    error.status = 409;
    throw error;
  }
}

export default async function handler(req, res) {
  const origin = String(req.headers.origin || "");
  if (
    origin === "https://abhira-aura.vercel.app" ||
    (origin.startsWith("https://") && origin.endsWith(".vercel.app")) ||
    origin === "https://abhira-aura-store.onrender.com"
  ) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(204).end();

  const body = bodyOf(req);
  const action = String(body.action || "");
  const hasAuth = Boolean(req.headers.authorization);

  try {
    const isAdmin = hasAuth ? await verifyAdminSession(req) : false;
    if (hasAuth && !isAdmin) {
      return send(res, 401, { message: "Admin session expired. Please sign in again." });
    }

    if (req.method === "GET") {
      const coupons = await listCoupons();
      const visible = isAdmin
        ? coupons
        : coupons.filter((coupon) =>
            coupon.active === true &&
            (!coupon.startsAt || new Date(coupon.startsAt).getTime() <= Date.now()) &&
            (!coupon.expiresAt || new Date(coupon.expiresAt).getTime() > Date.now()) &&
            (coupon.usageLimit == null || Number(coupon.usageCount || 0) < Number(coupon.usageLimit))
          );
      visible.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      return send(res, 200, { coupons: visible.map(couponDto) });
    }

    if (req.method === "POST" && action === "adminSession") {
      const user = await verifyAdminCredentials(body.email, body.password);
      if (!user) return send(res, 401, { message: "Admin email or password is incorrect." });
      return send(res, 200, {
        token: createAdminToken(user.email, user.password),
        admin: { name: user.name || user.username || "Admin", email: user.email },
      });
    }

    if (req.method === "POST" && action === "validate") {
      const code = String(body.code || "").trim().toUpperCase();
      const orderAmount = money(body.orderAmount);
      if (!code) return send(res, 400, { message: "Enter a coupon code." });
      const coupon = await findCouponByCode(code);
      if (!coupon || !coupon.active) return send(res, 404, { message: "This coupon is invalid or inactive." });
      const now = Date.now();
      if (coupon.startsAt && new Date(coupon.startsAt).getTime() > now) return send(res, 400, { message: "This coupon is not active yet." });
      if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() <= now) return send(res, 400, { message: "This coupon has expired." });
      if (coupon.usageLimit != null && Number(coupon.usageCount || 0) >= Number(coupon.usageLimit)) return send(res, 400, { message: "This coupon has reached its usage limit." });
      if (orderAmount < Number(coupon.minOrder || 0)) return send(res, 400, { message: "Minimum order amount is ₹" + Number(coupon.minOrder).toLocaleString("en-IN") + " to use this coupon." });

      let discount = coupon.discountType === "percent"
        ? orderAmount * Number(coupon.discountValue) / 100
        : Number(coupon.discountValue);
      if (coupon.maxDiscount != null) discount = Math.min(discount, Number(coupon.maxDiscount));
      discount = Math.min(orderAmount, Math.max(0, Math.round(discount * 100) / 100));
      return send(res, 200, {
        message: "Coupon applied successfully.",
        coupon: { id: coupon.id, code: coupon.code, title: coupon.title },
        discount,
        payable: Math.max(0, orderAmount - discount),
      });
    }

    if (req.method === "POST" && action === "redeem") {
      const id = String(body.id || "");
      const code = String(body.code || "").trim().toUpperCase();
      const orderId = String(body.orderId || "");
      if (!id || !code || !orderId) return send(res, 400, { message: "Coupon and saved order details are required." });

      const order = await apiRequest("/orders/" + encodeURIComponent(orderId));
      if (String(order.couponId || "") !== id || String(order.couponCode || "").toUpperCase() !== code) {
        return send(res, 409, { message: "Saved order does not match this coupon." });
      }

      const redemptions = await apiRequest("/couponRedemptions?orderId=" + encodeURIComponent(orderId));
      if (Array.isArray(redemptions) && redemptions.length) {
        return send(res, 200, { redeemed: true, duplicate: true });
      }

      const coupon = await findCouponByCode(code);
      if (!coupon || String(coupon.id) !== id) return send(res, 404, { message: "Coupon no longer exists." });
      if (
        !coupon.active ||
        (coupon.expiresAt && new Date(coupon.expiresAt).getTime() <= Date.now()) ||
        (coupon.usageLimit != null && Number(coupon.usageCount || 0) >= Number(coupon.usageLimit))
      ) return send(res, 409, { message: "Coupon can no longer be redeemed." });

      await apiRequest("/couponRedemptions", {
        method: "POST",
        body: JSON.stringify({
          id: crypto.randomUUID(),
          couponId: id,
          orderId,
          discountAmount: money(order.couponDiscount),
          redeemedAt: new Date().toISOString(),
        }),
      });
      await apiRequest("/coupons/" + encodeURIComponent(id), {
        method: "PATCH",
        body: JSON.stringify({
          usageCount: Number(coupon.usageCount || 0) + 1,
          updatedAt: new Date().toISOString(),
        }),
      });
      return send(res, 200, { redeemed: true });
    }

    if (!isAdmin) return send(res, 401, { message: "Admin access is required." });

    if (req.method === "POST" && action === "create") {
      const coupon = parseCoupon(body);
      await requireUniqueCode(coupon.code);
      const now = new Date().toISOString();
      const result = await apiRequest("/coupons", {
        method: "POST",
        body: JSON.stringify({
          id: crypto.randomUUID(),
          ...coupon,
          usageCount: 0,
          createdAt: now,
          updatedAt: now,
        }),
      });
      return send(res, 201, { coupon: couponDto(result) });
    }

    if (req.method === "PUT" && action === "update") {
      const id = String(body.id || "");
      if (!id) return send(res, 400, { message: "Coupon id is required." });
      const coupon = parseCoupon(body);
      await requireUniqueCode(coupon.code, id);
      const current = await apiRequest("/coupons/" + encodeURIComponent(id));
      const result = await apiRequest("/coupons/" + encodeURIComponent(id), {
        method: "PATCH",
        body: JSON.stringify({
          ...coupon,
          usageCount: Number(current.usageCount || 0),
          createdAt: current.createdAt,
          updatedAt: new Date().toISOString(),
        }),
      });
      return send(res, 200, { coupon: couponDto(result) });
    }

    if (req.method === "DELETE" && action === "delete") {
      const id = String(body.id || "");
      if (!id) return send(res, 400, { message: "Coupon id is required." });
      const redemptions = await apiRequest("/couponRedemptions?couponId=" + encodeURIComponent(id));
      const coupon = await apiRequest("/coupons/" + encodeURIComponent(id));
      if (Number(coupon.usageCount || 0) > 0 || (Array.isArray(redemptions) && redemptions.length)) {
        return send(res, 409, { message: "A used coupon cannot be deleted. Deactivate it instead." });
      }
      await apiRequest("/coupons/" + encodeURIComponent(id), { method: "DELETE" });
      return send(res, 200, { deleted: true });
    }

    return send(res, 405, { message: "Unsupported coupon action." });
  } catch (error) {
    console.error("Abhira & Aura coupon API error:", error);
    const status = Number(error.status || 0);
    if (status >= 400 && status < 500) return send(res, status, { message: error.message });
    return send(res, 500, { message: "Coupon service could not complete the request." });
  }
}
