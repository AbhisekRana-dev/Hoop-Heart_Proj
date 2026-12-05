import express from "express";
import cors from "cors";
import pg from "pg";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { Pool } = pg;
const app = express();
const PORT = Number(process.env.PORT || 10000);
const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) throw new Error("DATABASE_URL is missing. Add the Neon PostgreSQL connection string to Render.");

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 15000,
  application_name: "abhira-aura-api",
});
pool.on("error", (error) => console.error("Unexpected PostgreSQL pool error:", error.message));

const allowedOrigins = ["https://abhira-aura-store.onrender.com", "https://abhira-aura.vercel.app"];
app.disable("x-powered-by");
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) return callback(null, true);
    return callback(null, false);
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json({ limit: "2mb" }));

const collections = {
  users: { table: "users", type: "user" },
  course: { table: "products", type: "product" },
  products: { table: "products", type: "product" },
  cart: { table: "cart_items", type: "record" },
  saveLater: { table: "saved_items", type: "record" },
  savedItems: { table: "saved_items", type: "record" },
  address: { table: "addresses", type: "record" },
  orders: { table: "orders", type: "record" },
  giftCards: { table: "gift_cards", type: "record" },
  reviews: { table: "reviews", type: "record" },
  questions: { table: "questions", type: "record" },
};

const deliverySettingsKey = "delivery";
const numberOrNull = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};
const integerOrNull = (value) => {
  const parsed = numberOrNull(value);
  return parsed === null ? null : Math.trunc(parsed);
};
const textOrNull = (value) => value === undefined || value === null || value === "" ? null : String(value);
const safeDate = (value) => {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};
const json = (value) => JSON.stringify(value ?? {});
const clone = (value) => JSON.parse(JSON.stringify(value ?? {}));

