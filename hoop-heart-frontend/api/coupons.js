"use strict";
import crypto from "node:crypto";
import pg from "pg";
const { Pool } = pg;

const DATABASE_URL = process.env.DATABASE_URL;
const ADMIN_SECRET = process.env.COUPON_ADMIN_SECRET;
const RENDER_API = "https://abhira-aura-api.onrender.com";
if (!DATABASE_URL || !ADMIN_SECRET) throw new Error("Coupon API environment is incomplete.");

const pool = globalThis.__hoopHeartCouponPool || new Pool({
  connectionString: DATABASE_URL,
  ssl: new URL(DATABASE_URL).hostname.endsWith(".neon.tech") ? { rejectUnauthorized: false } : undefined,
  max: 4,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});
globalThis.__hoopHeartCouponPool = pool;

const b64 = (value) => Buffer.from(value).toString("base64url");
function signAdminSession(email) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = b64(JSON.stringify({ sub: email.toLowerCase(), role: "admin", iat: now, exp: now + 28800 }));
  const unsigned = header + "." + payload;
  const signature = crypto.createHmac("sha256", ADMIN_SECRET).update(unsigned).digest("base64url");
  return unsigned + "." + signature;
}
function verifyAdminSession(req) {
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const expected = crypto.createHmac("sha256", ADMIN_SECRET).update(parts[0] + "." + parts[1]).digest();
  const supplied = Buffer.from(parts[2], "base64url");
  if (supplied.length !== expected.length || !crypto.timingSafeEqual(supplied, expected)) return false;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    return payload.role === "admin" && payload.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}
function bodyOf(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") { try { return JSON.parse(req.body); } catch { return {}; } }
  return {};
}
function send(res, status, data) { return res.status(status).json(data); }
function dto(row) {
  return {
    id: row.id, code: row.code, title: row.title, description: row.description || "",
    discountType: row.discount_type, discountValue: Number(row.discount_value),
    maxDiscount: row.max_discount == null ? null : Number(row.max_discount),
    minOrder: Number(row.min_order || 0), usageLimit: row.usage_limit == null ? null : Number(row.usage_limit),
    usageCount: Number(row.usage_count || 0), startsAt: row.starts_at, expiresAt: row.expires_at,
    active: Boolean(row.active), createdAt: row.created_at, updatedAt: row.updated_at,
  };
}
function parseCoupon(input) {
  const code = String(input.code || "").trim().toUpperCase();
  const title = String(input.title || "").trim();
  const description = String(input.description || "").trim();
  const discountType = input.discountType === "fixed" ? "fixed" : "percent";
  const discountValue = Number(input.discountValue);
  const minOrder = Math.max(0, Number(input.minOrder || 0));
  const maxDiscount = input.maxDiscount === "" || input.maxDiscount == null ? null : Number(input.maxDiscount);
  const usageLimit = input.usageLimit === "" || input.usageLimit == null ? null : Number(input.usageLimit);
  const startsAt = input.startsAt ? new Date(input.startsAt) : null;
  const expiresAt = input.expiresAt ? new Date(input.expiresAt) : null;
  if (!/^[A-Z0-9_-]{3,32}$/.test(code)) throw new Error("Use 3–32 letters, numbers, hyphens or underscores for the coupon code.");
  if (!title) throw new Error("Enter a coupon title.");
  if (!Number.isFinite(discountValue) || discountValue <= 0) throw new Error("Discount must be greater than zero.");
  if (discountType === "percent" && discountValue > 100) throw new Error("Percentage discount cannot exceed 100%.");
  if (!Number.isFinite(minOrder)) throw new Error("Enter a valid minimum order amount.");
  if (maxDiscount !== null && (!Number.isFinite(maxDiscount) || maxDiscount < 0)) throw new Error("Maximum discount must be zero or more.");
  if (usageLimit !== null && (!Number.isInteger(usageLimit) || usageLimit < 1)) throw new Error("Usage limit must be a positive whole number.");
  if (startsAt && Number.isNaN(startsAt.getTime())) throw new Error("Start date is invalid.");
  if (expiresAt && Number.isNaN(expiresAt.getTime())) throw new Error("Expiry date is invalid.");
  if (startsAt && expiresAt && expiresAt <= startsAt) throw new Error("Expiry must be after the start date.");
  return {
    code, title, description, discountType, discountValue, minOrder, maxDiscount, usageLimit,
    startsAt: startsAt ? startsAt.toISOString() : null,
    expiresAt: expiresAt ? expiresAt.toISOString() : null,
    active: input.active !== false,
  };
}
async function verifyAdminCredentials(email, password) {
  if (!email || !password) return null;
  const response = await fetch(RENDER_API + "/users?email=" + encodeURIComponent(String(email).trim()), { headers: { Accept: "application/json" } });
  if (!response.ok) return null;
  const users = await response.json();
  const user = Array.isArray(users) ? users.find((entry) => String(entry.email || "").toLowerCase() === String(email).trim().toLowerCase()) : null;
  if (!user || String(user.role || "").toLowerCase() !== "admin" || String(user.password || "") !== String(password)) return null;
  return user;
}

