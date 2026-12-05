import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import couponHandler from "./api/coupons.js";

const app = express();
const port = Number(process.env.PORT || 10000);
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const buildDir = path.join(currentDir, "dist");

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", brand: "Abhira & Aura" });
});

app.all("/api/coupons", couponHandler);

app.use(express.static(buildDir, {
  index: false,
  maxAge: "1h",
  etag: true,
}));

app.get(/.*/, (req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ message: "API endpoint not found." });
  }
  return res.sendFile(path.join(buildDir, "index.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log("Abhira & Aura storefront listening on port " + port);
});