function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(String(password), salt, 64);
  return "scrypt$" + salt.toString("hex") + "$" + derived.toString("hex");
}
function verifyPassword(password, stored) {
  if (!stored || typeof stored !== "string") return false;
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  try {
    const salt = Buffer.from(parts[1], "hex");
    const expected = Buffer.from(parts[2], "hex");
    const actual = crypto.scryptSync(String(password), salt, expected.length);
    return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}
function publicUser(attributes, id) {
  const user = { ...attributes, id: String(id) };
  delete user.password;
  delete user.password_hash;
  delete user.passwordHash;
  delete user._passwordHash;
  return user;
}
function rowToRecord(row, type) {
  if (!row) return null;
  const attributes = row.attributes && typeof row.attributes === "object" ? row.attributes : {};
  if (type === "user") return publicUser(attributes, row.id);
  return { ...attributes, id: String(row.id) };
}

function buildProductValues(record) {
  return [
    textOrNull(record.userId), textOrNull(record.productId),
    String(record.c_name || record.name || "Untitled product"),
    textOrNull(record.c_shop), textOrNull(record.c_collection), textOrNull(record.c_category),
    textOrNull(record.c_subCategory), numberOrNull(record.c_price ?? record.price),
    numberOrNull(record.c_mrp ?? record.mrp), textOrNull(record.c_discount),
    integerOrNull(record.c_stock ?? record.stock), textOrNull(record.c_status ?? record.status),
    textOrNull(record.c_img ?? record.image),
    json(Array.isArray(record.c_imgs) ? record.c_imgs : []),
    json(Array.isArray(record.c_tags) ? record.c_tags : []),
    integerOrNull(record.c_deliveryDays), numberOrNull(record.c_deliveryCharge),
    integerOrNull(record.c_returnDays), numberOrNull(record.c_rating),
    integerOrNull(record.c_reviews), integerOrNull(record.qty), json(record),
  ];
}

async function insertOrUpdateRecord(resource, input, existing = null, replace = false) {
  const config = collections[resource];
  if (!config) {
    const error = new Error("Unknown collection: " + resource);
    error.status = 404;
    throw error;
  }
  const body = input && typeof input === "object" ? clone(input) : {};
  const id = String(body.id || existing?.id || crypto.randomUUID());
  const current = existing ? clone(existing) : {};
  const record = replace ? { ...body, id } : { ...current, ...body, id };

  if (config.type === "user") {
    if (!existing && !record.password) {
      const error = new Error("Password is required when creating an account.");
      error.status = 400;
      throw error;
    }
    const passwordHash = record.password ? hashPassword(record.password) : existing?._passwordHash;
    if (!passwordHash) {
      const error = new Error("A password must be set for this account.");
      error.status = 400;
      throw error;
    }
    const attributes = { ...record };
    delete attributes.password;
    delete attributes.password_hash;
    delete attributes.passwordHash;
    delete attributes._passwordHash;
    const result = await pool.query(
      "INSERT INTO users (id,name,username,email,phone,role,phone_verified,password_hash,attributes) " +
      "VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb) " +
      "ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name,username=EXCLUDED.username,email=EXCLUDED.email, " +
      "phone=EXCLUDED.phone,role=EXCLUDED.role,phone_verified=EXCLUDED.phone_verified,password_hash=EXCLUDED.password_hash, " +
      "attributes=EXCLUDED.attributes,updated_at=NOW() RETURNING id,attributes",
      [
        id,textOrNull(record.name),textOrNull(record.username),String(record.email || "").trim(),
        textOrNull(record.phone),String(record.role || "user"),Boolean(record.phoneVerified),
        passwordHash,json(attributes),
      ],
    );
    return rowToRecord(result.rows[0], "user");
  }

  if (config.type === "product") {
    const values = buildProductValues(record);
    const sql =
      "INSERT INTO products (id,owner_user_id,product_id,name,shop,collection,category,subcategory,price,mrp,discount,stock,status,image_url,images,tags,delivery_days,delivery_charge,return_days,rating,reviews_count,quantity,attributes) " +
      "VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15::jsonb,$16::jsonb,$17,$18,$19,$20,$21,$22,$23::jsonb) " +
      "ON CONFLICT (id) DO UPDATE SET owner_user_id=EXCLUDED.owner_user_id,product_id=EXCLUDED.product_id,name=EXCLUDED.name, " +
      "shop=EXCLUDED.shop,collection=EXCLUDED.collection,category=EXCLUDED.category,subcategory=EXCLUDED.subcategory, " +
      "price=EXCLUDED.price,mrp=EXCLUDED.mrp,discount=EXCLUDED.discount,stock=EXCLUDED.stock,status=EXCLUDED.status, " +
      "image_url=EXCLUDED.image_url,images=EXCLUDED.images,tags=EXCLUDED.tags,delivery_days=EXCLUDED.delivery_days, " +
      "delivery_charge=EXCLUDED.delivery_charge,return_days=EXCLUDED.return_days,rating=EXCLUDED.rating, " +
      "reviews_count=EXCLUDED.reviews_count,quantity=EXCLUDED.quantity,attributes=EXCLUDED.attributes,updated_at=NOW() " +
      "RETURNING id,attributes";
    const result = await pool.query(sql, [id, ...values]);
    return rowToRecord(result.rows[0], "product");
  }

  const table = config.table;
  if (table === "cart_items" || table === "saved_items") {
    const result = await pool.query(
      "INSERT INTO " + table + " (id,user_id,product_id,quantity,attributes) VALUES ($1,$2,$3,$4,$5::jsonb) " +
      "ON CONFLICT (id) DO UPDATE SET user_id=EXCLUDED.user_id,product_id=EXCLUDED.product_id,quantity=EXCLUDED.quantity, " +
      "attributes=EXCLUDED.attributes,updated_at=NOW() RETURNING id,attributes",
      [id,textOrNull(record.userId),textOrNull(record.productId ?? record.product_id),Math.max(1,integerOrNull(record.quantity ?? record.qty) || 1),json(record)],
    );
    return rowToRecord(result.rows[0], "record");
  }
  if (table === "addresses") {
    const result = await pool.query(
      "INSERT INTO addresses (id,user_id,is_default,attributes) VALUES ($1,$2,$3,$4::jsonb) " +
      "ON CONFLICT (id) DO UPDATE SET user_id=EXCLUDED.user_id,is_default=EXCLUDED.is_default,attributes=EXCLUDED.attributes,updated_at=NOW() RETURNING id,attributes",
      [id,textOrNull(record.userId),Boolean(record.isDefault ?? record.is_default),json(record)],
    );
    return rowToRecord(result.rows[0], "record");
  }
  if (table === "orders") {
    const result = await pool.query(
      "INSERT INTO orders (id,user_id,order_status,total_amount,coupon_id,coupon_code,coupon_discount,attributes) " +
      "VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb) " +
      "ON CONFLICT (id) DO UPDATE SET user_id=EXCLUDED.user_id,order_status=EXCLUDED.order_status,total_amount=EXCLUDED.total_amount, " +
      "coupon_id=EXCLUDED.coupon_id,coupon_code=EXCLUDED.coupon_code,coupon_discount=EXCLUDED.coupon_discount,attributes=EXCLUDED.attributes,updated_at=NOW() RETURNING id,attributes",
      [
        id,textOrNull(record.userId),textOrNull(record.status ?? record.orderStatus),
        numberOrNull(record.totalAmount ?? record.total ?? record.grandTotal),
        textOrNull(record.couponId),textOrNull(record.couponCode),numberOrNull(record.couponDiscount),json(record),
      ],
    );
    return rowToRecord(result.rows[0], "record");
  }
  if (table === "gift_cards") {
    const result = await pool.query(
      "INSERT INTO gift_cards (id,code,amount,balance,active,attributes) VALUES ($1,$2,$3,$4,$5,$6::jsonb) " +
      "ON CONFLICT (id) DO UPDATE SET code=EXCLUDED.code,amount=EXCLUDED.amount,balance=EXCLUDED.balance,active=EXCLUDED.active,attributes=EXCLUDED.attributes,updated_at=NOW() RETURNING id,attributes",
      [id,textOrNull(record.code),numberOrNull(record.amount),numberOrNull(record.balance ?? record.remainingBalance),record.active !== false,json(record)],
    );
    return rowToRecord(result.rows[0], "record");
  }
  if (table === "reviews" || table === "questions") {
    const result = await pool.query(
      "INSERT INTO " + table + " (id,product_id,user_id,rating,status,attributes) VALUES ($1,$2,$3,$4,$5,$6::jsonb) " +
      "ON CONFLICT (id) DO UPDATE SET product_id=EXCLUDED.product_id,user_id=EXCLUDED.user_id,rating=EXCLUDED.rating,status=EXCLUDED.status,attributes=EXCLUDED.attributes,updated_at=NOW() RETURNING id,attributes",
      [id,textOrNull(record.productId ?? record.product_id),textOrNull(record.userId),table === "reviews" ? numberOrNull(record.rating) : null,textOrNull(record.status),json(record)],
    );
    return rowToRecord(result.rows[0], "record");
  }
  throw new Error("Collection is not configured.");
}

async function getExisting(resource, id) {
  const config = collections[resource];
  if (!config) return null;
  if (config.type === "user") {
    const result = await pool.query("SELECT id,attributes,password_hash FROM users WHERE id=$1", [String(id)]);
    if (!result.rowCount) return null;
    return { ...rowToRecord(result.rows[0], "user"), _passwordHash: result.rows[0].password_hash };
  }
  const result = await pool.query("SELECT id,attributes FROM " + config.table + " WHERE id=$1", [String(id)]);
  return rowToRecord(result.rows[0], config.type);
}

function validateFieldName(key) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) {
    const error = new Error("Invalid query field.");
    error.status = 400;
    throw error;
  }
  return key;
}

