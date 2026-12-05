import pg from "pg";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");

const directory = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(directory, "..");
const legacyPath = path.join(backendRoot, "db.json");
const schemaPath = path.join(directory, "001_initial_schema.sql");
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const json = (value) => JSON.stringify(value ?? {});
const num = (value) => value === undefined || value === null || value === "" || !Number.isFinite(Number(value)) ? null : Number(value);
const txt = (value) => value === undefined || value === null || value === "" ? null : String(value);
function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(String(password), salt, 64);
  return "scrypt$" + salt.toString("hex") + "$" + derived.toString("hex");
}

async function migrate() {
  const legacy = JSON.parse(await fs.readFile(legacyPath, "utf8"));
  await pool.query(await fs.readFile(schemaPath, "utf8"));
  const client = await pool.connect();
  const counts = {};
  try {
    await client.query("BEGIN");

    for (const user of legacy.users || []) {
      const attributes = { ...user };
      delete attributes.password;
      delete attributes.password_hash;
      await client.query(
        "INSERT INTO users (id,name,username,email,phone,role,phone_verified,password_hash,attributes) " +
        "VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb) " +
        "ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name,username=EXCLUDED.username,email=EXCLUDED.email, " +
        "phone=EXCLUDED.phone,role=EXCLUDED.role,phone_verified=EXCLUDED.phone_verified,password_hash=EXCLUDED.password_hash, " +
        "attributes=EXCLUDED.attributes,updated_at=NOW()",
        [
          String(user.id || crypto.randomUUID()),txt(user.name),txt(user.username),String(user.email || ""),
          txt(user.phone),String(user.role || "user"),Boolean(user.phoneVerified),
          hashPassword(user.password || crypto.randomUUID()),json(attributes),
        ],
      );
    }
    counts.users = (legacy.users || []).length;

    for (const product of legacy.course || []) {
      await client.query(
        "INSERT INTO products (id,owner_user_id,product_id,name,shop,collection,category,subcategory,price,mrp,discount,stock,status,image_url,images,tags,delivery_days,delivery_charge,return_days,rating,reviews_count,quantity,attributes) " +
        "VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15::jsonb,$16::jsonb,$17,$18,$19,$20,$21,$22,$23::jsonb) " +
        "ON CONFLICT (id) DO UPDATE SET owner_user_id=EXCLUDED.owner_user_id,product_id=EXCLUDED.product_id,name=EXCLUDED.name,shop=EXCLUDED.shop, " +
        "collection=EXCLUDED.collection,category=EXCLUDED.category,subcategory=EXCLUDED.subcategory,price=EXCLUDED.price,mrp=EXCLUDED.mrp, " +
        "discount=EXCLUDED.discount,stock=EXCLUDED.stock,status=EXCLUDED.status,image_url=EXCLUDED.image_url,images=EXCLUDED.images,tags=EXCLUDED.tags, " +
        "delivery_days=EXCLUDED.delivery_days,delivery_charge=EXCLUDED.delivery_charge,return_days=EXCLUDED.return_days,rating=EXCLUDED.rating, " +
        "reviews_count=EXCLUDED.reviews_count,quantity=EXCLUDED.quantity,attributes=EXCLUDED.attributes,updated_at=NOW()",
        [
          String(product.id || crypto.randomUUID()),txt(product.userId),txt(product.productId),
          String(product.c_name || product.name || "Untitled product"),txt(product.c_shop),txt(product.c_collection),
          txt(product.c_category),txt(product.c_subCategory),num(product.c_price),num(product.c_mrp),txt(product.c_discount),
          product.c_stock == null ? null : Math.trunc(Number(product.c_stock)),txt(product.c_status),txt(product.c_img),
          json(product.c_imgs || []),json(product.c_tags || []),
          product.c_deliveryDays == null ? null : Math.trunc(Number(product.c_deliveryDays)),
          num(product.c_deliveryCharge),
          product.c_returnDays == null ? null : Math.trunc(Number(product.c_returnDays)),
          num(product.c_rating),
          product.c_reviews == null ? null : Math.trunc(Number(product.c_reviews)),
          product.qty == null ? null : Math.trunc(Number(product.qty)),
          json(product),
        ],
      );
    }
    counts.products = (legacy.course || []).length;

    const simpleCollections = [
      ["cart","cart_items"],
      ["saveLater","saved_items"],
      ["address","addresses"],
      ["orders","orders"],
      ["giftCards","gift_cards"],
      ["reviews","reviews"],
      ["questions","questions"],
    ];
    for (const [collection, table] of simpleCollections) {
      const records = legacy[collection] || [];
      for (const record of records) {
        const id = String(record.id || crypto.randomUUID());
        if (table === "cart_items" || table === "saved_items") {
          await client.query(
            "INSERT INTO " + table + " (id,user_id,product_id,quantity,attributes) VALUES ($1,$2,$3,$4,$5::jsonb) " +
            "ON CONFLICT (id) DO UPDATE SET attributes=EXCLUDED.attributes,updated_at=NOW()",
            [id,txt(record.userId),txt(record.productId),Math.max(1,Math.trunc(Number(record.quantity || record.qty || 1))),json(record)],
          );
        } else if (table === "addresses") {
          await client.query(
            "INSERT INTO addresses (id,user_id,is_default,attributes) VALUES ($1,$2,$3,$4::jsonb) " +
            "ON CONFLICT (id) DO UPDATE SET attributes=EXCLUDED.attributes,updated_at=NOW()",
            [id,txt(record.userId),Boolean(record.isDefault ?? record.is_default),json(record)],
          );
        } else if (table === "orders") {
          await client.query(
            "INSERT INTO orders (id,user_id,order_status,total_amount,coupon_id,coupon_code,coupon_discount,attributes) " +
            "VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb) " +
            "ON CONFLICT (id) DO UPDATE SET attributes=EXCLUDED.attributes,updated_at=NOW()",
            [id,txt(record.userId),txt(record.status ?? record.orderStatus),num(record.totalAmount ?? record.total ?? record.grandTotal),txt(record.couponId),txt(record.couponCode),num(record.couponDiscount),json(record)],
          );
        } else if (table === "gift_cards") {
          await client.query(
            "INSERT INTO gift_cards (id,code,amount,balance,active,attributes) VALUES ($1,$2,$3,$4,$5,$6::jsonb) " +
            "ON CONFLICT (id) DO UPDATE SET attributes=EXCLUDED.attributes,updated_at=NOW()",
            [id,txt(record.code),num(record.amount),num(record.balance ?? record.remainingBalance),record.active !== false,json(record)],
          );
        } else {
          await client.query(
            "INSERT INTO " + table + " (id,product_id,user_id,rating,status,attributes) VALUES ($1,$2,$3,$4,$5,$6::jsonb) " +
            "ON CONFLICT (id) DO UPDATE SET attributes=EXCLUDED.attributes,updated_at=NOW()",
            [id,txt(record.productId ?? record.product_id),txt(record.userId),num(record.rating),txt(record.status),json(record)],
          );
        }
      }
      counts[collection] = records.length;
    }

    await client.query(
      "INSERT INTO store_settings (setting_key,setting_value) VALUES ('delivery',$1::jsonb) " +
      "ON CONFLICT (setting_key) DO UPDATE SET setting_value=EXCLUDED.setting_value,updated_at=NOW()",
      [json(legacy.deliverySettings || {})],
    );

    for (const coupon of legacy.coupons || []) {
      await client.query(
        "INSERT INTO coupons (id,code,title,description,discount_type,discount_value,max_discount,min_order,usage_limit,usage_count,starts_at,expires_at,active,created_at,updated_at) " +
        "VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) " +
        "ON CONFLICT (id) DO UPDATE SET code=EXCLUDED.code,title=EXCLUDED.title,description=EXCLUDED.description, " +
        "discount_type=EXCLUDED.discount_type,discount_value=EXCLUDED.discount_value,max_discount=EXCLUDED.max_discount, " +
        "min_order=EXCLUDED.min_order,usage_limit=EXCLUDED.usage_limit,usage_count=EXCLUDED.usage_count, " +
        "starts_at=EXCLUDED.starts_at,expires_at=EXCLUDED.expires_at,active=EXCLUDED.active,updated_at=NOW()",
        [
          String(coupon.id || crypto.randomUUID()),String(coupon.code || "").toUpperCase(),
          String(coupon.title || coupon.code || "Coupon"),String(coupon.description || ""),
          coupon.discountType === "fixed" ? "fixed" : "percent",num(coupon.discountValue) || 1,
          num(coupon.maxDiscount),num(coupon.minOrder) || 0,
          coupon.usageLimit == null ? null : Math.trunc(Number(coupon.usageLimit)),
          Math.max(0,Math.trunc(Number(coupon.usageCount || 0))),coupon.startsAt || null,coupon.expiresAt || null,
          coupon.active !== false,coupon.createdAt || new Date(),coupon.updatedAt || new Date(),
        ],
      );
    }
    counts.coupons = (legacy.coupons || []).length;

    for (const redemption of legacy.couponRedemptions || []) {
      await client.query(
        "INSERT INTO coupon_redemptions (coupon_id,order_id,discount_amount,redeemed_at) VALUES ($1,$2,$3,$4) " +
        "ON CONFLICT (order_id) DO NOTHING",
        [String(redemption.couponId),String(redemption.orderId),num(redemption.discountAmount) || 0,redemption.redeemedAt || new Date()],
      );
    }
    counts.couponRedemptions = (legacy.couponRedemptions || []).length;

    await client.query("COMMIT");
    console.log("JSON to PostgreSQL migration completed:", JSON.stringify(counts));
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

migrate().catch((error) => {
  console.error("PostgreSQL migration failed:", error);
  process.exit(1);
});
