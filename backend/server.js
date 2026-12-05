"use strict";
require("dotenv").config();
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");
const { rateLimit } = require("express-rate-limit");
const { z } = require("zod");

const app = express();
const PORT = Number(process.env.PORT || 4000);
const JWT_SECRET = process.env.JWT_SECRET;
const DATABASE_URL = process.env.DATABASE_URL;
if (!JWT_SECRET || JWT_SECRET.length < 32) throw new Error("JWT_SECRET must be at least 32 characters.");
if (!DATABASE_URL) throw new Error("DATABASE_URL is required; customer data must not be stored in an ephemeral JSON file.");
const pool = new Pool({ connectionString: DATABASE_URL, ssl: new URL(DATABASE_URL).hostname.endsWith("neon.tech") ? { rejectUnauthorized: false } : undefined, max: 8, idleTimeoutMillis: 30000, connectionTimeoutMillis: 10000 });
const allowedOrigins = (process.env.CORS_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
app.disable("x-powered-by");
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes(origin) || (origin.startsWith('https://') && origin.endsWith('.vercel.app'))) return cb(null, true);
    return cb(new Error("Origin is not allowed."));
  }¶»§q«^