async function listRecords(resource, query) {
  const config = collections[resource];
  if (!config) {
    const error = new Error("Unknown collection.");
    error.status = 404;
    throw error;
  }
  const params = [];
  const where = [];
  const reserved = new Set(["_sort","_order","_page","_limit","_per_page","_start","_end","_embed","_expand","q"]);
  for (const [key, value] of Object.entries(query)) {
    if (reserved.has(key) || value === undefined || value === "") continue;
    const field = validateFieldName(key);
    params.push(String(value));
    where.push(field === "id" ? "id=$" + params.length : "attributes ->> '" + field + "' = $" + params.length);
  }
  if (query.q) {
    params.push("%" + String(query.q).replace(/[%_]/g, "\\$&") + "%");
    where.push("attributes::text ILIKE $" + params.length);
  }
  let sql = "SELECT id,attributes FROM " + (config.type === "user" ? "users" : config.table);
  if (where.length) sql += " WHERE " + where.join(" AND ");
  if (query._sort) {
    const sort = validateFieldName(String(query._sort));
    const direction = String(query._order || "asc").toLowerCase() === "desc" ? "DESC" : "ASC";
    sql += sort === "id" ? " ORDER BY id " + direction : " ORDER BY attributes ->> '" + sort + "' " + direction + " NULLS LAST";
  } else {
    sql += " ORDER BY created_at DESC NULLS LAST,id ASC";
  }
  const page = Math.max(1, Number(query._page || 1));
  const limit = Math.max(1, Math.min(250, Number(query._per_page || query._limit || 100)));
  if (query._start !== undefined || query._end !== undefined) {
    const start = Math.max(0, Number(query._start || 0));
    const end = Math.max(start, Number(query._end || start + limit));
    sql += " OFFSET " + start + " LIMIT " + Math.min(250, end - start);
  } else {
    sql += " OFFSET " + ((page - 1) * limit) + " LIMIT " + limit;
  }
  const result = await pool.query(sql, params);
  return result.rows.map((row) => rowToRecord(row, config.type));
}