export default async function handler(req, res) {
  const origin = String(req.headers.origin || "");
  if (!origin || origin === "https://hoop-heart-proj.vercel.app" || (origin.startsWith("https://") && origin.endsWith(".vercel.app"))) {
    res.setHeader("Access-Control-Allow-Origin", origin || "*");
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(204).end();

  const body = bodyOf(req);
  const action = String(body.action || "");
  const isAdmin = verifyAdminSession(req);
  try {
    if (req.method === "GET") {
      if (req.headers.authorization && !isAdmin) return send(res, 401, { message: "Admin session expired. Please sign in again." });
      const result = isAdmin
        ? await pool.query("SELECT * FROM coupons ORDER BY created_at DESC")
        : await pool.query("SELECT * FROM coupons WHERE active=TRUE AND (starts_at IS NULL OR starts_at<=NOW()) AND (expires_at IS NULL OR expires_at>NOW()) AND (usage_limit IS NULL OR usage_count<usage_limit) ORDER BY created_at DESC");
      return send(res, 200, { coupons: result.rows.map(dto) });
    }

    if (req.method === "POST" && action === "adminSession") {
      const user = await verifyAdminCredentials(body.email, body.password);
      if (!user) return send(res, 401, { message: "Admin email or password is incorrect." });
      return send(res, 200, { token: signAdminSession(user.email), admin: { name: user.name || user.username || "Admin", email: user.email } });
    }

    if (req.method === "POST" && action === "validate") {
      const code = String(body.code || "").trim().toUpperCase();
      const orderAmount = Math.max(0, Number(body.orderAmount || 0));
      if (!code) return send(res, 400, { message: "Enter a coupon code." });
      const result = await pool.query("SELECT * FROM coupons WHERE code=$1 AND active=TRUE", [code]);
      const coupon = result.rows[0];
      if (!coupon) return send(res, 404, { message: "This coupon is invalid or inactive." });
      const now = Date.now();
      if (coupon.starts_at && new Date(coupon.starts_at).getTime() > now) return send(res, 400, { message: "This coupon is not active yet." });
      if (coupon.expires_at && new Date(coupon.expires_at).getTime() <= now) return send(res, 400, { message: "This coupon has expired." });
      if (coupon.usage_limit != null && Number(coupon.usage_count) >= Number(coupon.usage_limit)) return send(res, 400, { message: "This coupon has reached its usage limit." });
      if (orderAmount < Number(coupon.min_order || 0)) return send(res, 400, { message: "Minimum order amount is ₹" + Number(coupon.min_order).toLocaleString("en-IN") + " to use this coupon." });
      let discount = coupon.discount_type === "percent" ? orderAmount * Number(coupon.discount_value) / 100 : Number(coupon.discount_value);
      if (coupon.max_discount != null) discount = Math.min(discount, Number(coupon.max_discount));
      discount = Math.min(orderAmount, Math.max(0, Math.round(discount * 100) / 100));
      return send(res, 200, { message: "Coupon applied successfully.", coupon: { id: coupon.id, code: coupon.code, title: coupon.title }, discount, payable: Math.max(0, orderAmount - discount) });
    }

    if (req.method === "POST" && action === "redeem") {
      const id = String(body.id || "");
      const code = String(body.code || "").trim().toUpperCase();
      const orderId = String(body.orderId || "");
      if (!id || !code || !orderId) return send(res, 400, { message: "Coupon and saved order details are required." });
      const orderResponse = await fetch(RENDER_API + "/orders/" + encodeURIComponent(orderId));
      if (!orderResponse.ok) return send(res, 404, { message: "Saved order could not be verified." });
      const savedOrder = await orderResponse.json();
      if (String(savedOrder.couponId || "") !== id || String(savedOrder.couponCode || "").toUpperCase() !== code) {
        return send(res, 409, { message: "Saved order does not match this coupon." });
      }
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const found = await client.query("SELECT * FROM coupons WHERE id=$1 AND code=$2 FOR UPDATE", [id, code]);
        const coupon = found.rows[0];
        if (!coupon) { await client.query("ROLLBACK"); return send(res, 404, { message: "Coupon no longer exists." }); }
        const already = await client.query("SELECT order_id FROM coupon_redemptions WHERE order_id=$1", [orderId]);
        if (already.rowCount) { await client.query("COMMIT"); return send(res, 200, { redeemed: true, duplicate: true }); }
        if (!coupon.active || (coupon.expires_at && new Date(coupon.expires_at).getTime() <= Date.now()) ||
            (coupon.usage_limit != null && Number(coupon.usage_count) >= Number(coupon.usage_limit))) {
          await client.query("ROLLBACK"); return send(res, 409, { message: "Coupon can no longer be redeemed." });
        }
        await client.query("INSERT INTO coupon_redemptions (coupon_id, order_id, discount_amount) VALUES ($1,$2,$3)", [id, orderId, Number(savedOrder.couponDiscount || 0)]);
        await client.query("UPDATE coupons SET usage_count=usage_count+1, updated_at=NOW() WHERE id=$1", [id]);
        await client.query("COMMIT");
        return send(res, 200, { redeemed: true });
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally { client.release(); }
    }

    if (!isAdmin) return send(res, 401, { message: "Admin access is required." });

    if (req.method === "POST" && action === "create") {
      const coupon = parseCoupon(body);
      const result = await pool.query(
        "INSERT INTO coupons (id,code,title,description,discount_type,discount_value,max_discount,min_order,usage_limit,starts_at,expires_at,active) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *",
        [crypto.randomUUID(), coupon.code, coupon.title, coupon.description, coupon.discountType, coupon.discountValue, coupon.maxDiscount, coupon.minOrder, coupon.usageLimit, coupon.startsAt, coupon.expiresAt, coupon.active],
      );
      return send(res, 201, { coupon: dto(result.rows[0]) });
    }

    if (req.method === "PUT" && action === "update") {
      const coupon = parseCoupon(body);
      const id = String(body.id || "");
      if (!id) return send(res, 400, { message: "Coupon id is required." });
      const result = await pool.query(
        "UPDATE coupons SET code=$2,title=$3,description=$4,discount_type=$5,discount_value=$6,max_discount=$7,min_order=$8,usage_limit=$9,starts_at=$10,expires_at=$11,active=$12,updated_at=NOW() WHERE id=$1 RETURNING *",
        [id, coupon.code, coupon.title, coupon.description, coupon.discountType, coupon.discountValue, coupon.maxDiscount, coupon.minOrder, coupon.usageLimit, coupon.startsAt, coupon.expiresAt, coupon.active],
      );
      if (!result.rowCount) return send(res, 404, { message: "Coupon not found." });
      return send(res, 200, { coupon: dto(result.rows[0]) });
    }

    if (req.method === "DELETE" && action === "delete") {
      const id = String(body.id || "");
      if (!id) return send(res, 400, { message: "Coupon id is required." });
      const result = await pool.query("DELETE FROM coupons WHERE id=$1 AND usage_count=0 RETURNING id", [id]);
      if (!result.rowCount) return send(res, 409, { message: "A used coupon cannot be deleted. Deactivate it instead." });
      return send(res, 200, { deleted: true });
    }

    return send(res, 405, { message: "Unsupported coupon action." });
  } catch (error) {
    console.error("Coupon API error:", error);
    if (error.code === "23505") return send(res, 409, { message: "A coupon with this code already exists." });
    if (error.message && !error.code) return send(res, 400, { message: error.message });
    return send(res, 500, { message: "Coupon service could not complete the request." });
  }
};