function couponDto(row) {
  return {
    id: row.id, code: row.code, title: row.title, description: row.description || "",
    discountType: row.discount_type, discountValue: Number(row.discount_value),
    maxDiscount: row.max_discount == null ? null : Number(row.max_discount),
    minOrder: Number(row.min_order || 0), usageLimit: row.usage_limit == null ? null : Number(row.usage_limit),
    usageCount: Number(row.usage_count || 0), startsAt: row.starts_at, expiresAt: row.expires_at,
    active: Boolean(row.active), createdAt: row.created_at, updatedAt: row.updated_at,
  };
}
function couponInput(body, existing = null) {
  return {
    id: String(body.id || existing?.id || crypto.randomUUID()),
    code: String(body.code || existing?.code || "").trim().toUpperCase(),
    title: String(body.title || existing?.title || "").trim(),
    description: String(body.description ?? existing?.description ?? ""),
    discountType: body.discountType || existing?.discount_type || existing?.discountType || "percent",
    discountValue: numberOrNull(body.discountValue ?? existing?.discount_value ?? existing?.discountValue),
    maxDiscount: numberOrNull(body.maxDiscount ?? existing?.max_discount ?? existing?.maxDiscount),
    minOrder: numberOrNull(body.minOrder ?? existing?.min_order ?? existing?.minOrder) ?? 0,
    usageLimit: integerOrNull(body.usageLimit ?? existing?.usage_limit ?? existing?.usageLimit),
    usageCount: integerOrNull(body.usageCount ?? existing?.usage_count ?? existing?.usageCount) ?? 0,
    startsAt: safeDate(body.startsAt ?? existing?.starts_at ?? existing?.startsAt),
    expiresAt: safeDate(body.expiresAt ?? existing?.expires_at ?? existing?.expiresAt),
    active: (body.active ?? existing?.active) !== false,
    createdAt: safeDate(body.createdAt ?? existing?.created_at ?? existing?.createdAt) || new Date(),
  };
}
async function getCoupon(idOrCode, byCode = false) {
  const result = byCode
    ? await pool.query("SELECT * FROM coupons WHERE code=$1", [String(idOrCode).toUpperCase()])
    : await pool.query("SELECT * FROM coupons WHERE id=$1", [String(idOrCode)]);
  return result.rows[0] || null;
}
async function listCoupons(query) {
  const params = [];
  const where = [];
  for (const [key, value] of Object.entries(query)) {
    if (key.startsWith("_") || value === "") continue;
    const column = { id: "id", code: "code", active: "active", discountType: "discount_type" }[key];
    if (!column) continue;
    params.push(key === "active" ? value === "true" : String(value));
    where.push(column + "=$" + params.length);
  }
  let sql = "SELECT * FROM coupons";
  if (where.length) sql += " WHERE " + where.join(" AND ");
  sql += " ORDER BY created_at DESC";
  const result = await pool.query(sql, params);
  return result.rows.map(couponDto);
}
async function saveCoupon(body, existing = null) {
  const coupon = couponInput(body, existing);
  if (!coupon.code || !coupon.title || !coupon.discountValue || coupon.discountValue <= 0) {
    const error = new Error("Coupon code, title and a positive discount are required.");
    error.status = 400;
    throw error;
  }
  if (coupon.discountType === "percent" && coupon.discountValue > 100) {
    const error = new Error("Percentage discount cannot exceed 100%.");
    error.status = 400;
    throw error;
  }
  const result = await pool.query(
    "INSERT INTO coupons (id,code,title,description,discount_type,discount_value,max_discount,min_order,usage_limit,usage_count,starts_at,expires_at,active,created_at,updated_at) " +
    "VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,NOW()) " +
    "ON CONFLICT (id) DO UPDATE SET code=EXCLUDED.code,title=EXCLUDED.title,description=EXCLUDED.description,discount_type=EXCLUDED.discount_type, " +
    "discount_value=EXCLUDED.discount_value,max_discount=EXCLUDED.max_discount,min_order=EXCLUDED.min_order,usage_limit=EXCLUDED.usage_limit, " +
    "usage_count=EXCLUDED.usage_count,starts_at=EXCLUDED.starts_at,expires_at=EXCLUDED.expires_at,active=EXCLUDED.active,updated_at=NOW() RETURNING *",
    [
      coupon.id,coupon.code,coupon.title,coupon.description,coupon.discountType,coupon.discountValue,
      coupon.maxDiscount,coupon.minOrder,coupon.usageLimit,coupon.usageCount,
      coupon.startsAt,coupon.expiresAt,coupon.active,coupon.createdAt,
    ],
  );
  return couponDto(result.rows[0]);
}
function redemptionDto(row) {
  return { id: row.id, couponId: row.coupon_id, orderId: row.order_id, discountAmount: Number(row.discount_amount), redeemedAt: row.redeemed_at };
}

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", database: "postgresql", brand: "Abhira & Aura" });
  } catch (error) {
    console.error("Database health check failed:", error.message);
    res.status(503).json({ status: "error", database: "unavailable" });
  }
});

app.post("/auth/login", async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!email || !password) return res.status(400).json({ message: "Email and password are required." });
    const result = await pool.query("SELECT id,attributes,password_hash,role FROM users WHERE LOWER(email)=LOWER($1) LIMIT 1", [email]);
    const row = result.rows[0];
    if (!row || !verifyPassword(password, row.password_hash)) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    if (req.body.adminOnly === true && String(row.role).toLowerCase() !== "admin") {
      return res.status(403).json({ message: "Admin access is required." });
    }
    res.status(200).json({ user: publicUser(row.attributes, row.id) });
  } catch (error) { next(error); }
});

async function getDeliverySettings() {
  const result = await pool.query("SELECT setting_value FROM store_settings WHERE setting_key=$1", [deliverySettingsKey]);
  return result.rows[0]?.setting_value || { deliveryPincodes: "", deliveryDays: 5, deliveryCharge: 0 };
}
app.get("/deliverySettings", async (_req, res, next) => {
  try { res.json(await getDeliverySettings()); } catch (error) { next(error); }
});
app.put("/deliverySettings", async (req, res, next) => {
  try {
    const result = await pool.query(
      "INSERT INTO store_settings (setting_key,setting_value) VALUES ($1,$2::jsonb) " +
      "ON CONFLICT (setting_key) DO UPDATE SET setting_value=EXCLUDED.setting_value,updated_at=NOW() RETURNING setting_value",
      [deliverySettingsKey, json(req.body)],
    );
    res.json(result.rows[0].setting_value);
  } catch (error) { next(error); }
});
app.patch("/deliverySettings", async (req, res, next) => {
  try {
    const updated = { ...(await getDeliverySettings()), ...(req.body || {}) };
    const result = await pool.query(
      "INSERT INTO store_settings (setting_key,setting_value) VALUES ($1,$2::jsonb) " +
      "ON CONFLICT (setting_key) DO UPDATE SET setting_value=EXCLUDED.setting_value,updated_at=NOW() RETURNING setting_value",
      [deliverySettingsKey, json(updated)],
    );
    res.json(result.rows[0].setting_value);
  } catch (error) { next(error); }
});

app.get("/coupons", async (req, res, next) => {
  try { res.json(await listCoupons(req.query)); } catch (error) { next(error); }
});
app.get("/coupons/:id", async (req, res, next) => {
  try {
    const coupon = await getCoupon(req.params.id);
    if (!coupon) return res.status(404).json({ message: "Coupon not found." });
    res.json(couponDto(coupon));
  } catch (error) { next(error); }
});
app.post("/coupons", async (req, res, next) => {
  try { res.status(201).json(await saveCoupon(req.body || {})); } catch (error) { next(error); }
});
app.patch("/coupons/:id", async (req, res, next) => {
  try {
    const existing = await getCoupon(req.params.id);
    if (!existing) return res.status(404).json({ message: "Coupon not found." });
    res.json(await saveCoupon({ ...req.body, id: req.params.id }, existing));
  } catch (error) { next(error); }
});
app.put("/coupons/:id", async (req, res, next) => {
  try {
    const existing = await getCoupon(req.params.id);
    if (!existing) return res.status(404).json({ message: "Coupon not found." });
    res.json(await saveCoupon({ ...req.body, id: req.params.id }, existing));
  } catch (error) { next(error); }
});
app.delete("/coupons/:id", async (req, res, next) => {
  try {
    const result = await pool.query("DELETE FROM coupons WHERE id=$1 RETURNING *", [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ message: "Coupon not found." });
    res.json(couponDto(result.rows[0]));
  } catch (error) { next(error); }
});

app.get("/couponRedemptions", async (req, res, next) => {
  try {
    const params = [];
    const filters = [];
    if (req.query.orderId) {
      params.push(String(req.query.orderId));
      filters.push("order_id=$" + params.length);
    }
    if (req.query.couponId) {
      params.push(String(req.query.couponId));
      filters.push("coupon_id=$" + params.length);
    }
    let sql = "SELECT * FROM coupon_redemptions";
    if (filters.length) sql += " WHERE " + filters.join(" AND ");
    sql += " ORDER BY redeemed_at DESC";
    const result = await pool.query(sql, params);
    res.json(result.rows.map(redemptionDto));
  } catch (error) { next(error); }
});
app.post("/couponRedemptions", async (req, res, next) => {
  try {
    const body = req.body || {};
    const result = await pool.query(
      "INSERT INTO coupon_redemptions (coupon_id,order_id,discount_amount,redeemed_at) " +
      "VALUES ($1,$2,$3,$4) ON CONFLICT (order_id) DO UPDATE SET order_id=EXCLUDED.order_id RETURNING *",
      [String(body.couponId),String(body.orderId),numberOrNull(body.discountAmount) ?? 0,safeDate(body.redeemedAt) || new Date()],
    );
    res.status(201).json(redemptionDto(result.rows[0]));
  } catch (error) { next(error); }
});

app.get("/:resource/:id", async (req, res, next) => {
  try {
    if (!collections[req.params.resource]) return res.status(404).json({ message: "Resource not found." });
    const record = await getExisting(req.params.resource, req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found." });
    res.json(record);
  } catch (error) { next(error); }
});
app.get("/:resource", async (req, res, next) => {
  try {
    if (!collections[req.params.resource]) return res.status(404).json({ message: "Resource not found." });
    res.json(await listRecords(req.params.resource, req.query));
  } catch (error) { next(error); }
});
app.post("/", async (req, res, next) => {
  try { res.status(201).json(await insertOrUpdateRecord("course", req.body || {})); } catch (error) { next(error); }
});
app.post("/:resource", async (req, res, next) => {
  try { res.status(201).json(await insertOrUpdateRecord(req.params.resource, req.body || {})); } catch (error) { next(error); }
});
app.patch("/:resource/:id", async (req, res, next) => {
  try {
    const current = await getExisting(req.params.resource, req.params.id);
    if (!current) return res.status(404).json({ message: "Record not found." });
    res.json(await insertOrUpdateRecord(req.params.resource, { ...req.body, id: req.params.id }, current, false));
  } catch (error) { next(error); }
});
app.put("/:resource/:id", async (req, res, next) => {
  try {
    const current = await getExisting(req.params.resource, req.params.id);
    if (!current) return res.status(404).json({ message: "Record not found." });
    res.json(await insertOrUpdateRecord(req.params.resource, { ...req.body, id: req.params.id }, current, true));
  } catch (error) { next(error); }
});
app.delete("/:resource/:id", async (req, res, next) => {
  try {
    const config = collections[req.params.resource];
    if (!config) return res.status(404).json({ message: "Resource not found." });
    const result = await pool.query("DELETE FROM " + config.table + " WHERE id=$1 RETURNING id,attributes", [String(req.params.id)]);
    if (!result.rowCount) return res.status(404).json({ message: "Record not found." });
    res.json(rowToRecord(result.rows[0], config.type));
  } catch (error) { next(error); }
});

app.use((error, _req, res, _next) => {
  console.error("Abhira & Aura API error:", error);
  if (error.code === "23505") {
    const constraint = String(error.constraint || "");
    const message = constraint.includes("phone")
      ? "This phone number is already registered."
      : constraint.includes("code")
        ? "This code is already in use."
        : "A record with this value already exists.";
    return res.status(409).json({ message });
  }
  if (Number(error.status) >= 400 && Number(error.status) < 500) {
    return res.status(error.status).json({ message: error.message });
  }
  res.status(500).json({ message: "The Abhira & Aura database request could not be completed." });
});

async function start() {
  const directory = path.dirname(fileURLToPath(import.meta.url));
  const schemaPath = path.join(directory, "migrations", "001_initial_schema.sql");
  await pool.query(await fs.readFile(schemaPath, "utf8"));
  await pool.query("SELECT 1");
  app.listen(PORT, "0.0.0.0", () => {
    console.log("Abhira & Aura PostgreSQL API listening on port " + PORT);
  });
}
start().catch((error) => {
  console.error("Unable to start PostgreSQL API:", error);
  process.exit(1);
});
