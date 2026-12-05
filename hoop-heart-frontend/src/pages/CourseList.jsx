// import React, { useContext, useEffect, useMemo, useState } from "react";

// import { Link, useSearchParams } from "react-router-dom";

// import {
//   FaSearch,
//   FaStar,
//   FaChevronRight,
//   FaEdit,
//   FaTrash,
// } from "react-icons/fa";

// import { API } from "../api";

// import toast from "react-hot-toast";

// import { Auth } from "../context/AuthContext";

// // ============================================================

// // NORMALIZE TEXT

// // ============================================================

// const normalizeText = (value) => {
//   return String(value || "")
//     .toLowerCase()

//     .normalize("NFKD")

//     .replace(/[\u0300-\u036f]/g, "")

//     .replace(/[^\w\s₹]/g, " ")

//     .replace(/\s+/g, " ")

//     .trim();
// };

// // ============================================================

// // SEARCH ALIASES

// // ============================================================

// const getSearchAliases = (query) => {
//   const value = normalizeText(query);

//   const aliases = new Set();

//   if (!value) {
//     return [];
//   }

//   aliases.add(value);

//   // Jewellery / Jewelry

//   if (value.includes("jewellery") || value.includes("jewelry")) {
//     aliases.add("jewellery");

//     aliases.add("jewelry");
//   }

//   // Earrings

//   if (
//     value.includes("earring") ||
//     value.includes("earings") ||
//     value.includes("earing") ||
//     value.includes("earling")
//   ) {
//     aliases.add("earring");

//     aliases.add("earrings");

//     aliases.add("earing");

//     aliases.add("earings");

//     aliases.add("earling");
//   }

//   // Necklace

//   if (value.includes("necklace")) {
//     aliases.add("necklace");

//     aliases.add("necklaces");
//   }

//   // Bracelet

//   if (value.includes("bracelet")) {
//     aliases.add("bracelet");

//     aliases.add("bracelets");
//   }

//   // Ring

//   if (value === "ring" || value.includes(" ring")) {
//     aliases.add("ring");

//     aliases.add("rings");
//   }

//   // Gift

//   if (value.includes("gift")) {
//     aliases.add("gift");

//     aliases.add("gifts");
//   }

//   // Flower

//   if (value.includes("flower")) {
//     aliases.add("flower");

//     aliases.add("flowers");
//   }

//   // Handmade

//   if (value.includes("handmade")) {
//     aliases.add("handmade");
//   }

//   return Array.from(aliases);
// };

// // ============================================================

// // PRODUCT SEARCH

// // ============================================================

// const productMatchesSearch = (product, searchQuery) => {
//   const query = normalizeText(searchQuery);

//   if (!query) {
//     return true;
//   }

//   const aliases = getSearchAliases(query);

//   const tagText = Array.isArray(product?.c_tags)
//     ? product.c_tags.join(" ")
//     : String(product?.c_tags || "");

//   const searchableText = normalizeText(
//     [
//       product?.c_name,

//       product?.c_shop,

//       product?.c_category,

//       product?.c_subCategory,

//       product?.c_collection,

//       product?.c_description,

//       tagText,
//     ].join(" "),
//   );

//   // Exact phrase

//   if (searchableText.includes(query)) {
//     return true;
//   }

//   // Alias

//   for (const alias of aliases) {
//     if (searchableText.includes(normalizeText(alias))) {
//       return true;
//     }
//   }

//   // Multiple words

//   const words = query.split(/\s+/).filter(Boolean);

//   if (words.length > 1) {
//     return words.every((word) => searchableText.includes(word));
//   }

//   // Prefix search

//   const searchableWords = searchableText.split(/\s+/);

//   if (words.length === 1 && words[0].length >= 1) {
//     const word = words[0];

//     if (searchableWords.some((item) => item.startsWith(word))) {
//       return true;
//     }
//   }

//   return false;
// };

// // ============================================================

// // CATEGORY DATA

// // ============================================================

// const categories = [
//   {
//     name: "💎 Artificial Jewellery",

//     value: "Artificial Jewellery",
//   },

//   {
//     name: "🎁 Handmade Gifts",

//     value: "Handmade Gifts",
//   },

//   {
//     name: "🏠 Handmade Home Decor",

//     value: "Handmade Home Decor",
//   },

//   {
//     name: "💄 Women's Beauty & Accessories",

//     value: "Women's Beauty & Accessories",
//   },

//   {
//     name: "🧿 Traditional / Ethnic Collection",

//     value: "Traditional / Ethnic Collection",
//   },

//   {
//     name: "🌸 Floral Collection",

//     value: "Floral Collection",
//   },

//   {
//     name: "🏷️ Discount / Special Offer",

//     value: "Discount / Special Offer",
//   },

//   {
//     name: "🧵 Handmade Craft Collection",

//     value: "Handmade Craft Collection",
//   },

//   {
//     name: "💝 Valentine's / Love Collection",

//     value: "Valentine's / Love Collection",
//   },

//   {
//     name: "✨ New Arrivals",

//     value: "New Arrivals",
//   },
// ];

// // ============================================================

// // CATEGORY MATCH

// // ============================================================

// const productMatchesCategory = (product, selectedCategory) => {
//   if (!selectedCategory) {
//     return true;
//   }

//   const category = normalizeText(selectedCategory);

//   const productCategory = normalizeText(product?.c_category);

//   const productSubCategory = normalizeText(product?.c_subCategory);

//   const productCollection = normalizeText(product?.c_collection);

//   const productTags = Array.isArray(product?.c_tags)
//     ? normalizeText(product.c_tags.join(" "))
//     : normalizeText(product?.c_tags);

//   // Artificial Jewellery

//   if (category === "artificial jewellery") {
//     return (
//       productCategory.includes("jewellery") ||
//       productCategory.includes("jewelry") ||
//       productSubCategory.includes("jewellery") ||
//       productSubCategory.includes("jewelry") ||
//       productTags.includes("jewellery") ||
//       productTags.includes("jewelry")
//     );
//   }

//   // Handmade Gifts

//   if (category === "handmade gifts") {
//     return (
//       productCategory.includes("handmade gifts") ||
//       productSubCategory.includes("handmade gifts") ||
//       productCategory.includes("gift") ||
//       productSubCategory.includes("gift") ||
//       productTags.includes("gift")
//     );
//   }

//   // Home Decor

//   if (category === "handmade home decor") {
//     return (
//       productCategory.includes("home decor") ||
//       productSubCategory.includes("home decor") ||
//       productCategory.includes("decor") ||
//       productSubCategory.includes("decor") ||
//       productTags.includes("decor")
//     );
//   }

//   // Women's Beauty

//   if (category === "women's beauty accessories") {
//     return (
//       productCategory.includes("beauty") ||
//       productCategory.includes("accessories") ||
//       productSubCategory.includes("beauty") ||
//       productSubCategory.includes("accessories") ||
//       productTags.includes("makeup") ||
//       productTags.includes("hair") ||
//       productTags.includes("women")
//     );
//   }

//   // Traditional

//   if (category === "traditional / ethnic collection") {
//     return (
//       productCategory.includes("traditional") ||
//       productCategory.includes("ethnic") ||
//       productSubCategory.includes("traditional") ||
//       productSubCategory.includes("ethnic") ||
//       productTags.includes("ethnic") ||
//       productTags.includes("traditional") ||
//       productTags.includes("jhumka") ||
//       productTags.includes("kundan")
//     );
//   }

//   // Floral

//   if (category === "floral collection") {
//     return (
//       productCategory.includes("floral") ||
//       productSubCategory.includes("floral") ||
//       productTags.includes("floral") ||
//       productTags.includes("flower")
//     );
//   }

//   // Discount

//   if (category === "discount / special offer") {
//     const price = Number(product?.c_price || 0);

//     return (
//       price <= 999 ||
//       productCategory.includes("discount") ||
//       productCategory.includes("offer") ||
//       productTags.includes("offer") ||
//       productTags.includes("deal") ||
//       productTags.includes("sale")
//     );
//   }

//   // Handmade Craft

//   if (category === "handmade craft collection") {
//     return (
//       productCategory.includes("craft") ||
//       productCategory.includes("handmade") ||
//       productSubCategory.includes("craft") ||
//       productSubCategory.includes("handmade") ||
//       productTags.includes("craft") ||
//       productTags.includes("crochet") ||
//       productTags.includes("embroidery")
//     );
//   }

//   // Valentine's

//   if (category === "valentine's / love collection") {
//     return (
//       productCategory.includes("valentine") ||
//       productCategory.includes("love") ||
//       productSubCategory.includes("valentine") ||
//       productSubCategory.includes("love") ||
//       productTags.includes("valentine") ||
//       productTags.includes("love") ||
//       productTags.includes("heart")
//     );
//   }

//   // New Arrivals

//   if (category === "new arrivals") {
//     return (
//       productCategory.includes("new") ||
//       productSubCategory.includes("new") ||
//       productCollection.includes("new") ||
//       productTags.includes("new") ||
//       productTags.includes("new arrival") ||
//       productTags.includes("latest")
//     );
//   }

//   return (
//     productCategory.includes(category) || productSubCategory.includes(category)
//   );
// };

// // ============================================================

// // IMAGE FALLBACK

// // ============================================================

// const FALLBACK_IMAGE =
//   "https\://placehold.co/700x700/e5e7eb/6b7280?text=Hoop%26Heart";

// // ============================================================

// // GET PRODUCT IMAGE

// // ============================================================

// const getProductImage = (product) => {
//   if (
//     product?.c_img &&
//     typeof product.c_img === "string" &&
//     product.c_img.trim()
//   ) {
//     return product.c_img;
//   }

//   if (Array.isArray(product?.c_imgs) && product.c_imgs.length > 0) {
//     return product.c_imgs[0];
//   }

//   if (Array.isArray(product?.images) && product.images.length > 0) {
//     return product.images[0];
//   }

//   return FALLBACK_IMAGE;
// };

// // ============================================================

// // NORMALIZE PRODUCT

// // ============================================================

// const normalizeProduct = (product, source = "database") => {
//   const normalized = {
//     ...product,

//     id: product?.id ?? `hh-${Date.now()}-${Math.random()}`,

//     c_name: product?.c_name || "Abhira & Aura Product",

//     c_shop: product?.c_shop || "Abhira & Aura",

//     c_collection: product?.c_collection || "this month",

//     c_price: Number(product?.c_price || 0),

//     c_mrp: Number(product?.c_mrp || product?.c_price || 0),

//     c_rating: Number(product?.c_rating || 4.5),

//     c_reviews: Number(product?.c_reviews || 0),

//     c_img: getProductImage(product),

//     c_imgs:
//       Array.isArray(product?.c_imgs) && product.c_imgs.length > 0
//         ? product.c_imgs
//         : [getProductImage(product)],

//     c_category: product?.c_category || "",

//     c_subCategory: product?.c_subCategory || "",

//     c_tags: Array.isArray(product?.c_tags)
//       ? product.c_tags
//       : product?.c_tags
//         ? [product.c_tags]
//         : [],

//     c_description: product?.c_description || "",

//     _source: source,
//   };

//   return normalized;
// };

// // ============================================================

// // COURSE LIST

// // ============================================================

// const PRODUCTS_PER_PAGE = 20;

// const CourseList = () => {
//   const { user } = useContext(Auth);

//   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

//   const [products, setProducts] = useState([]);

//   const [loading, setLoading] = useState(true);

//   const [searchParams, setSearchParams] = useSearchParams();

//   // ==========================================================

//   // LIVE SEARCH STATE

//   // ==========================================================

//   const [liveSearch, setLiveSearch] = useState(() => {
//     const initialParams = new URLSearchParams(window.location.search);

//     return initialParams.get("search") || "";
//   });

//   // ==========================================================

//   // URL CATEGORY

//   // ==========================================================

//   const selectedCategory = searchParams.get("category") || "";

//   const [currentPage, setCurrentPage] = useState(1);

//   // ==========================================================

//   // LIVE SEARCH EVENT

//   // ==========================================================

//   useEffect(() => {
//     const handleLiveSearch = (event) => {
//       setLiveSearch(event.detail ?? "");
//     };

//     window.addEventListener("hoopHeartSearch", handleLiveSearch);

//     return () => {
//       window.removeEventListener("hoopHeartSearch", handleLiveSearch);
//     };
//   }, []);

//   // ==========================================================

//   // BROWSER BACK / FORWARD

//   // ==========================================================

//   useEffect(() => {
//     const handlePopState = () => {
//       const params = new URLSearchParams(window.location.search);

//       setLiveSearch(params.get("search") || "");
//     };

//     window.addEventListener("popstate", handlePopState);

//     return () => {
//       window.removeEventListener("popstate", handlePopState);
//     };
//   }, []);

//   const searchQuery = liveSearch;

//   // ==========================================================

//   // LOAD PRODUCTS

//   // ==========================================================

//   useEffect(() => {
//     let active = true;

//     const loadProducts = async () => {
//       try {
//         setLoading(true);

//         // ----------------------------------------------------

//         // EXISTING DATABASE PRODUCTS

//         // ----------------------------------------------------

//         let databaseProducts = [];

//         try {
//           const response = await API.get("/course");

//           databaseProducts = Array.isArray(response.data)
//             ? response.data.map((product) =>
//                 normalizeProduct(product, "database"),
//               )
//             : [];
//         } catch (error) {
//           console.error("Database products loading error:", error);
//         }

//         // ----------------------------------------------------

//         // NEW 500 PRODUCTS

//         // ----------------------------------------------------

//         let extraProducts = [];

//         try {
//           const response = await fetch("/All_Products_500.json", {
//             cache: "no-store",
//           });

//           if (!response.ok) {
//             throw new Error(`500 product file returned ${response.status}`);
//           }

//           const json = await response.json();

//           extraProducts = Array.isArray(json)
//             ? json.map((product) => normalizeProduct(product, "extra"))
//             : [];

//           console.log("500 product file loaded:", extraProducts.length);
//         } catch (error) {
//           console.error("All_Products_500.json loading error:", error);
//         }

//         // ----------------------------------------------------

//         // COMBINE

//         // ----------------------------------------------------

//         const mergedProducts = [...databaseProducts, ...extraProducts];

//         // ----------------------------------------------------

//         // REMOVE DUPLICATE IDS

//         // ----------------------------------------------------

//         const uniqueProducts = Array.from(
//           new Map(
//             mergedProducts.map((product) => [String(product.id), product]),
//           ).values(),
//         );

//         console.log("Existing products:", databaseProducts.length);

//         console.log("New products:", extraProducts.length);

//         console.log("Total products:", uniqueProducts.length);

//         if (active) {
//           setProducts(uniqueProducts);
//         }
//       } catch (error) {
//         console.error("Product loading error:", error);

//         if (active) {
//           setProducts([]);
//         }
//       } finally {
//         if (active) {
//           setLoading(false);
//         }
//       }
//     };

//     loadProducts();

//     return () => {
//       active = false;
//     };
//   }, []);

//   // ==========================================================

//   // FILTER PRODUCTS

//   // ==========================================================

//   const filteredProducts = useMemo(() => {
//     let result = [...products];

//     // ------------------------------------------------------

//     // CATEGORY

//     // ------------------------------------------------------

//     if (selectedCategory) {
//       result = result.filter((product) =>
//         productMatchesCategory(product, selectedCategory),
//       );
//     }

//     // ------------------------------------------------------

//     // SEARCH

//     // ------------------------------------------------------

//     if (searchQuery.trim()) {
//       result = result.filter((product) =>
//         productMatchesSearch(product, searchQuery),
//       );
//     }

//     return result;
//   }, [products, searchQuery, selectedCategory]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
//   );

//   const paginatedProducts = filteredProducts.slice(
//     (currentPage - 1) * PRODUCTS_PER_PAGE,
//     currentPage * PRODUCTS_PER_PAGE,
//   );

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchQuery, selectedCategory]);

//   useEffect(() => {
//     if (currentPage > totalPages) setCurrentPage(totalPages);
//   }, [currentPage, totalPages]);

//   const getPageNumbers = () => {
//     const maxVisible = 5;
//     if (totalPages <= maxVisible)
//       return Array.from({ length: totalPages }, (_, i) => i + 1);
//     let start = Math.max(1, currentPage - 2);
//     let end = Math.min(totalPages, start + maxVisible - 1);
//     if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
//     return Array.from({ length: end - start + 1 }, (_, i) => start + i);
//   };

//   // ==========================================================

//   // CATEGORY CLICK

//   // ==========================================================

//   const handleCategoryClick = (category) => {
//     const params = new URLSearchParams();

//     params.set("category", category);

//     if (searchQuery.trim()) {
//       params.set("search", searchQuery.trim());
//     }

//     setSearchParams(params, {
//       replace: true,
//     });
//   };

//   // ==========================================================

//   // CLEAR CATEGORY

//   // ==========================================================

//   const clearCategory = () => {
//     const params = new URLSearchParams();

//     if (searchQuery.trim()) {
//       params.set("search", searchQuery.trim());
//     }

//     setSearchParams(params, {
//       replace: true,
//     });
//   };

//   // ==========================================================

//   // ADMIN DELETE PRODUCT

//   // ==========================================================

//   const handleDeleteProduct = async (product) => {
//     if (!isAdmin || product?._source !== "database") {
//       return;
//     }

//     const confirmed = window.confirm(
//       `Delete "${product?.c_name || "this product"}"? This action cannot be undone.`,
//     );

//     if (!confirmed) {
//       return;
//     }

//     try {
//       await API.delete(`/course/${product.id}`);

//       setProducts((current) =>
//         current.filter((item) => String(item.id) !== String(product.id)),
//       );

//       window.dispatchEvent(new Event("courseUpdated"));

//       toast.success("Product deleted successfully");
//     } catch (error) {
//       console.error("Delete product error:", error);

//       toast.error("Unable to delete product");
//     }
//   };

//   // ==========================================================

//   // IMAGE ERROR HANDLER

//   // ==========================================================

//   const handleImageError = (event) => {
//     if (event.currentTarget.src === FALLBACK_IMAGE) {
//       return;
//     }

//     event.currentTarget.onerror = null;

//     event.currentTarget.src = FALLBACK_IMAGE;
//   };

//   // ==========================================================

//   // SCROLL TOP

//   // ==========================================================

//   const openProduct = () => {
//     window.scrollTo({
//       top: 0,

//       left: 0,

//       behavior: "auto",
//     });
//   };

//   // ==========================================================

//   // RENDER

//   // ==========================================================

//   return (
//     <main className="min-h-screen bg-slate-50 dark:bg-[#0b1220] text-slate-900 dark:text-white transition-colors duration-300">
//       {/* HERO */}
//       <section className="relative overflow-hidden border-b border-slate-200 dark:border-[#243553] bg-gradient-to-br from-white via-blue-50 to-indigo-50 dark:from-[#111b30] dark:via-[#14213a] dark:to-[#101a2e]">
//         <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl" />
//         <div className="absolute -bottom-20 left-1/4 h-44 w-44 rounded-full bg-purple-500/10 blur-3xl" />

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           <div className="max-w-3xl">
//             <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 dark:border-blue-400/20 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-emerald-500" />
//               Abhira & Aura Collection
//             </div>

//             <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
//               Find something{" "}
//               <span className="text-blue-600 dark:text-blue-400">special</span>{" "}
//               today.
//             </h1>

//             <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-6">
//               Discover jewellery, handmade gifts, home décor and beautiful
//               collections made to stand out.
//             </p>

//             {searchQuery.trim() && (
//               <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-3 py-2 text-sm font-semibold shadow-lg shadow-blue-600/20">
//                 <FaSearch className="text-xs" />
//                 Results for “{searchQuery}”
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* CATEGORY BAR */}

//       <div className="sticky top-0 z-30 border-b border-slate-200 dark:border-[#263957] bg-white/95 dark:bg-[#111a2b]/95 backdrop-blur-md">
//         <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
//           <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap py-3 scrollbar-hide">
//             <button
//               type="button"
//               onClick={clearCategory}
//               className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
//                 !selectedCategory
//                   ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
//                   : "bg-slate-100 dark:bg-[#243552] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#304568]"
//               }`}
//             >
//               All Products
//             </button>

//             {categories.map((category) => (
//               <button
//                 key={category.value}
//                 type="button"
//                 onClick={() => handleCategoryClick(category.value)}
//                 className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
//                   selectedCategory === category.value
//                     ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-[1.02]"
//                     : "bg-slate-100 dark:bg-[#243552] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#304568]"
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
//         {/* LOADING */}

//         {loading && (
//           <div className="min-h-[420px] flex flex-col items-center justify-center rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d]">
//             <div className="h-12 w-12 rounded-full border-4 border-blue-600/20 border-t-blue-600 animate-spin" />

//             <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
//               Preparing your collection...
//             </p>
//           </div>
//         )}

//         {/* EMPTY */}

//         {!loading && filteredProducts.length === 0 && (
//           <div className="min-h-[400px] flex flex-col items-center justify-center text-center rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] px-5 shadow-sm">
//             <div className="h-16 w-16 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//               <FaSearch className="text-blue-600 dark:text-blue-400 text-2xl" />
//             </div>

//             <h2 className="mt-5 text-xl font-black">No products found</h2>

//             <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
//               {searchQuery.trim()
//                 ? `We couldn't find anything matching “${searchQuery}”.`
//                 : "There are no products in this category yet."}
//             </p>

//             {(searchQuery || selectedCategory) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setLiveSearch("");

//                   setSearchParams({}, { replace: true });

//                   window.history.replaceState({}, "", "/designs");

//                   window.dispatchEvent(
//                     new CustomEvent("hoopHeartSearch", { detail: "" }),
//                   );
//                 }}
//                 className="mt-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-sm font-bold shadow-lg shadow-blue-600/20"
//               >
//                 View All Products
//               </button>
//             )}
//           </div>
//         )}

//         {/* PRODUCT GRID */}

//         {!loading && filteredProducts.length > 0 && (
//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
//             {paginatedProducts.map((product) => {
//               const price = Number(product?.c_price || 0);

//               const mrp = Number(product?.c_mrp || product?.c_price || 0);

//               const rating = Number(product?.c_rating || 4.5);

//               const reviews = Number(product?.c_reviews || 0);

//               const image = getProductImage(product);

//               const discount =
//                 mrp > price && mrp > 0
//                   ? Math.round(((mrp - price) / mrp) * 100)
//                   : 0;

//               return (
//                 <div
//                   key={String(product.id)}
//                   className="group relative rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-slate-100/80 dark:bg-[#111b2d] p-2 shadow-sm hover:shadow-xl transition-all duration-300"
//                 >
//                   <Link
//                     to={`/details/${product.id}`}
//                     state={{ product }}
//                     onClick={openProduct}
//                     className="block overflow-hidden rounded-2xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#17233a] shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
//                   >
//                     <div className="relative aspect-square bg-slate-50 dark:bg-[#202e47] overflow-hidden">
//                       <img
//                         src={image}
//                         alt={product?.c_name || "Product"}
//                         className="w-full h-full object-contain p-1 group-hover:scale-110 transition-transform duration-500"
//                         loading="lazy"
//                         onError={handleImageError}
//                       />

//                       {discount > 0 && (
//                         <span className="absolute top-3 left-3 rounded-full bg-emerald-500 text-white px-2.5 py-1 text-[10px] sm:text-xs font-black shadow-lg">
//                           {discount}% OFF
//                         </span>
//                       )}

//                       {product?.c_category && (
//                         <span className="absolute bottom-3 left-3 max-w-[75%] truncate rounded-full bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 text-[9px] font-semibold">
//                           {product.c_category}
//                         </span>
//                       )}
//                     </div>

//                     <div className="p-3.5">
//                       <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
//                         {product?.c_shop || "Abhira & Aura"}
//                       </p>

//                       <h3 className="mt-1 text-sm sm:text-base font-bold leading-5 text-slate-900 dark:text-white line-clamp-2 min-h-[40px]">
//                         {product?.c_name || "Product"}
//                       </h3>

//                       <div className="mt-2.5 flex items-center gap-2">
//                         <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500 text-white px-1.5 py-1 text-[11px] font-black">
//                           {rating.toFixed(1)} <FaStar className="text-[8px]" />
//                         </span>

//                         <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
//                           {reviews} reviews
//                         </span>
//                       </div>

//                       <div className="mt-3 flex items-end justify-between gap-2">
//                         <div className="min-w-0">
//                           <div className="flex items-center gap-2 flex-wrap">
//                             <span className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
//                               ₹{price.toLocaleString("en-IN")}
//                             </span>

//                             {mrp > price && (
//                               <span className="text-xs text-slate-400 line-through">
//                                 ₹{mrp.toLocaleString("en-IN")}
//                               </span>
//                             )}
//                           </div>
//                         </div>

//                         <span className="h-8 w-8 shrink-0 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
//                           <FaChevronRight className="text-xs" />
//                         </span>
//                       </div>
//                     </div>
//                   </Link>

//                   {isAdmin && product?._source === "database" && (
//                     <div className="mt-2 grid grid-cols-2 gap-2 px-0.5 pb-0.5">
//                       <Link
//                         to={`/update/${product.id}`}
//                         onClick={(event) => event.stopPropagation()}
//                         className="inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20 transition"
//                       >
//                         <FaEdit />
//                         Update
//                       </Link>

//                       <button
//                         type="button"
//                         onClick={(event) => {
//                           event.preventDefault();

//                           event.stopPropagation();

//                           handleDeleteProduct(product);
//                         }}
//                         className="inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-red-50 text-red-600 border border-red-100 text-xs font-bold hover:bg-red-100 dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/20 transition"
//                       >
//                         <FaTrash />
//                         Delete
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}

//         {/* PAGINATION */}
//         {!loading && filteredProducts.length > 0 && totalPages > 1 && (
//           <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] px-4 py-4 shadow-sm">
//             <div className="text-sm text-slate-500 dark:text-slate-400">
//               Showing{" "}
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}
//               </span>
//               –
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {Math.min(
//                   currentPage * PRODUCTS_PER_PAGE,
//                   filteredProducts.length,
//                 )}
//               </span>{" "}
//               of{" "}
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {filteredProducts.length}
//               </span>{" "}
//               products
//             </div>
//             <div className="flex items-center gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
//                 disabled={currentPage === 1}
//                 className="h-9 px-3 rounded-xl border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-50 dark:hover:bg-[#243552] transition"
//               >
//                 Previous
//               </button>
//               {getPageNumbers().map((page) => (
//                 <button
//                   key={page}
//                   type="button"
//                   onClick={() => setCurrentPage(page)}
//                   className={`h-9 min-w-9 px-2 rounded-xl text-sm font-bold transition ${currentPage === page ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#243552]"}`}
//                 >
//                   {page}
//                 </button>
//               ))}
//               <button
//                 type="button"
//                 onClick={() =>
//                   setCurrentPage((page) => Math.min(totalPages, page + 1))
//                 }
//                 disabled={currentPage === totalPages}
//                 className="h-9 px-3 rounded-xl border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-50 dark:hover:bg-[#243552] transition"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// };

// export default CourseList;

// import React, { useContext, useEffect, useMemo, useState } from "react";

// import { useLocation, useNavigate, useParams } from "react-router-dom";

// import toast from "react-hot-toast";

// import {
//   FaArrowLeft,
//   FaHeart,
//   FaShareAlt,
//   FaMapMarkerAlt,
//   FaTruck,
//   FaStore,
//   FaShoppingCart,
//   FaShieldAlt,
//   FaUndo,
//   FaStar,
//   FaChevronDown,
//   FaChevronUp,
//   FaCheckCircle,
//   FaExclamationCircle,
//   FaBolt,
//   FaTag,
// } from "react-icons/fa";

// import { API } from "../api";

// import { Auth } from "../context/AuthContext";

// const ProductDetails = () => {
//   const { id } = useParams();

//   const location = useLocation();

//   const navigate = useNavigate();

//   const { user } = useContext(Auth);

//   const [product, setProduct] = useState(location.state?.product || null);

//   const [loading, setLoading] = useState(false);

//   const [selectedAddress, setSelectedAddress] = useState(null);

//   const [deliveryAvailable, setDeliveryAvailable] = useState(false);

//   const [deliveryDays, setDeliveryDays] = useState(5);

//   const [deliveryCharge, setDeliveryCharge] = useState(0);

//   const [deliveryMessage, setDeliveryMessage] = useState("");

//   const [deliveryLoading, setDeliveryLoading] = useState(true);

//   const [wishlist, setWishlist] = useState(false);

//   const [activeImage, setActiveImage] = useState(0);

//   const [showHighlights, setShowHighlights] = useState(true);

//   const [showAllDetails, setShowAllDetails] = useState(false);

//   const [showReviews, setShowReviews] = useState(true);

//   const [addedToCart, setAddedToCart] = useState(false);

//   const [activeDetailTab, setActiveDetailTab] = useState("Specifications");

//   // =========================================================

//   // LOAD PRODUCT

//   // =========================================================

//   useEffect(() => {
//     const loadProduct = async () => {
//       if (location.state?.product) {
//         setProduct(location.state.product);

//         return;
//       }

//       try {
//         setLoading(true);

//         const response = await API.get(`/course/${id}`);

//         setProduct(response.data);
//       } catch (error) {
//         console.log("Product loading error:", error);

//         toast.error("Product not found");
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadProduct();
//   }, [id, location.state]);

//   // Always open Product Details at the top when a product is selected.
//   useEffect(() => {
//     window.scrollTo({ top: 0, left: 0, behavior: "auto" });
//   }, [id]);

//   // =========================================================

//   // LOAD ADDRESS + DELIVERY

//   // =========================================================

//   const loadSelectedAddress = async () => {
//     try {
//       setDeliveryLoading(true);

//       const response = await API.get("/address");
//       const addresses = Array.isArray(response.data) ? response.data : [];

//       if (addresses.length === 0) {
//         setSelectedAddress(null);
//         setDeliveryAvailable(false);
//         setDeliveryDays(0);
//         setDeliveryCharge(0);
//         setDeliveryMessage("Please add a delivery address.");
//         return;
//       }

//       // ONE GLOBAL SELECTED ADDRESS for the whole website.
//       const savedAddressId = localStorage.getItem("selectedAddressId");

//       let selected = null;

//       if (savedAddressId) {
//         selected = addresses.find(
//           (address) => String(address.id) === String(savedAddressId),
//         );
//       }

//       if (!selected) {
//         selected = addresses.find((address) => address.selected === true);
//       }

//       if (!selected) {
//         selected = addresses[0];
//       }

//       localStorage.setItem("selectedAddressId", String(selected.id));
//       setSelectedAddress(selected);

//       const userPincode = String(selected?.pincode || "")
//         .trim()
//         .replace(/\s/g, "");

//       if (!userPincode) {
//         setDeliveryAvailable(false);
//         setDeliveryDays(0);
//         setDeliveryCharge(0);
//         setDeliveryMessage("Pincode is missing from this address.");
//         return;
//       }

//       // Check the selected address pincode against db.json
//       // through the /deliverySettings endpoint.
//       const deliveryResponse = await API.get("/deliverySettings");
//       const settings = deliveryResponse.data;

//       let rawPincodes = "";
//       let matchedZone = null;

//       if (Array.isArray(settings)) {
//         rawPincodes = settings.flatMap(
//           (item) =>
//             item?.deliveryPincodes ||
//             item?.pincodes ||
//             item?.allowedPincodes ||
//             item?.pincode ||
//             [],
//         );

//         matchedZone = settings.find((item) => {
//           const zonePincodes =
//             item?.deliveryPincodes ||
//             item?.pincodes ||
//             item?.allowedPincodes ||
//             item?.pincode ||
//             [];

//           const zoneList = (
//             Array.isArray(zonePincodes)
//               ? zonePincodes
//               : String(zonePincodes).split(",")
//           )
//             .flatMap((value) => String(value).split(","))
//             .map((pin) => pin.trim().replace(/\s/g, ""))
//             .filter(Boolean);

//           return zoneList.includes(userPincode);
//         });
//       } else if (typeof settings === "string") {
//         rawPincodes = settings;
//       } else {
//         rawPincodes =
//           settings?.deliveryPincodes ||
//           settings?.pincodes ||
//           settings?.allowedPincodes ||
//           settings?.pincode ||
//           [];
//       }

//       const allowedPincodes = (
//         Array.isArray(rawPincodes)
//           ? rawPincodes
//           : String(rawPincodes).split(",")
//       )
//         .flatMap((value) => String(value).split(","))
//         .map((pin) => pin.trim().replace(/\s/g, ""))
//         .filter(Boolean);

//       const matched = allowedPincodes.includes(userPincode);

//       if (matched) {
//         const days = Number(
//           matchedZone?.deliveryDays ?? settings?.deliveryDays ?? 5,
//         );

//         const charge = Number(
//           matchedZone?.deliveryCharge ?? settings?.deliveryCharge ?? 0,
//         );

//         setDeliveryAvailable(true);
//         setDeliveryDays(days);
//         setDeliveryCharge(charge);
//         setDeliveryMessage("Delivery available");
//       } else {
//         setDeliveryAvailable(false);
//         setDeliveryDays(0);
//         setDeliveryCharge(0);
//         setDeliveryMessage(
//           `Delivery is currently not available to pincode ${userPincode}.`,
//         );
//       }
//     } catch (error) {
//       console.log("Address/delivery error:", error);

//       setDeliveryAvailable(false);
//       setDeliveryDays(0);
//       setDeliveryCharge(0);
//       setDeliveryMessage(
//         "Unable to check delivery availability. Please try again.",
//       );
//     } finally {
//       setDeliveryLoading(false);
//     }
//   };

//   // =========================================================

//   // INITIAL ADDRESS LOAD

//   // =========================================================

//   useEffect(() => {
//     loadSelectedAddress();
//   }, []);

//   // =========================================================

//   // RELOAD AFTER ADDRESS CHANGE

//   // =========================================================

//   useEffect(() => {
//     const handleAddressUpdated = () => {
//       loadSelectedAddress();
//     };

//     window.addEventListener("addressUpdated", handleAddressUpdated);

//     return () => {
//       window.removeEventListener("addressUpdated", handleAddressUpdated);
//     };
//   }, []);

//   // =========================================================

//   // PRODUCT IMAGES

//   // =========================================================

//   const productImages = useMemo(() => {
//     if (!product) {
//       return [];
//     }

//     let images = [];

//     if (Array.isArray(product.c_imgs)) {
//       images.push(...product.c_imgs);
//     }

//     if (product.c_img) {
//       images.unshift(product.c_img);
//     }

//     images = images

//       .filter(Boolean)

//       .map((image) => String(image).trim())

//       .filter(Boolean);

//     images = [...new Set(images)];

//     if (images.length === 0) {
//       images.push("https://via.placeholder.com/600x600?text=No+Image");
//     }

//     return images;
//   }, [product]);

//   // =========================================================

//   // RESET IMAGE

//   // =========================================================

//   useEffect(() => {
//     setActiveImage(0);
//   }, [productImages.length]);

//   // =========================================================

//   // PRICE

//   // =========================================================

//   const currentPrice = Number(product?.c_price || 0);

//   const discountPercent = 20;

//   const originalPrice =
//     currentPrice > 0
//       ? Math.round(currentPrice / (1 - discountPercent / 100))
//       : 0;

//   // =========================================================

//   // DELIVERY DATE

//   // =========================================================

//   const getDeliveryDate = () => {
//     const date = new Date();

//     date.setDate(date.getDate() + Number(deliveryDays || 5));

//     return date.toLocaleDateString("en-IN", {
//       weekday: "short",

//       day: "2-digit",

//       month: "short",
//     });
//   };

//   // =========================================================

//   // ADD TO CART

//   // =========================================================

//   const handleAddToCart = async () => {
//     if (!product) {
//       return false;
//     }

//     if (!deliveryAvailable) {
//       toast.error("Delivery is not available for this pincode");

//       return false;
//     }

//     try {
//       const productId = product.productId || product.id;

//       const response = await API.get("/cart");

//       const cart = Array.isArray(response.data) ? response.data : [];

//       const existing = cart.find(
//         (item) => String(item.productId) === String(productId),
//       );

//       if (existing) {
//         await API.patch(`/cart/${existing.id}`, {
//           qty: Number(existing.qty || 1) + 1,
//         });

//         toast.success("Quantity increased 🛒");
//       } else {
//         await API.post("/cart", {
//           id: Date.now().toString(),

//           productId,

//           c_name: product.c_name,

//           c_shop: product.c_shop || "Abhira & Aura",

//           c_collection: product.c_collection || "",

//           c_price: Number(product.c_price || 0),

//           c_img: product.c_img || "",

//           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],

//           c_deliveryDays: deliveryDays,

//           c_deliveryCharge: deliveryCharge,

//           c_returnDays: product.c_returnDays || 10,

//           c_rating: product.c_rating || 4.5,

//           c_reviews: product.c_reviews || 120,

//           qty: 1,
//         });

//         toast.success("Added to cart 🛒");
//       }

//       window.dispatchEvent(new Event("cartUpdated"));

//       // After successfully adding the product, open the cart page.
//       navigate("/cart");

//       return true;
//     } catch (error) {
//       console.log("Cart error:", error);

//       toast.error("Unable to add to cart");

//       return false;
//     }
//   };

//   // =========================================================

//   // BUY NOW

//   // =========================================================

//   const handleBuyNow = async () => {
//     if (!selectedAddress) {
//       toast.error("Please add a delivery address");

//       navigate("/saved-address", {
//         state: {
//           returnTo: location.pathname,
//         },
//       });

//       return;
//     }

//     if (!deliveryAvailable) {
//       toast.error("Delivery is not available for this pincode");

//       return;
//     }

//     const added = await handleAddToCart();

//     if (added) {
//       navigate("/cart");
//     }
//   };

//   // =========================================================

//   // WISHLIST

//   // =========================================================

//   const handleWishlist = async () => {
//     if (!product) {
//       return;
//     }

//     try {
//       const response = await API.get("/saveLater");

//       const saved = Array.isArray(response.data) ? response.data : [];

//       const productId = product.productId || product.id;

//       const existing = saved.find(
//         (item) => String(item.productId) === String(productId),
//       );

//       if (existing) {
//         await API.delete(`/saveLater/${existing.id}`);

//         setWishlist(false);

//         toast.success("Removed from wishlist");
//       } else {
//         await API.post("/saveLater", {
//           id: Date.now().toString(),

//           productId,

//           c_name: product.c_name,

//           c_shop: product.c_shop || "Abhira & Aura",

//           c_collection: product.c_collection || "",

//           c_price: Number(product.c_price || 0),

//           c_img: product.c_img || "",

//           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],

//           qty: 1,
//         });

//         setWishlist(true);

//         toast.success("Added to wishlist ❤️");
//       }
//     } catch (error) {
//       console.log("Wishlist error:", error);

//       toast.error("Unable to update wishlist");
//     }
//   };

//   // =========================================================

//   // CHECK WISHLIST

//   // =========================================================

//   useEffect(() => {
//     const checkWishlist = async () => {
//       if (!product) {
//         return;
//       }

//       try {
//         const response = await API.get("/saveLater");

//         const productId = product.productId || product.id;

//         const exists = response.data.some(
//           (item) => String(item.productId) === String(productId),
//         );

//         setWishlist(exists);
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     checkWishlist();
//   }, [product]);

//   // =========================================================

//   // SHARE

//   // =========================================================

//   const handleShare = async () => {
//     try {
//       if (navigator.share) {
//         await navigator.share({
//           title: product.c_name,

//           text: `Check out ${product.c_name} on Abhira & Aura`,

//           url: window.location.href,
//         });
//       } else {
//         await navigator.clipboard.writeText(window.location.href);

//         toast.success("Product link copied");
//       }
//     } catch (error) {
//       console.log("Share cancelled");
//     }
//   };

//   // =========================================================

//   // CHANGE ADDRESS

//   // =========================================================

//   const handleChangeAddress = () => {
//     navigate("/saved-address", {
//       state: {
//         returnTo: location.pathname,
//       },
//     });
//   };

//   // =========================================================

//   // CHECK WHETHER PRODUCT IS ALREADY IN CART

//   // =========================================================

//   useEffect(() => {
//     const checkCartStatus = async () => {
//       if (!product) {
//         return;
//       }

//       try {
//         const response = await API.get("/cart");
//         const cart = Array.isArray(response.data) ? response.data : [];
//         const productId = product.productId || product.id;

//         const exists = cart.some(
//           (item) => String(item.productId) === String(productId),
//         );

//         setAddedToCart(exists);
//       } catch (error) {
//         console.log("Cart status error:", error);
//       }
//     };

//     checkCartStatus();
//   }, [product]);

//   useEffect(() => {
//     const handleCartUpdated = () => {
//       const checkCart = async () => {
//         if (!product) {
//           return;
//         }

//         try {
//           const response = await API.get("/cart");
//           const cart = Array.isArray(response.data) ? response.data : [];
//           const productId = product.productId || product.id;

//           setAddedToCart(
//             cart.some((item) => String(item.productId) === String(productId)),
//           );
//         } catch (error) {
//           console.log("Cart status update error:", error);
//         }
//       };

//       checkCart();
//     };

//     window.addEventListener("cartUpdated", handleCartUpdated);

//     return () => {
//       window.removeEventListener("cartUpdated", handleCartUpdated);
//     };
//   }, [product]);

//   // =========================================================

//   // LOADING

//   // =========================================================

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white">
//         <div className="text-center">
//           <div className="w-10 h-10 mx-auto mb-3 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
//           <p className="text-sm text-gray-500 dark:text-gray-400">
//             Loading product...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white px-4">
//         <div className="text-center">
//           <p className="text-lg font-semibold">Product not found</p>
//           <button
//             type="button"
//             onClick={() => navigate(-1)}
//             className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white">
//       <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-3 sm:py-5">
//         <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-4 truncate">
//           Home / Jewellery / Artificial Jewellery / Necklaces & Chains /{" "}
//           {product.c_collection || "Necklaces"} / {product.c_name}
//         </div>

//         <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl overflow-hidden shadow-sm">
//           <div className="grid grid-cols-1 lg:grid-cols-[56%_44%]">
//             {/* LEFT: FLIPKART-STYLE IMAGE GRID */}
//             <div className="p-3 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-[#33476b]">
//               <div className="grid grid-cols-2 gap-3 sm:gap-4">
//                 {productImages.slice(0, 4).map((image, index) => (
//                   <button
//                     key={`${image}-${index}`}
//                     type="button"
//                     onClick={() => setActiveImage(index)}
//                     className={`relative aspect-square overflow-hidden rounded-xl bg-[#f7f7f7] dark:bg-[#111827] border ${activeImage === index ? "border-blue-500 ring-1 ring-blue-500" : "border-gray-200 dark:border-[#33476b]"}`}
//                   >
//                     <img
//                       src={image}
//                       alt={product.c_name}
//                       className="w-full h-full object-contain"
//                     />
//                   </button>
//                 ))}
//               </div>
//               {productImages.length > 4 && (
//                 <div className="mt-3 flex gap-2 overflow-x-auto">
//                   {productImages.slice(4).map((image, index) => (
//                     <button
//                       key={`${image}-${index}`}
//                       type="button"
//                       onClick={() => setActiveImage(index + 4)}
//                       className="w-16 h-16 shrink-0 rounded-lg border border-gray-200 dark:border-[#33476b] overflow-hidden"
//                     >
//                       <img
//                         src={image}
//                         alt=""
//                         className="w-full h-full object-contain"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* RIGHT: PRODUCT INFORMATION */}
//             <div className="relative p-4 sm:p-6 lg:p-7">
//               <div className="absolute right-4 top-4 flex gap-2">
//                 <button
//                   type="button"
//                   onClick={handleWishlist}
//                   className={`w-10 h-10 rounded-lg border bg-white dark:bg-[#263653] flex items-center justify-center shadow-sm ${wishlist ? "text-red-500" : "text-gray-600 dark:text-gray-200"}`}
//                 >
//                   <FaHeart />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleShare}
//                   className="w-10 h-10 rounded-lg border border-gray-200 dark:border-[#33476b] bg-white dark:bg-[#263653] flex items-center justify-center shadow-sm text-gray-600 dark:text-gray-200"
//                 >
//                   <FaShareAlt />
//                 </button>
//               </div>

//               <div className="pr-24 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
//                 {product.c_shop || "Abhira & Aura"} <span className="mx-2">•</span>
//                 <span className="text-green-600 font-semibold">
//                   Verified Seller
//                 </span>
//               </div>

//               <h1 className="mt-2 text-lg sm:text-xl font-semibold leading-6">
//                 {product.c_name}
//               </h1>

//               <div className="mt-3 flex items-center gap-2">
//                 <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-2 py-1 text-sm font-bold">
//                   {product.c_rating || 4.5}
//                   <FaStar className="text-[11px]" />
//                 </span>
//                 <span className="text-sm text-gray-500 dark:text-gray-400">
//                   {product.c_reviews || 120} Ratings & Reviews
//                 </span>
//               </div>

//               <div className="mt-4 flex items-center gap-3 flex-wrap">
//                 <span className="text-2xl sm:text-3xl font-bold">
//                   ₹{currentPrice.toLocaleString("en-IN")}
//                 </span>
//                 <span className="text-base sm:text-lg text-gray-500 line-through">
//                   ₹{originalPrice.toLocaleString("en-IN")}
//                 </span>
//                 <span className="text-base font-bold text-green-600">
//                   {discountPercent}% off
//                 </span>
//               </div>

//               <div className="mt-3 inline-flex items-center gap-2 bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 rounded px-2.5 py-1.5 text-sm font-semibold">
//                 <FaTag /> Hot Deal
//               </div>

//               {/* OFFERS */}
//               <div className="mt-4 rounded-xl bg-[#dff2ff] dark:bg-[#173451] p-3">
//                 <div className="flex items-center justify-between mb-2">
//                   <div className="font-bold">
//                     <span className="italic mr-2">WOW DEAL</span>Buy at ₹
//                     {currentPrice.toLocaleString("en-IN")}
//                   </div>
//                   <FaChevronUp />
//                 </div>
//                 <div className="space-y-2">
//                   <div className="bg-white dark:bg-[#1f2e45] rounded-lg p-3 flex items-center justify-between">
//                     <div>
//                       <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
//                         Coupons
//                       </p>
//                       <p className="font-bold">₹60 off</p>
//                       <p className="text-xs text-gray-500 dark:text-gray-400">
//                         Save extra on this order
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       className="text-blue-600 font-bold text-sm"
//                     >
//                       Apply
//                     </button>
//                   </div>
//                   <div className="bg-white dark:bg-[#1f2e45] rounded-lg p-3 flex items-center justify-between">
//                     <div>
//                       <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
//                         SuperCoin Benefit
//                       </p>
//                       <p className="font-bold">₹8 off</p>
//                       <p className="text-xs text-gray-500 dark:text-gray-400">
//                         Save extra using SuperCoins
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       className="text-blue-600 font-bold text-sm"
//                     >
//                       Apply
//                     </button>
//                   </div>
//                   <div className="bg-white dark:bg-[#1f2e45] rounded-lg p-3 flex items-center justify-between">
//                     <div>
//                       <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
//                         Bank offers
//                       </p>
//                       <p className="font-bold">₹16 off</p>
//                       <p className="text-xs text-gray-500 dark:text-gray-400">
//                         Credit Card • Cashback
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       className="text-blue-600 font-bold text-sm"
//                     >
//                       Apply
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-3 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#33476b] p-3">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm font-semibold">
//                     Additional benefits on this purchase
//                   </p>
//                   <FaChevronUp className="text-xs text-gray-500" />
//                 </div>
//                 <div className="mt-2 bg-white dark:bg-[#1f2e45] rounded-lg px-3 py-2 text-sm text-gray-700 dark:text-gray-200">
//                   ⚡ {Math.max(1, Math.round(Number(currentPrice) / 1000))}{" "}
//                   SuperCoins cashback with purchase
//                 </div>
//               </div>

//               {/* DELIVERY */}
//               <div className="mt-5">
//                 <h2 className="text-lg font-semibold mb-3">Delivery details</h2>
//                 {selectedAddress ? (
//                   <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-[#33476b]">
//                     <div className="flex items-center gap-3 px-3 py-2.5 bg-blue-50 dark:bg-blue-500/10">
//                       <FaMapMarkerAlt className="text-blue-600 shrink-0" />
//                       <p className="text-sm flex-1 min-w-0 truncate">
//                         {selectedAddress.fullAddress ||
//                           [
//                             selectedAddress.houseNo,
//                             selectedAddress.area,
//                             selectedAddress.city,
//                             selectedAddress.state,
//                             selectedAddress.pincode,
//                           ]
//                             .filter(Boolean)
//                             .join(", ")}
//                       </p>
//                       <button
//                         type="button"
//                         onClick={handleChangeAddress}
//                         className="text-blue-600 font-semibold text-sm"
//                       >
//                         Change
//                       </button>
//                     </div>
//                     {deliveryLoading ? (
//                       <div className="px-3 py-3 text-sm text-gray-500">
//                         Checking delivery availability...
//                       </div>
//                     ) : deliveryAvailable ? (
//                       <>
//                         <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
//                           <FaTruck className="text-gray-600" />
//                           <strong className="text-sm">
//                             Delivery by {getDeliveryDate()}
//                           </strong>
//                         </div>
//                         <div className="flex items-start gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
//                           <FaStore className="text-gray-600 mt-1" />
//                           <div>
//                             <p className="text-sm font-medium">
//                               Fulfilled by {product.c_shop || "Abhira & Aura"}
//                             </p>
//                             <p className="text-xs text-gray-500 mt-0.5">
//                               Secure packaging and delivery
//                             </p>
//                           </div>
//                         </div>
//                       </>
//                     ) : (
//                       <div className="px-3 py-3 border-t border-red-200 bg-red-50 dark:bg-red-500/10">
//                         <p className="text-sm font-semibold text-red-600">
//                           Delivery not available
//                         </p>
//                         <p className="text-xs text-red-500 mt-1">
//                           {deliveryMessage}
//                         </p>
//                         <button
//                           type="button"
//                           onClick={handleChangeAddress}
//                           className="mt-2 text-blue-600 font-semibold text-sm"
//                         >
//                           Change Address
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 ) : (
//                   <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-500/10 p-3">
//                     <p className="text-sm font-semibold text-red-600">
//                       No delivery address
//                     </p>
//                     <button
//                       type="button"
//                       onClick={handleChangeAddress}
//                       className="mt-2 text-blue-600 font-semibold text-sm"
//                     >
//                       Add address
//                     </button>
//                   </div>
//                 )}
//               </div>

//               <div className="grid grid-cols-2 gap-2 mt-4">
//                 <button
//                   type="button"
//                   onClick={
//                     addedToCart ? () => navigate("/cart") : handleAddToCart
//                   }
//                   disabled={!deliveryAvailable}
//                   className={`h-12 rounded-lg font-bold flex items-center justify-center gap-2 border ${
//                     deliveryAvailable
//                       ? "border-gray-300 dark:border-[#4a5f82] bg-white dark:bg-[#263653] hover:bg-gray-50 dark:hover:bg-[#30415f]"
//                       : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200"
//                   }`}
//                 >
//                   <FaShoppingCart />
//                   {addedToCart ? "Go to cart" : "Add to Cart"}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={handleBuyNow}
//                   disabled={!deliveryAvailable}
//                   className={`h-12 rounded-lg font-bold flex items-center justify-center gap-2 ${
//                     deliveryAvailable
//                       ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
//                       : "bg-gray-200 text-gray-400 cursor-not-allowed"
//                   }`}
//                 >
//                   <FaBolt />
//                   Buy at ₹{currentPrice.toLocaleString("en-IN")}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* HIGHLIGHTS */}
//         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
//           <button
//             type="button"
//             onClick={() => setShowHighlights(!showHighlights)}
//             className="w-full px-5 py-4 flex items-center justify-between text-left"
//           >
//             <div>
//               <h2 className="text-lg font-semibold">Highlights</h2>
//               <p className="text-xs text-gray-500 mt-1">
//                 Important product information
//               </p>
//             </div>
//             {showHighlights ? <FaChevronUp /> : <FaChevronDown />}
//           </button>
//           {showHighlights && (
//             <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//               <div className="rounded-xl bg-blue-50 p-4">
//                 <FaTruck className="text-blue-600" />
//                 <p className="mt-2 font-semibold">Fast Delivery</p>
//                 <p className="text-xs text-gray-500 mt-1">
//                   Delivery based on your pincode.
//                 </p>
//               </div>
//               <div className="rounded-xl bg-green-50 p-4">
//                 <FaUndo className="text-green-600" />
//                 <p className="mt-2 font-semibold">Easy Returns</p>
//                 <p className="text-xs text-gray-500 mt-1">
//                   {product.c_returnDays || 10}-day return option.
//                 </p>
//               </div>
//               <div className="rounded-xl bg-red-50 p-4">
//                 <FaHeart className="text-red-500" />
//                 <p className="mt-2 font-semibold">Wishlist</p>
//                 <p className="text-xs text-gray-500 mt-1">
//                   Save this design for later.
//                 </p>
//               </div>
//               <div className="rounded-xl bg-gray-100 p-4">
//                 <FaShieldAlt className="text-blue-600" />
//                 <p className="mt-2 font-semibold">Secure Shopping</p>
//                 <p className="text-xs text-gray-500 mt-1">
//                   Safe and simple shopping experience.
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* ALL DETAILS */}
//         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
//           <button
//             type="button"
//             onClick={() => setShowAllDetails(!showAllDetails)}
//             className="w-full px-5 py-4 flex items-center justify-between text-left"
//           >
//             <div>
//               <h2 className="text-lg font-semibold">All details</h2>
//             </div>
//             <span className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
//               {showAllDetails ? <FaChevronUp /> : <FaChevronDown />}
//             </span>
//           </button>

//           {showAllDetails && (
//             <div className="px-5 pb-5">
//               <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-[#33476b] pb-3">
//                 {["Specifications", "Description", "Manufacturer info"].map(
//                   (tab) => (
//                     <button
//                       key={tab}
//                       type="button"
//                       onClick={() => setActiveDetailTab(tab)}
//                       className={`px-3 py-2 rounded-lg text-sm border transition ${
//                         activeDetailTab === tab
//                           ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white font-semibold"
//                           : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-[#1f2e45] dark:text-gray-300 dark:border-[#33476b]"
//                       }`}
//                     >
//                       {tab}
//                     </button>
//                   ),
//                 )}
//               </div>

//               <div className="pt-5">
//                 {activeDetailTab === "Specifications" && (
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                       <p className="text-xs text-gray-500">Product Name</p>
//                       <p className="mt-1 font-semibold">{product.c_name}</p>
//                     </div>
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                       <p className="text-xs text-gray-500">Shop</p>
//                       <p className="mt-1 font-semibold">
//                         {product.c_shop || "Abhira & Aura"}
//                       </p>
//                     </div>
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                       <p className="text-xs text-gray-500">Collection</p>
//                       <p className="mt-1 font-semibold">
//                         {product.c_collection || "recently"}
//                       </p>
//                     </div>
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                       <p className="text-xs text-gray-500">Price</p>
//                       <p className="mt-1 font-semibold">
//                         ₹{currentPrice.toLocaleString("en-IN")}
//                       </p>
//                     </div>
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                       <p className="text-xs text-gray-500">Rating</p>
//                       <p className="mt-1 font-semibold">
//                         {product.c_rating || 4.5} ★
//                       </p>
//                     </div>
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                       <p className="text-xs text-gray-500">Reviews</p>
//                       <p className="mt-1 font-semibold">
//                         {product.c_reviews || 120}
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 {activeDetailTab === "Description" && (
//                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                     <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
//                       {product.c_description ||
//                         product.description ||
//                         "This product is available from the selected seller. Product details and specifications are shown above."}
//                     </p>
//                   </div>
//                 )}

//                 {activeDetailTab === "Manufacturer info" && (
//                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                     <p className="text-xs text-gray-500">
//                       Manufacturer / Seller
//                     </p>
//                     <p className="mt-1 font-semibold">
//                       {product.c_manufacturer ||
//                         product.manufacturer ||
//                         product.c_shop ||
//                         "Abhira & Aura"}
//                     </p>
//                     <p className="mt-3 text-sm text-gray-500">
//                       Seller information provided by the product database.
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* RETURN / SHOPPING / SECURE - BETWEEN ALL DETAILS AND REVIEWS */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
//           <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4 text-center bg-white dark:bg-[#172033]">
//             <FaUndo className="mx-auto text-blue-600 dark:text-blue-400 text-lg" />
//             <p className="mt-2 text-sm font-semibold">Return</p>
//             <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//               {product.c_returnDays || 10}-Day Return
//             </p>
//           </div>

//           <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4 text-center bg-white dark:bg-[#172033]">
//             <FaShoppingCart className="mx-auto text-blue-600 dark:text-blue-400 text-lg" />
//             <p className="mt-2 text-sm font-semibold">Shopping</p>
//             <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//               Easy Shopping
//             </p>
//           </div>

//           <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4 text-center bg-white dark:bg-[#172033]">
//             <FaShieldAlt className="mx-auto text-blue-600 dark:text-blue-400 text-lg" />
//             <p className="mt-2 text-sm font-semibold">Secure</p>
//             <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//               Secure Shopping
//             </p>
//           </div>
//         </div>

//         {/* RATINGS */}
//         <div className="mt-5 mb-10 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
//           <button
//             type="button"
//             onClick={() => setShowReviews(!showReviews)}
//             className="w-full px-5 py-4 flex items-center justify-between text-left"
//           >
//             <div>
//               <h2 className="text-lg font-semibold">Ratings and Reviews</h2>
//               <p className="text-xs text-gray-500 mt-1">
//                 Verified buyer feedback
//               </p>
//             </div>
//             {showReviews ? <FaChevronUp /> : <FaChevronDown />}
//           </button>
//           {showReviews && (
//             <div className="px-5 pb-5">
//               <div className="flex items-center gap-4">
//                 <span className="bg-green-600 text-white px-3 py-2 rounded-md font-bold flex items-center gap-1">
//                   {product.c_rating || 4.5}
//                   <FaStar />
//                 </span>
//                 <div>
//                   <p className="font-semibold">Good</p>
//                   <p className="text-sm text-gray-500">
//                     Based on {product.c_reviews || 120} ratings by verified
//                     buyers
//                   </p>
//                 </div>
//               </div>
//               <div className="flex flex-wrap gap-2 mt-4">
//                 <span className="px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
//                   Quality
//                 </span>
//                 <span className="px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
//                   Value for money
//                 </span>
//                 <span className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">
//                   Verified purchase
//                 </span>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;

// import React, { useContext, useEffect, useMemo, useState } from "react";

// import { Link, useSearchParams } from "react-router-dom";

// import {
//   FaSearch,
//   FaStar,
//   FaChevronRight,
//   FaEdit,
//   FaTrash,
// } from "react-icons/fa";

// import { API } from "../api";

// import toast from "react-hot-toast";

// import { Auth } from "../context/AuthContext";

// // ============================================================

// // NORMALIZE TEXT

// // ============================================================

// const normalizeText = (value) => {
//   return String(value || "")
//     .toLowerCase()

//     .normalize("NFKD")

//     .replace(/[\u0300-\u036f]/g, "")

//     .replace(/[^\w\s₹]/g, " ")

//     .replace(/\s+/g, " ")

//     .trim();
// };

// // ============================================================

// // SEARCH ALIASES

// // ============================================================

// const getSearchAliases = (query) => {
//   const value = normalizeText(query);

//   const aliases = new Set();

//   if (!value) {
//     return [];
//   }

//   aliases.add(value);

//   // Jewellery / Jewelry

//   if (value.includes("jewellery") || value.includes("jewelry")) {
//     aliases.add("jewellery");

//     aliases.add("jewelry");
//   }

//   // Earrings

//   if (
//     value.includes("earring") ||
//     value.includes("earings") ||
//     value.includes("earing") ||
//     value.includes("earling")
//   ) {
//     aliases.add("earring");

//     aliases.add("earrings");

//     aliases.add("earing");

//     aliases.add("earings");

//     aliases.add("earling");
//   }

//   // Necklace

//   if (value.includes("necklace")) {
//     aliases.add("necklace");

//     aliases.add("necklaces");
//   }

//   // Bracelet

//   if (value.includes("bracelet")) {
//     aliases.add("bracelet");

//     aliases.add("bracelets");
//   }

//   // Ring

//   if (value === "ring" || value.includes(" ring")) {
//     aliases.add("ring");

//     aliases.add("rings");
//   }

//   // Gift

//   if (value.includes("gift")) {
//     aliases.add("gift");

//     aliases.add("gifts");
//   }

//   // Flower

//   if (value.includes("flower")) {
//     aliases.add("flower");

//     aliases.add("flowers");
//   }

//   // Handmade

//   if (value.includes("handmade")) {
//     aliases.add("handmade");
//   }

//   return Array.from(aliases);
// };

// // ============================================================

// // PRODUCT SEARCH

// // ============================================================

// const productMatchesSearch = (product, searchQuery) => {
//   const query = normalizeText(searchQuery);

//   if (!query) {
//     return true;
//   }

//   const aliases = getSearchAliases(query);

//   const tagText = Array.isArray(product?.c_tags)
//     ? product.c_tags.join(" ")
//     : String(product?.c_tags || "");

//   const searchableText = normalizeText(
//     [
//       product?.c_name,

//       product?.c_shop,

//       product?.c_category,

//       product?.c_subCategory,

//       product?.c_collection,

//       product?.c_description,

//       tagText,
//     ].join(" "),
//   );

//   // Exact phrase

//   if (searchableText.includes(query)) {
//     return true;
//   }

//   // Alias

//   for (const alias of aliases) {
//     if (searchableText.includes(normalizeText(alias))) {
//       return true;
//     }
//   }

//   // Multiple words

//   const words = query.split(/\s+/).filter(Boolean);

//   if (words.length > 1) {
//     return words.every((word) => searchableText.includes(word));
//   }

//   // Prefix search

//   const searchableWords = searchableText.split(/\s+/);

//   if (words.length === 1 && words[0].length >= 1) {
//     const word = words[0];

//     if (searchableWords.some((item) => item.startsWith(word))) {
//       return true;
//     }
//   }

//   return false;
// };

// // ============================================================

// // CATEGORY DATA

// // ============================================================

// const categories = [
//   {
//     name: "💎 Artificial Jewellery",

//     value: "Artificial Jewellery",
//   },

//   {
//     name: "🎁 Handmade Gifts",

//     value: "Handmade Gifts",
//   },

//   {
//     name: "🏠 Handmade Home Decor",

//     value: "Handmade Home Decor",
//   },

//   {
//     name: "💄 Women's Beauty & Accessories",

//     value: "Women's Beauty & Accessories",
//   },

//   {
//     name: "🧿 Traditional / Ethnic Collection",

//     value: "Traditional / Ethnic Collection",
//   },

//   {
//     name: "🌸 Floral Collection",

//     value: "Floral Collection",
//   },

//   {
//     name: "🏷️ Discount / Special Offer",

//     value: "Discount / Special Offer",
//   },

//   {
//     name: "🧵 Handmade Craft Collection",

//     value: "Handmade Craft Collection",
//   },

//   {
//     name: "💝 Valentine's / Love Collection",

//     value: "Valentine's / Love Collection",
//   },

//   {
//     name: "✨ New Arrivals",

//     value: "New Arrivals",
//   },
// ];

// // ============================================================

// // CATEGORY MATCH

// // ============================================================

// const productMatchesCategory = (product, selectedCategory) => {
//   if (!selectedCategory) {
//     return true;
//   }

//   const category = normalizeText(selectedCategory);

//   const productCategory = normalizeText(product?.c_category);

//   const productSubCategory = normalizeText(product?.c_subCategory);

//   const productCollection = normalizeText(product?.c_collection);

//   const productTags = Array.isArray(product?.c_tags)
//     ? normalizeText(product.c_tags.join(" "))
//     : normalizeText(product?.c_tags);

//   // Artificial Jewellery

//   if (category === "artificial jewellery") {
//     return (
//       productCategory.includes("jewellery") ||
//       productCategory.includes("jewelry") ||
//       productSubCategory.includes("jewellery") ||
//       productSubCategory.includes("jewelry") ||
//       productTags.includes("jewellery") ||
//       productTags.includes("jewelry")
//     );
//   }

//   // Handmade Gifts

//   if (category === "handmade gifts") {
//     return (
//       productCategory.includes("handmade gifts") ||
//       productSubCategory.includes("handmade gifts") ||
//       productCategory.includes("gift") ||
//       productSubCategory.includes("gift") ||
//       productTags.includes("gift")
//     );
//   }

//   // Home Decor

//   if (category === "handmade home decor") {
//     return (
//       productCategory.includes("home decor") ||
//       productSubCategory.includes("home decor") ||
//       productCategory.includes("decor") ||
//       productSubCategory.includes("decor") ||
//       productTags.includes("decor")
//     );
//   }

//   // Women's Beauty

//   if (category === "women's beauty accessories") {
//     return (
//       productCategory.includes("beauty") ||
//       productCategory.includes("accessories") ||
//       productSubCategory.includes("beauty") ||
//       productSubCategory.includes("accessories") ||
//       productTags.includes("makeup") ||
//       productTags.includes("hair") ||
//       productTags.includes("women")
//     );
//   }

//   // Traditional

//   if (category === "traditional / ethnic collection") {
//     return (
//       productCategory.includes("traditional") ||
//       productCategory.includes("ethnic") ||
//       productSubCategory.includes("traditional") ||
//       productSubCategory.includes("ethnic") ||
//       productTags.includes("ethnic") ||
//       productTags.includes("traditional") ||
//       productTags.includes("jhumka") ||
//       productTags.includes("kundan")
//     );
//   }

//   // Floral

//   if (category === "floral collection") {
//     return (
//       productCategory.includes("floral") ||
//       productSubCategory.includes("floral") ||
//       productTags.includes("floral") ||
//       productTags.includes("flower")
//     );
//   }

//   // Discount

//   if (category === "discount / special offer") {
//     const price = Number(product?.c_price || 0);

//     return (
//       price <= 999 ||
//       productCategory.includes("discount") ||
//       productCategory.includes("offer") ||
//       productTags.includes("offer") ||
//       productTags.includes("deal") ||
//       productTags.includes("sale")
//     );
//   }

//   // Handmade Craft

//   if (category === "handmade craft collection") {
//     return (
//       productCategory.includes("craft") ||
//       productCategory.includes("handmade") ||
//       productSubCategory.includes("craft") ||
//       productSubCategory.includes("handmade") ||
//       productTags.includes("craft") ||
//       productTags.includes("crochet") ||
//       productTags.includes("embroidery")
//     );
//   }

//   // Valentine's

//   if (category === "valentine's / love collection") {
//     return (
//       productCategory.includes("valentine") ||
//       productCategory.includes("love") ||
//       productSubCategory.includes("valentine") ||
//       productSubCategory.includes("love") ||
//       productTags.includes("valentine") ||
//       productTags.includes("love") ||
//       productTags.includes("heart")
//     );
//   }

//   // New Arrivals

//   if (category === "new arrivals") {
//     return (
//       productCategory.includes("new") ||
//       productSubCategory.includes("new") ||
//       productCollection.includes("new") ||
//       productTags.includes("new") ||
//       productTags.includes("new arrival") ||
//       productTags.includes("latest")
//     );
//   }

//   return (
//     productCategory.includes(category) || productSubCategory.includes(category)
//   );
// };

// // ============================================================

// // IMAGE FALLBACK

// // ============================================================

// const FALLBACK_IMAGE =
//   "https\://placehold.co/700x700/e5e7eb/6b7280?text=Hoop%26Heart";

// // ============================================================

// // GET PRODUCT IMAGE

// // ============================================================

// const getProductImage = (product) => {
//   if (
//     product?.c_img &&
//     typeof product.c_img === "string" &&
//     product.c_img.trim()
//   ) {
//     return product.c_img;
//   }

//   if (Array.isArray(product?.c_imgs) && product.c_imgs.length > 0) {
//     return product.c_imgs[0];
//   }

//   if (Array.isArray(product?.images) && product.images.length > 0) {
//     return product.images[0];
//   }

//   return FALLBACK_IMAGE;
// };

// // ============================================================

// // NORMALIZE PRODUCT

// // ============================================================

// const normalizeProduct = (product, source = "database") => {
//   const normalized = {
//     ...product,

//     id: product?.id ?? `hh-${Date.now()}-${Math.random()}`,

//     c_name: product?.c_name || "Abhira & Aura Product",

//     c_shop: product?.c_shop || "Abhira & Aura",

//     c_collection: product?.c_collection || "this month",

//     c_price: Number(product?.c_price || 0),

//     c_mrp: Number(product?.c_mrp || product?.c_price || 0),

//     c_rating: Number(product?.c_rating || 4.5),

//     c_reviews: Number(product?.c_reviews || 0),

//     c_img: getProductImage(product),

//     c_imgs:
//       Array.isArray(product?.c_imgs) && product.c_imgs.length > 0
//         ? product.c_imgs
//         : [getProductImage(product)],

//     c_category: product?.c_category || "",

//     c_subCategory: product?.c_subCategory || "",

//     c_tags: Array.isArray(product?.c_tags)
//       ? product.c_tags
//       : product?.c_tags
//         ? [product.c_tags]
//         : [],

//     c_description: product?.c_description || "",

//     _source: source,
//   };

//   return normalized;
// };

// // ============================================================

// // COURSE LIST

// // ============================================================

// const PRODUCTS_PER_PAGE = 16;

// const CourseList = () => {
//   const { user } = useContext(Auth);

//   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

//   const [products, setProducts] = useState([]);

//   const [loading, setLoading] = useState(true);

//   const [searchParams, setSearchParams] = useSearchParams();

//   // ==========================================================

//   // LIVE SEARCH STATE

//   // ==========================================================

//   const [liveSearch, setLiveSearch] = useState(() => {
//     const initialParams = new URLSearchParams(window.location.search);

//     return initialParams.get("search") || "";
//   });

//   // ==========================================================

//   // URL CATEGORY

//   // ==========================================================

//   const selectedCategory = searchParams.get("category") || "";

//   const [currentPage, setCurrentPage] = useState(1);

//   // ==========================================================

//   // LIVE SEARCH EVENT

//   // ==========================================================

//   useEffect(() => {
//     const handleLiveSearch = (event) => {
//       setLiveSearch(event.detail ?? "");
//     };

//     window.addEventListener("hoopHeartSearch", handleLiveSearch);

//     return () => {
//       window.removeEventListener("hoopHeartSearch", handleLiveSearch);
//     };
//   }, []);

//   // ==========================================================

//   // BROWSER BACK / FORWARD

//   // ==========================================================

//   useEffect(() => {
//     const handlePopState = () => {
//       const params = new URLSearchParams(window.location.search);

//       setLiveSearch(params.get("search") || "");
//     };

//     window.addEventListener("popstate", handlePopState);

//     return () => {
//       window.removeEventListener("popstate", handlePopState);
//     };
//   }, []);

//   const searchQuery = liveSearch;

//   // ==========================================================

//   // LOAD PRODUCTS

//   // ==========================================================

//   useEffect(() => {
//     let active = true;

//     const loadProducts = async () => {
//       try {
//         setLoading(true);

//         // ----------------------------------------------------

//         // EXISTING DATABASE PRODUCTS

//         // ----------------------------------------------------

//         let databaseProducts = [];

//         try {
//           const response = await API.get("/course");

//           databaseProducts = Array.isArray(response.data)
//             ? response.data.map((product) =>
//                 normalizeProduct(product, "database"),
//               )
//             : [];
//         } catch (error) {
//           console.error("Database products loading error:", error);
//         }

//         // ----------------------------------------------------

//         // NEW 500 PRODUCTS

//         // ----------------------------------------------------

//         let extraProducts = [];

//         try {
//           const response = await fetch("/All_Products_500.json", {
//             cache: "no-store",
//           });

//           if (!response.ok) {
//             throw new Error(`500 product file returned ${response.status}`);
//           }

//           const json = await response.json();

//           extraProducts = Array.isArray(json)
//             ? json.map((product) => normalizeProduct(product, "extra"))
//             : [];

//           console.log("500 product file loaded:", extraProducts.length);
//         } catch (error) {
//           console.error("All_Products_500.json loading error:", error);
//         }

//         // ----------------------------------------------------

//         // COMBINE

//         // ----------------------------------------------------

//         const mergedProducts = [...databaseProducts, ...extraProducts];

//         // ----------------------------------------------------

//         // REMOVE DUPLICATE IDS

//         // ----------------------------------------------------

//         const uniqueProducts = Array.from(
//           new Map(
//             mergedProducts.map((product) => [String(product.id), product]),
//           ).values(),
//         );

//         console.log("Existing products:", databaseProducts.length);

//         console.log("New products:", extraProducts.length);

//         console.log("Total products:", uniqueProducts.length);

//         if (active) {
//           setProducts(uniqueProducts);
//         }
//       } catch (error) {
//         console.error("Product loading error:", error);

//         if (active) {
//           setProducts([]);
//         }
//       } finally {
//         if (active) {
//           setLoading(false);
//         }
//       }
//     };

//     loadProducts();

//     return () => {
//       active = false;
//     };
//   }, []);

//   // ==========================================================

//   // FILTER PRODUCTS

//   // ==========================================================

//   const filteredProducts = useMemo(() => {
//     let result = [...products];

//     // ------------------------------------------------------

//     // CATEGORY

//     // ------------------------------------------------------

//     if (selectedCategory) {
//       result = result.filter((product) =>
//         productMatchesCategory(product, selectedCategory),
//       );
//     }

//     // ------------------------------------------------------

//     // SEARCH

//     // ------------------------------------------------------

//     if (searchQuery.trim()) {
//       result = result.filter((product) =>
//         productMatchesSearch(product, searchQuery),
//       );
//     }

//     return result;
//   }, [products, searchQuery, selectedCategory]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
//   );

//   const paginatedProducts = filteredProducts.slice(
//     (currentPage - 1) * PRODUCTS_PER_PAGE,
//     currentPage * PRODUCTS_PER_PAGE,
//   );

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchQuery, selectedCategory]);

//   useEffect(() => {
//     if (currentPage > totalPages) setCurrentPage(totalPages);
//   }, [currentPage, totalPages]);

//   const getPageNumbers = () => {
//     const maxVisible = 5;
//     if (totalPages <= maxVisible)
//       return Array.from({ length: totalPages }, (_, i) => i + 1);
//     let start = Math.max(1, currentPage - 2);
//     let end = Math.min(totalPages, start + maxVisible - 1);
//     if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
//     return Array.from({ length: end - start + 1 }, (_, i) => start + i);
//   };

//   // ==========================================================

//   // CATEGORY CLICK

//   // ==========================================================

//   const handleCategoryClick = (category) => {
//     const params = new URLSearchParams();

//     params.set("category", category);

//     if (searchQuery.trim()) {
//       params.set("search", searchQuery.trim());
//     }

//     setSearchParams(params, {
//       replace: true,
//     });
//   };

//   // ==========================================================

//   // CLEAR CATEGORY

//   // ==========================================================

//   const clearCategory = () => {
//     const params = new URLSearchParams();

//     if (searchQuery.trim()) {
//       params.set("search", searchQuery.trim());
//     }

//     setSearchParams(params, {
//       replace: true,
//     });
//   };

//   // ==========================================================

//   // ADMIN DELETE PRODUCT

//   // ==========================================================

//   const handleDeleteProduct = async (product) => {
//     if (!isAdmin || product?._source !== "database") {
//       return;
//     }

//     const confirmed = window.confirm(
//       `Delete "${product?.c_name || "this product"}"? This action cannot be undone.`,
//     );

//     if (!confirmed) {
//       return;
//     }

//     try {
//       await API.delete(`/course/${product.id}`);

//       setProducts((current) =>
//         current.filter((item) => String(item.id) !== String(product.id)),
//       );

//       window.dispatchEvent(new Event("courseUpdated"));

//       toast.success("Product deleted successfully");
//     } catch (error) {
//       console.error("Delete product error:", error);

//       toast.error("Unable to delete product");
//     }
//   };

//   // ==========================================================

//   // IMAGE ERROR HANDLER

//   // ==========================================================

//   const handleImageError = (event) => {
//     if (event.currentTarget.src === FALLBACK_IMAGE) {
//       return;
//     }

//     event.currentTarget.onerror = null;

//     event.currentTarget.src = FALLBACK_IMAGE;
//   };

//   // ==========================================================

//   // SCROLL TOP

//   // ==========================================================

//   const openProduct = () => {
//     sessionStorage.setItem("hoopHeartDesignScrollY", String(window.scrollY));
//     sessionStorage.setItem("hoopHeartDesignPage", String(currentPage));
//   };

//   // ==========================================================

//   // RENDER

//   // ==========================================================

//   return (
//     <main className="min-h-screen bg-[#f6f7fb] dark:bg-[#080d18] text-slate-900 dark:text-white transition-colors duration-300">
//       {/* HERO */}
//       <section className="relative overflow-hidden border-b border-slate-200 dark:border-[#243553] bg-gradient-to-br from-white via-blue-50 to-indigo-50 dark:from-[#111b30] dark:via-[#14213a] dark:to-[#101a2e]">
//         <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl" />
//         <div className="absolute -bottom-20 left-1/4 h-44 w-44 rounded-full bg-purple-500/10 blur-3xl" />

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
//           <div className="max-w-4xl">
//             <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 dark:border-blue-400/20 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-emerald-500" />
//               Abhira & Aura Collection
//             </div>

//             <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[3.25rem] leading-tight font-black tracking-tight">
//               Find something{" "}
//               <span className="text-blue-600 dark:text-blue-400">special</span>{" "}
//               today.
//             </h1>

//             <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-7">
//               Discover jewellery, handmade gifts, home décor and beautiful
//               collections made to stand out.
//             </p>

//             {searchQuery.trim() && (
//               <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-3 py-2 text-sm font-semibold shadow-lg shadow-blue-600/20">
//                 <FaSearch className="text-xs" />
//                 Results for “{searchQuery}”
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* CATEGORY BAR */}

//       <div className="sticky top-0 z-30 border-b border-slate-200 dark:border-[#263957] bg-white/95 dark:bg-[#111a2b]/95 backdrop-blur-md">
//         <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
//           <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap py-3 scrollbar-hide">
//             <button
//               type="button"
//               onClick={clearCategory}
//               className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
//                 !selectedCategory
//                   ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
//                   : "bg-slate-100 dark:bg-[#243552] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#304568]"
//               }`}
//             >
//               All Products
//             </button>

//             {categories.map((category) => (
//               <button
//                 key={category.value}
//                 type="button"
//                 onClick={() => handleCategoryClick(category.value)}
//                 className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
//                   selectedCategory === category.value
//                     ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-[1.02]"
//                     : "bg-slate-100 dark:bg-[#243552] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#304568]"
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
//         {/* LOADING */}

//         {loading && (
//           <div className="min-h-[420px] flex flex-col items-center justify-center rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d]">
//             <div className="h-12 w-12 rounded-full border-4 border-blue-600/20 border-t-blue-600 animate-spin" />

//             <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
//               Preparing your collection...
//             </p>
//           </div>
//         )}

//         {/* EMPTY */}

//         {!loading && filteredProducts.length === 0 && (
//           <div className="min-h-[400px] flex flex-col items-center justify-center text-center rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] px-5 shadow-sm">
//             <div className="h-16 w-16 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//               <FaSearch className="text-blue-600 dark:text-blue-400 text-2xl" />
//             </div>

//             <h2 className="mt-5 text-xl font-black">No products found</h2>

//             <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
//               {searchQuery.trim()
//                 ? `We couldn't find anything matching “${searchQuery}”.`
//                 : "There are no products in this category yet."}
//             </p>

//             {(searchQuery || selectedCategory) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setLiveSearch("");

//                   setSearchParams({}, { replace: true });

//                   window.history.replaceState({}, "", "/designs");

//                   window.dispatchEvent(
//                     new CustomEvent("hoopHeartSearch", { detail: "" }),
//                   );
//                 }}
//                 className="mt-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-sm font-bold shadow-lg shadow-blue-600/20"
//               >
//                 View All Products
//               </button>
//             )}
//           </div>
//         )}

//         {/* PRODUCT SUMMARY */}

//         {!loading && filteredProducts.length > 0 && (
//           <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
//             <div>
//               <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
//                 Abhira & Aura Catalogue
//               </p>
//               <h2 className="mt-1 text-xl sm:text-2xl font-black tracking-tight">
//                 {selectedCategory || "All Products"}
//               </h2>
//             </div>

//             <div className="inline-flex self-start sm:self-auto items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-emerald-500" />
//               {filteredProducts.length} products
//             </div>
//           </div>
//         )}

//         {/* PRODUCT GRID */}

//         {!loading && filteredProducts.length > 0 && (
//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
//             {paginatedProducts.map((product) => {
//               const price = Number(product?.c_price || 0);

//               const mrp = Number(product?.c_mrp || product?.c_price || 0);

//               const rating = Number(product?.c_rating || 4.5);

//               const reviews = Number(product?.c_reviews || 0);

//               const image = getProductImage(product);

//               const discount =
//                 mrp > price && mrp > 0
//                   ? Math.round(((mrp - price) / mrp) * 100)
//                   : 0;

//               return (
//                 <div
//                   key={String(product.id)}
//                   className="group relative rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] p-2 shadow-sm hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
//                 >
//                   <Link
//                     to={`/details/${product.id}`}
//                     state={{ product }}
//                     onClick={openProduct}
//                     className="block overflow-hidden rounded-2xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#17233a] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
//                   >
//                     <div className="relative aspect-square bg-slate-50 dark:bg-[#202e47] overflow-hidden">
//                       <img
//                         src={image}
//                         alt={product?.c_name || "Product"}
//                         className="w-full h-full object-contain p-1 group-hover:scale-110 transition-transform duration-500"
//                         loading="lazy"
//                         onError={handleImageError}
//                       />

//                       {discount > 0 && (
//                         <span className="absolute top-3 left-3 rounded-full bg-emerald-500 text-white px-2.5 py-1 text-[10px] sm:text-xs font-black shadow-lg">
//                           {discount}% OFF
//                         </span>
//                       )}

//                       {product?.c_category && (
//                         <span className="absolute bottom-3 left-3 max-w-[75%] truncate rounded-full bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 text-[9px] font-semibold">
//                           {product.c_category}
//                         </span>
//                       )}
//                     </div>

//                     <div className="p-3.5">
//                       <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
//                         {product?.c_shop || "Abhira & Aura"}
//                       </p>

//                       <h3 className="mt-1 text-sm sm:text-base font-bold leading-5 text-slate-900 dark:text-white line-clamp-2 min-h-[40px]">
//                         {product?.c_name || "Product"}
//                       </h3>

//                       <div className="mt-2.5 flex items-center gap-2">
//                         <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500 text-white px-1.5 py-1 text-[11px] font-black">
//                           {rating.toFixed(1)} <FaStar className="text-[8px]" />
//                         </span>

//                         <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
//                           {reviews} reviews
//                         </span>
//                       </div>

//                       <div className="mt-3 flex items-end justify-between gap-2">
//                         <div className="min-w-0">
//                           <div className="flex items-center gap-2 flex-wrap">
//                             <span className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
//                               ₹{price.toLocaleString("en-IN")}
//                             </span>

//                             {mrp > price && (
//                               <span className="text-xs text-slate-400 line-through">
//                                 ₹{mrp.toLocaleString("en-IN")}
//                               </span>
//                             )}
//                           </div>
//                         </div>

//                         <span className="h-8 w-8 shrink-0 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
//                           <FaChevronRight className="text-xs" />
//                         </span>
//                       </div>
//                     </div>
//                   </Link>

//                   {isAdmin && product?._source === "database" && (
//                     <div className="mt-2 grid grid-cols-2 gap-2 px-0.5 pb-0.5">
//                       <Link
//                         to={`/update/${product.id}`}
//                         onClick={(event) => event.stopPropagation()}
//                         className="inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20 transition"
//                       >
//                         <FaEdit />
//                         Update
//                       </Link>

//                       <button
//                         type="button"
//                         onClick={(event) => {
//                           event.preventDefault();

//                           event.stopPropagation();

//                           handleDeleteProduct(product);
//                         }}
//                         className="inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-red-50 text-red-600 border border-red-100 text-xs font-bold hover:bg-red-100 dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/20 transition"
//                       >
//                         <FaTrash />
//                         Delete
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         )}

//         {/* PAGINATION */}
//         {!loading && filteredProducts.length > 0 && totalPages > 1 && (
//           <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] px-4 py-4 shadow-sm">
//             <div className="text-sm text-slate-500 dark:text-slate-400">
//               Showing{" "}
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}
//               </span>
//               –
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {Math.min(
//                   currentPage * PRODUCTS_PER_PAGE,
//                   filteredProducts.length,
//                 )}
//               </span>{" "}
//               of{" "}
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {filteredProducts.length}
//               </span>{" "}
//               products
//             </div>
//             <div className="flex items-center gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
//                 disabled={currentPage === 1}
//                 className="h-9 px-3 rounded-xl border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-50 dark:hover:bg-[#243552] transition"
//               >
//                 Previous
//               </button>
//               {getPageNumbers().map((page) => (
//                 <button
//                   key={page}
//                   type="button"
//                   onClick={() => setCurrentPage(page)}
//                   className={`h-9 min-w-9 px-2 rounded-xl text-sm font-bold transition ${currentPage === page ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#243552]"}`}
//                 >
//                   {page}
//                 </button>
//               ))}
//               <button
//                 type="button"
//                 onClick={() =>
//                   setCurrentPage((page) => Math.min(totalPages, page + 1))
//                 }
//                 disabled={currentPage === totalPages}
//                 className="h-9 px-3 rounded-xl border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-50 dark:hover:bg-[#243552] transition"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// };

// export default CourseList;

// import React, { useContext, useEffect, useMemo, useState } from "react";

// import { Link, useSearchParams } from "react-router-dom";

// import {
//   FaSearch,
//   FaStar,
//   FaChevronRight,
//   FaEdit,
//   FaTrash,
//   FaHeart,
// } from "react-icons/fa";

// import { API } from "../api";

// import toast from "react-hot-toast";

// import { Auth } from "../context/AuthContext";

// // ============================================================

// // NORMALIZE TEXT

// // ============================================================

// const normalizeText = (value) => {
//   return String(value || "")
//     .toLowerCase()

//     .normalize("NFKD")

//     .replace(/[\u0300-\u036f]/g, "")

//     .replace(/[^\w\s₹]/g, " ")

//     .replace(/\s+/g, " ")

//     .trim();
// };

// // ============================================================

// // SEARCH ALIASES

// // ============================================================

// const getSearchAliases = (query) => {
//   const value = normalizeText(query);

//   const aliases = new Set();

//   if (!value) {
//     return [];
//   }

//   aliases.add(value);

//   // Jewellery / Jewelry

//   if (value.includes("jewellery") || value.includes("jewelry")) {
//     aliases.add("jewellery");

//     aliases.add("jewelry");
//   }

//   // Earrings

//   if (
//     value.includes("earring") ||
//     value.includes("earings") ||
//     value.includes("earing") ||
//     value.includes("earling")
//   ) {
//     aliases.add("earring");

//     aliases.add("earrings");

//     aliases.add("earing");

//     aliases.add("earings");

//     aliases.add("earling");
//   }

//   // Necklace

//   if (value.includes("necklace")) {
//     aliases.add("necklace");

//     aliases.add("necklaces");
//   }

//   // Bracelet

//   if (value.includes("bracelet")) {
//     aliases.add("bracelet");

//     aliases.add("bracelets");
//   }

//   // Ring

//   if (value === "ring" || value.includes(" ring")) {
//     aliases.add("ring");

//     aliases.add("rings");
//   }

//   // Gift

//   if (value.includes("gift")) {
//     aliases.add("gift");

//     aliases.add("gifts");
//   }

//   // Flower

//   if (value.includes("flower")) {
//     aliases.add("flower");

//     aliases.add("flowers");
//   }

//   // Handmade

//   if (value.includes("handmade")) {
//     aliases.add("handmade");
//   }

//   return Array.from(aliases);
// };

// // ============================================================

// // PRODUCT SEARCH

// // ============================================================

// const productMatchesSearch = (product, searchQuery) => {
//   const query = normalizeText(searchQuery);

//   if (!query) {
//     return true;
//   }

//   const aliases = getSearchAliases(query);

//   const tagText = Array.isArray(product?.c_tags)
//     ? product.c_tags.join(" ")
//     : String(product?.c_tags || "");

//   const searchableText = normalizeText(
//     [
//       product?.c_name,

//       product?.c_shop,

//       product?.c_category,

//       product?.c_subCategory,

//       product?.c_collection,

//       product?.c_description,

//       tagText,
//     ].join(" "),
//   );

//   // Exact phrase

//   if (searchableText.includes(query)) {
//     return true;
//   }

//   // Alias

//   for (const alias of aliases) {
//     if (searchableText.includes(normalizeText(alias))) {
//       return true;
//     }
//   }

//   // Multiple words

//   const words = query.split(/\s+/).filter(Boolean);

//   if (words.length > 1) {
//     return words.every((word) => searchableText.includes(word));
//   }

//   // Prefix search

//   const searchableWords = searchableText.split(/\s+/);

//   if (words.length === 1 && words[0].length >= 1) {
//     const word = words[0];

//     if (searchableWords.some((item) => item.startsWith(word))) {
//       return true;
//     }
//   }

//   return false;
// };

// // ============================================================

// // CATEGORY DATA

// // ============================================================

// const categories = [
//   {
//     name: "💎 Artificial Jewellery",

//     value: "Artificial Jewellery",
//   },

//   {
//     name: "🎁 Handmade Gifts",

//     value: "Handmade Gifts",
//   },

//   {
//     name: "🏠 Handmade Home Decor",

//     value: "Handmade Home Decor",
//   },

//   {
//     name: "💄 Women's Beauty & Accessories",

//     value: "Women's Beauty & Accessories",
//   },

//   {
//     name: "🧿 Traditional / Ethnic Collection",

//     value: "Traditional / Ethnic Collection",
//   },

//   {
//     name: "🌸 Floral Collection",

//     value: "Floral Collection",
//   },

//   {
//     name: "🏷️ Discount / Special Offer",

//     value: "Discount / Special Offer",
//   },

//   {
//     name: "🧵 Handmade Craft Collection",

//     value: "Handmade Craft Collection",
//   },

//   {
//     name: "💝 Valentine's / Love Collection",

//     value: "Valentine's / Love Collection",
//   },

//   {
//     name: "✨ New Arrivals",

//     value: "New Arrivals",
//   },
// ];

// // ============================================================

// // CATEGORY MATCH

// // ============================================================

// const productMatchesCategory = (product, selectedCategory) => {
//   if (!selectedCategory) {
//     return true;
//   }

//   const category = normalizeText(selectedCategory);

//   const productCategory = normalizeText(product?.c_category);

//   const productSubCategory = normalizeText(product?.c_subCategory);

//   const productCollection = normalizeText(product?.c_collection);

//   const productTags = Array.isArray(product?.c_tags)
//     ? normalizeText(product.c_tags.join(" "))
//     : normalizeText(product?.c_tags);

//   // Artificial Jewellery

//   if (category === "artificial jewellery") {
//     return (
//       productCategory.includes("jewellery") ||
//       productCategory.includes("jewelry") ||
//       productSubCategory.includes("jewellery") ||
//       productSubCategory.includes("jewelry") ||
//       productTags.includes("jewellery") ||
//       productTags.includes("jewelry")
//     );
//   }

//   // Handmade Gifts

//   if (category === "handmade gifts") {
//     return (
//       productCategory.includes("handmade gifts") ||
//       productSubCategory.includes("handmade gifts") ||
//       productCategory.includes("gift") ||
//       productSubCategory.includes("gift") ||
//       productTags.includes("gift")
//     );
//   }

//   // Home Decor

//   if (category === "handmade home decor") {
//     return (
//       productCategory.includes("home decor") ||
//       productSubCategory.includes("home decor") ||
//       productCategory.includes("decor") ||
//       productSubCategory.includes("decor") ||
//       productTags.includes("decor")
//     );
//   }

//   // Women's Beauty

//   if (category === "women's beauty accessories") {
//     return (
//       productCategory.includes("beauty") ||
//       productCategory.includes("accessories") ||
//       productSubCategory.includes("beauty") ||
//       productSubCategory.includes("accessories") ||
//       productTags.includes("makeup") ||
//       productTags.includes("hair") ||
//       productTags.includes("women")
//     );
//   }

//   // Traditional

//   if (category === "traditional / ethnic collection") {
//     return (
//       productCategory.includes("traditional") ||
//       productCategory.includes("ethnic") ||
//       productSubCategory.includes("traditional") ||
//       productSubCategory.includes("ethnic") ||
//       productTags.includes("ethnic") ||
//       productTags.includes("traditional") ||
//       productTags.includes("jhumka") ||
//       productTags.includes("kundan")
//     );
//   }

//   // Floral

//   if (category === "floral collection") {
//     return (
//       productCategory.includes("floral") ||
//       productSubCategory.includes("floral") ||
//       productTags.includes("floral") ||
//       productTags.includes("flower")
//     );
//   }

//   // Discount

//   if (category === "discount / special offer") {
//     const price = Number(product?.c_price || 0);

//     return (
//       price <= 999 ||
//       productCategory.includes("discount") ||
//       productCategory.includes("offer") ||
//       productTags.includes("offer") ||
//       productTags.includes("deal") ||
//       productTags.includes("sale")
//     );
//   }

//   // Handmade Craft

//   if (category === "handmade craft collection") {
//     return (
//       productCategory.includes("craft") ||
//       productCategory.includes("handmade") ||
//       productSubCategory.includes("craft") ||
//       productSubCategory.includes("handmade") ||
//       productTags.includes("craft") ||
//       productTags.includes("crochet") ||
//       productTags.includes("embroidery")
//     );
//   }

//   // Valentine's

//   if (category === "valentine's / love collection") {
//     return (
//       productCategory.includes("valentine") ||
//       productCategory.includes("love") ||
//       productSubCategory.includes("valentine") ||
//       productSubCategory.includes("love") ||
//       productTags.includes("valentine") ||
//       productTags.includes("love") ||
//       productTags.includes("heart")
//     );
//   }

//   // New Arrivals

//   if (category === "new arrivals") {
//     return (
//       productCategory.includes("new") ||
//       productSubCategory.includes("new") ||
//       productCollection.includes("new") ||
//       productTags.includes("new") ||
//       productTags.includes("new arrival") ||
//       productTags.includes("latest")
//     );
//   }

//   return (
//     productCategory.includes(category) || productSubCategory.includes(category)
//   );
// };

// // ============================================================

// // IMAGE FALLBACK

// // ============================================================

// const FALLBACK_IMAGE =
//   "https\://placehold.co/700x700/e5e7eb/6b7280?text=Hoop%26Heart";

// // ============================================================

// // GET PRODUCT IMAGE

// // ============================================================

// const getProductImage = (product) => {
//   if (
//     product?.c_img &&
//     typeof product.c_img === "string" &&
//     product.c_img.trim()
//   ) {
//     return product.c_img;
//   }

//   if (Array.isArray(product?.c_imgs) && product.c_imgs.length > 0) {
//     return product.c_imgs[0];
//   }

//   if (Array.isArray(product?.images) && product.images.length > 0) {
//     return product.images[0];
//   }

//   return FALLBACK_IMAGE;
// };

// // ============================================================

// // NORMALIZE PRODUCT

// // ============================================================

// const normalizeProduct = (product, source = "database") => {
//   const normalized = {
//     ...product,

//     id: product?.id ?? `hh-${Date.now()}-${Math.random()}`,

//     c_name: product?.c_name || "Abhira & Aura Product",

//     c_shop: product?.c_shop || "Abhira & Aura",

//     c_collection: product?.c_collection || "this month",

//     c_price: Number(product?.c_price || 0),

//     c_mrp: Number(product?.c_mrp || product?.c_price || 0),

//     c_rating: Number(product?.c_rating || 4.5),

//     c_reviews: Number(product?.c_reviews || 0),

//     c_img: getProductImage(product),

//     c_imgs:
//       Array.isArray(product?.c_imgs) && product.c_imgs.length > 0
//         ? product.c_imgs
//         : [getProductImage(product)],

//     c_category: product?.c_category || "",

//     c_subCategory: product?.c_subCategory || "",

//     c_tags: Array.isArray(product?.c_tags)
//       ? product.c_tags
//       : product?.c_tags
//         ? [product.c_tags]
//         : [],

//     c_description: product?.c_description || "",

//     _source: source,
//   };

//   return normalized;
// };

// // ============================================================

// // COURSE LIST

// // ============================================================

// const PRODUCTS_PER_PAGE = 16;

// const CourseList = () => {
//   const { user } = useContext(Auth);

//   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

//   const [products, setProducts] = useState([]);

//   const [loading, setLoading] = useState(true);

//   const [searchParams, setSearchParams] = useSearchParams();

//   // ==========================================================

//   // LIVE SEARCH STATE

//   // ==========================================================

//   const [liveSearch, setLiveSearch] = useState(() => {
//     const initialParams = new URLSearchParams(window.location.search);

//     return initialParams.get("search") || "";
//   });

//   // ==========================================================

//   // URL CATEGORY

//   // ==========================================================

//   const selectedCategory = searchParams.get("category") || "";

//   const [currentPage, setCurrentPage] = useState(1);

//   // ==========================================================

//   // LIVE SEARCH EVENT

//   // ==========================================================

//   useEffect(() => {
//     const handleLiveSearch = (event) => {
//       setLiveSearch(event.detail ?? "");
//     };

//     window.addEventListener("hoopHeartSearch", handleLiveSearch);

//     return () => {
//       window.removeEventListener("hoopHeartSearch", handleLiveSearch);
//     };
//   }, []);

//   // ==========================================================

//   // BROWSER BACK / FORWARD

//   // ==========================================================

//   useEffect(() => {
//     const handlePopState = () => {
//       const params = new URLSearchParams(window.location.search);

//       setLiveSearch(params.get("search") || "");
//     };

//     window.addEventListener("popstate", handlePopState);

//     return () => {
//       window.removeEventListener("popstate", handlePopState);
//     };
//   }, []);

//   const searchQuery = liveSearch;

//   // ==========================================================

//   // LOAD PRODUCTS

//   // ==========================================================

//   useEffect(() => {
//     let active = true;

//     const loadProducts = async () => {
//       try {
//         setLoading(true);

//         // ----------------------------------------------------

//         // EXISTING DATABASE PRODUCTS

//         // ----------------------------------------------------

//         let databaseProducts = [];

//         try {
//           const response = await API.get("/course");

//           databaseProducts = Array.isArray(response.data)
//             ? response.data.map((product) =>
//                 normalizeProduct(product, "database"),
//               )
//             : [];
//         } catch (error) {
//           console.error("Database products loading error:", error);
//         }

//         // ----------------------------------------------------

//         // NEW 500 PRODUCTS

//         // ----------------------------------------------------

//         let extraProducts = [];

//         try {
//           const response = await fetch("/All_Products_500.json", {
//             cache: "no-store",
//           });

//           if (!response.ok) {
//             throw new Error(`500 product file returned ${response.status}`);
//           }

//           const json = await response.json();

//           extraProducts = Array.isArray(json)
//             ? json.map((product) => normalizeProduct(product, "extra"))
//             : [];

//           console.log("500 product file loaded:", extraProducts.length);
//         } catch (error) {
//           console.error("All_Products_500.json loading error:", error);
//         }

//         // ----------------------------------------------------

//         // COMBINE

//         // ----------------------------------------------------

//         const mergedProducts = [...databaseProducts, ...extraProducts];

//         // ----------------------------------------------------

//         // REMOVE DUPLICATE IDS

//         // ----------------------------------------------------

//         const uniqueProducts = Array.from(
//           new Map(
//             mergedProducts.map((product) => [String(product.id), product]),
//           ).values(),
//         );

//         console.log("Existing products:", databaseProducts.length);

//         console.log("New products:", extraProducts.length);

//         console.log("Total products:", uniqueProducts.length);

//         if (active) {
//           setProducts(uniqueProducts);
//         }
//       } catch (error) {
//         console.error("Product loading error:", error);

//         if (active) {
//           setProducts([]);
//         }
//       } finally {
//         if (active) {
//           setLoading(false);
//         }
//       }
//     };

//     loadProducts();

//     return () => {
//       active = false;
//     };
//   }, []);

//   // ==========================================================

//   // FILTER PRODUCTS

//   // ==========================================================

//   const filteredProducts = useMemo(() => {
//     let result = [...products];

//     // ------------------------------------------------------

//     // CATEGORY

//     // ------------------------------------------------------

//     if (selectedCategory) {
//       result = result.filter((product) =>
//         productMatchesCategory(product, selectedCategory),
//       );
//     }

//     // ------------------------------------------------------

//     // SEARCH

//     // ------------------------------------------------------

//     if (searchQuery.trim()) {
//       result = result.filter((product) =>
//         productMatchesSearch(product, searchQuery),
//       );
//     }

//     return result;
//   }, [products, searchQuery, selectedCategory]);

//   const totalPages = Math.max(
//     1,
//     Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
//   );

//   const paginatedProducts = filteredProducts.slice(
//     (currentPage - 1) * PRODUCTS_PER_PAGE,
//     currentPage * PRODUCTS_PER_PAGE,
//   );

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchQuery, selectedCategory]);

//   useEffect(() => {
//     if (currentPage > totalPages) setCurrentPage(totalPages);
//   }, [currentPage, totalPages]);

//   const getPageNumbers = () => {
//     const maxVisible = 5;
//     if (totalPages <= maxVisible)
//       return Array.from({ length: totalPages }, (_, i) => i + 1);
//     let start = Math.max(1, currentPage - 2);
//     let end = Math.min(totalPages, start + maxVisible - 1);
//     if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
//     return Array.from({ length: end - start + 1 }, (_, i) => start + i);
//   };

//   // ==========================================================

//   // CATEGORY CLICK

//   // ==========================================================

//   const handleCategoryClick = (category) => {
//     const params = new URLSearchParams();

//     params.set("category", category);

//     if (searchQuery.trim()) {
//       params.set("search", searchQuery.trim());
//     }

//     setSearchParams(params, {
//       replace: true,
//     });
//   };

//   // ==========================================================

//   // CLEAR CATEGORY

//   // ==========================================================

//   const clearCategory = () => {
//     const params = new URLSearchParams();

//     if (searchQuery.trim()) {
//       params.set("search", searchQuery.trim());
//     }

//     setSearchParams(params, {
//       replace: true,
//     });
//   };

//   // ==========================================================

//   // ADMIN DELETE PRODUCT

//   // ==========================================================

//   const handleDeleteProduct = async (product) => {
//     if (!isAdmin || product?._source !== "database") {
//       return;
//     }

//     const confirmed = window.confirm(
//       `Delete "${product?.c_name || "this product"}"? This action cannot be undone.`,
//     );

//     if (!confirmed) {
//       return;
//     }

//     try {
//       await API.delete(`/course/${product.id}`);

//       setProducts((current) =>
//         current.filter((item) => String(item.id) !== String(product.id)),
//       );

//       window.dispatchEvent(new Event("courseUpdated"));

//       toast.success("Product deleted successfully");
//     } catch (error) {
//       console.error("Delete product error:", error);

//       toast.error("Unable to delete product");
//     }
//   };

//   // ==========================================================

//   // IMAGE ERROR HANDLER

//   // ==========================================================

//   const handleImageError = (event) => {
//     if (event.currentTarget.src === FALLBACK_IMAGE) {
//       return;
//     }

//     event.currentTarget.onerror = null;

//     event.currentTarget.src = FALLBACK_IMAGE;
//   };

//   // ==========================================================

//   // SCROLL TOP

//   // ==========================================================

//   const openProduct = () => {
//     window.scrollTo({
//       top: 0,

//       left: 0,

//       behavior: "auto",
//     });
//   };

//   // ==========================================================

//   // RENDER

//   // ==========================================================

//   return (
//     <main className="min-h-screen bg-[#f6f7fb] dark:bg-[#080d18] text-slate-900 dark:text-white transition-colors duration-300">
//       {/* HERO */}
//       <section className="relative overflow-hidden border-b border-slate-200 dark:border-[#243553] bg-gradient-to-br from-white via-blue-50 to-indigo-50 dark:from-[#111b30] dark:via-[#14213a] dark:to-[#101a2e]">
//         <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl" />
//         <div className="absolute -bottom-20 left-1/4 h-44 w-44 rounded-full bg-purple-500/10 blur-3xl" />

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
//           <div className="max-w-4xl">
//             <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 dark:border-blue-400/20 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-emerald-500" />
//               Abhira & Aura Collection
//             </div>

//             <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[3.25rem] leading-tight font-black tracking-tight">
//               Find something{" "}
//               <span className="text-blue-600 dark:text-blue-400">special</span>{" "}
//               today.
//             </h1>

//             <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-7">
//               Discover jewellery, handmade gifts, home décor and beautiful
//               collections made to stand out.
//             </p>

//             {searchQuery.trim() && (
//               <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-3 py-2 text-sm font-semibold shadow-lg shadow-blue-600/20">
//                 <FaSearch className="text-xs" />
//                 Results for “{searchQuery}”
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* CATEGORY BAR */}

//       <div className="sticky top-0 z-30 border-b border-slate-200 dark:border-[#263957] bg-white/95 dark:bg-[#111a2b]/95 backdrop-blur-md">
//         <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
//           <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap py-3 scrollbar-hide">
//             <button
//               type="button"
//               onClick={clearCategory}
//               className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
//                 !selectedCategory
//                   ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
//                   : "bg-slate-100 dark:bg-[#243552] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#304568]"
//               }`}
//             >
//               All Products
//             </button>

//             {categories.map((category) => (
//               <button
//                 key={category.value}
//                 type="button"
//                 onClick={() => handleCategoryClick(category.value)}
//                 className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
//                   selectedCategory === category.value
//                     ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-[1.02]"
//                     : "bg-slate-100 dark:bg-[#243552] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#304568]"
//                 }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
//         {/* LOADING */}

//         {loading && (
//           <div className="min-h-[420px] flex flex-col items-center justify-center rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d]">
//             <div className="h-12 w-12 rounded-full border-4 border-blue-600/20 border-t-blue-600 animate-spin" />

//             <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
//               Preparing your collection...
//             </p>
//           </div>
//         )}

//         {/* EMPTY */}

//         {!loading && filteredProducts.length === 0 && (
//           <div className="min-h-[400px] flex flex-col items-center justify-center text-center rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] px-5 shadow-sm">
//             <div className="h-16 w-16 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//               <FaSearch className="text-blue-600 dark:text-blue-400 text-2xl" />
//             </div>

//             <h2 className="mt-5 text-xl font-black">No products found</h2>

//             <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
//               {searchQuery.trim()
//                 ? `We couldn't find anything matching “${searchQuery}”.`
//                 : "There are no products in this category yet."}
//             </p>

//             {(searchQuery || selectedCategory) && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setLiveSearch("");

//                   setSearchParams({}, { replace: true });

//                   window.history.replaceState({}, "", "/designs");

//                   window.dispatchEvent(
//                     new CustomEvent("hoopHeartSearch", { detail: "" }),
//                   );
//                 }}
//                 className="mt-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-sm font-bold shadow-lg shadow-blue-600/20"
//               >
//                 View All Products
//               </button>
//             )}
//           </div>
//         )}

//         {/* PRODUCT SUMMARY */}

//         {!loading && filteredProducts.length > 0 && (
//           <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
//             <div>
//               <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
//                 Abhira & Aura Catalogue
//               </p>
//               <h2 className="mt-1 text-xl sm:text-2xl font-black tracking-tight">
//                 {selectedCategory || "All Products"}
//               </h2>
//             </div>

//             <div className="inline-flex self-start sm:self-auto items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 shadow-sm">
//               <span className="h-2 w-2 rounded-full bg-emerald-500" />
//               {filteredProducts.length} products
//             </div>
//           </div>
//         )}

//         {/* PRODUCT GRID */}

//         {!loading && filteredProducts.length > 0 && (
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
//             {paginatedProducts.map((product) => {
//               const price = Number(product?.c_price || 0);
//               const mrp = Number(product?.c_mrp || product?.c_price || 0);
//               const rating = Number(product?.c_rating || 4.5);
//               const reviews = Number(product?.c_reviews || 0);
//               const image = getProductImage(product);

//               const discount =
//                 mrp > price && mrp > 0
//                   ? Math.round(((mrp - price) / mrp) * 100)
//                   : 0;

//               const isHighlyRated = rating >= 4.5;

//               return (
//                 <article
//                   key={String(product.id)}
//                   className="group relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] shadow-sm hover:shadow-[0_18px_45px_rgba(15,23,42,0.14)] hover:-translate-y-1 transition-all duration-300"
//                 >
//                   <Link
//                     to={`/details/${product.id}`}
//                     state={{ product }}
//                     onClick={openProduct}
//                     className="block"
//                   >
//                     <div className="relative aspect-[1/1.02] overflow-hidden bg-gradient-to-br from-rose-50 via-white to-slate-100 dark:from-[#20283b] dark:via-[#17233a] dark:to-[#111827]">
//                       <img
//                         src={image}
//                         alt={product?.c_name || "Product"}
//                         className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                         loading="lazy"
//                         onError={handleImageError}
//                       />

//                       <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
//                         {discount > 0 ? (
//                           <span className="rounded-lg bg-[#e51f4b] px-2.5 py-1.5 text-[10px] font-black tracking-wide text-white shadow-md">
//                             {discount}% OFF
//                           </span>
//                         ) : (
//                           <span />
//                         )}

//                         <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#e51f4b] shadow-md backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
//                           <FaHeart className="text-sm" />
//                         </span>
//                       </div>

//                       {isHighlyRated && (
//                         <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-sm backdrop-blur-sm">
//                           ★ Highly Rated
//                         </span>
//                       )}
//                     </div>

//                     <div className="p-4">
//                       <div className="flex items-center justify-between gap-2">
//                         <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500 truncate">
//                           {product?.c_shop || "Abhira & Aura"}
//                         </p>

//                         {product?.c_category && (
//                           <span className="max-w-[48%] truncate rounded-full bg-slate-100 px-2 py-1 text-[9px] font-semibold text-slate-500 dark:bg-white/5 dark:text-slate-400">
//                             {product.c_category}
//                           </span>
//                         )}
//                       </div>

//                       <h3 className="mt-2 min-h-[44px] text-[15px] font-extrabold leading-5 text-slate-900 dark:text-white line-clamp-2">
//                         {product?.c_name || "Product"}
//                       </h3>

//                       <div className="mt-3 flex items-center gap-2">
//                         <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2 py-1 text-[11px] font-black text-white">
//                           {rating.toFixed(1)}
//                           <FaStar className="text-[8px]" />
//                         </span>

//                         <span className="text-xs text-slate-500 dark:text-slate-400">
//                           {reviews > 0 ? `${reviews} reviews` : "New"}
//                         </span>
//                       </div>

//                       <div className="mt-3 flex items-end justify-between gap-3">
//                         <div className="min-w-0">
//                           <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
//                             <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
//                               ₹{price.toLocaleString("en-IN")}
//                             </span>

//                             {mrp > price && (
//                               <span className="text-xs font-medium text-slate-400 line-through">
//                                 ₹{mrp.toLocaleString("en-IN")}
//                               </span>
//                             )}
//                           </div>

//                           <p className="mt-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
//                             ✓ Verified product
//                           </p>
//                         </div>

//                         <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-200 group-hover:border-[#e51f4b] group-hover:bg-[#e51f4b] group-hover:text-white dark:border-[#33476b] dark:bg-white/5 dark:text-slate-300">
//                           <FaChevronRight className="text-xs" />
//                         </span>
//                       </div>
//                     </div>
//                   </Link>

//                   {isAdmin && product?._source === "database" && (
//                     <div className="mx-3 mb-3 grid grid-cols-2 gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-1.5 dark:border-white/5 dark:bg-white/[0.03]">
//                       <Link
//                         to={`/update/${product.id}`}
//                         onClick={(event) => event.stopPropagation()}
//                         className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20 transition"
//                       >
//                         <FaEdit />
//                         Update
//                       </Link>

//                       <button
//                         type="button"
//                         onClick={(event) => {
//                           event.preventDefault();
//                           event.stopPropagation();
//                           handleDeleteProduct(product);
//                         }}
//                         className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-red-50 text-red-600 border border-red-100 text-xs font-bold hover:bg-red-100 dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/20 transition"
//                       >
//                         <FaTrash />
//                         Delete
//                       </button>
//                     </div>
//                   )}
//                 </article>
//               );
//             })}
//           </div>
//         )}

//         {/* PAGINATION */}
//         {!loading && filteredProducts.length > 0 && totalPages > 1 && (
//           <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] px-4 py-4 shadow-sm">
//             <div className="text-sm text-slate-500 dark:text-slate-400">
//               Showing{" "}
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}
//               </span>
//               –
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {Math.min(
//                   currentPage * PRODUCTS_PER_PAGE,
//                   filteredProducts.length,
//                 )}
//               </span>{" "}
//               of{" "}
//               <span className="font-bold text-slate-800 dark:text-white">
//                 {filteredProducts.length}
//               </span>{" "}
//               products
//             </div>
//             <div className="flex items-center gap-1.5">
//               <button
//                 type="button"
//                 onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
//                 disabled={currentPage === 1}
//                 className="h-9 px-3 rounded-xl border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-50 dark:hover:bg-[#243552] transition"
//               >
//                 Previous
//               </button>
//               {getPageNumbers().map((page) => (
//                 <button
//                   key={page}
//                   type="button"
//                   onClick={() => setCurrentPage(page)}
//                   className={`h-9 min-w-9 px-2 rounded-xl text-sm font-bold transition ${currentPage === page ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#243552]"}`}
//                 >
//                   {page}
//                 </button>
//               ))}
//               <button
//                 type="button"
//                 onClick={() =>
//                   setCurrentPage((page) => Math.min(totalPages, page + 1))
//                 }
//                 disabled={currentPage === totalPages}
//                 className="h-9 px-3 rounded-xl border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-50 dark:hover:bg-[#243552] transition"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </main>
//   );
// };

// export default CourseList;

import React, { useContext, useEffect, useMemo, useState } from "react";

import { Link, useSearchParams } from "react-router-dom";

import {
  FaSearch,
  FaStar,
  FaChevronRight,
  FaEdit,
  FaTrash,
  FaHeart,
} from "react-icons/fa";

import { API } from "../api";

import toast from "react-hot-toast";

import { Auth } from "../context/AuthContext";

// ============================================================

// NORMALIZE TEXT

// ============================================================

const normalizeText = (value) => {
  return String(value || "")
    .toLowerCase()

    .normalize("NFKD")

    .replace(/[\u0300-\u036f]/g, "")

    .replace(/[^\w\s₹]/g, " ")

    .replace(/\s+/g, " ")

    .trim();
};

// ============================================================

// SEARCH ALIASES

// ============================================================

const getSearchAliases = (query) => {
  const value = normalizeText(query);

  const aliases = new Set();

  if (!value) {
    return [];
  }

  aliases.add(value);

  // Jewellery / Jewelry

  if (value.includes("jewellery") || value.includes("jewelry")) {
    aliases.add("jewellery");

    aliases.add("jewelry");
  }

  // Earrings

  if (
    value.includes("earring") ||
    value.includes("earings") ||
    value.includes("earing") ||
    value.includes("earling")
  ) {
    aliases.add("earring");

    aliases.add("earrings");

    aliases.add("earing");

    aliases.add("earings");

    aliases.add("earling");
  }

  // Necklace

  if (value.includes("necklace")) {
    aliases.add("necklace");

    aliases.add("necklaces");
  }

  // Bracelet

  if (value.includes("bracelet")) {
    aliases.add("bracelet");

    aliases.add("bracelets");
  }

  // Ring

  if (value === "ring" || value.includes(" ring")) {
    aliases.add("ring");

    aliases.add("rings");
  }

  // Gift

  if (value.includes("gift")) {
    aliases.add("gift");

    aliases.add("gifts");
  }

  // Flower

  if (value.includes("flower")) {
    aliases.add("flower");

    aliases.add("flowers");
  }

  // Handmade

  if (value.includes("handmade")) {
    aliases.add("handmade");
  }

  return Array.from(aliases);
};

// ============================================================

// PRODUCT SEARCH

// ============================================================

const productMatchesSearch = (product, searchQuery) => {
  const query = normalizeText(searchQuery);

  if (!query) {
    return true;
  }

  const aliases = getSearchAliases(query);

  const tagText = Array.isArray(product?.c_tags)
    ? product.c_tags.join(" ")
    : String(product?.c_tags || "");

  const searchableText = normalizeText(
    [
      product?.c_name,

      product?.c_shop,

      product?.c_category,

      product?.c_subCategory,

      product?.c_collection,

      product?.c_description,

      tagText,
    ].join(" "),
  );

  // Exact phrase

  if (searchableText.includes(query)) {
    return true;
  }

  // Alias

  for (const alias of aliases) {
    if (searchableText.includes(normalizeText(alias))) {
      return true;
    }
  }

  // Multiple words

  const words = query.split(/\s+/).filter(Boolean);

  if (words.length > 1) {
    return words.every((word) => searchableText.includes(word));
  }

  // Prefix search

  const searchableWords = searchableText.split(/\s+/);

  if (words.length === 1 && words[0].length >= 1) {
    const word = words[0];

    if (searchableWords.some((item) => item.startsWith(word))) {
      return true;
    }
  }

  return false;
};

// ============================================================

// CATEGORY DATA

// ============================================================

const categories = [
  {
    name: "💎 Artificial Jewellery",

    value: "Artificial Jewellery",
  },

  {
    name: "🎁 Handmade Gifts",

    value: "Handmade Gifts",
  },

  {
    name: "🏠 Handmade Home Decor",

    value: "Handmade Home Decor",
  },

  {
    name: "💄 Women's Beauty & Accessories",

    value: "Women's Beauty & Accessories",
  },

  {
    name: "🧿 Traditional / Ethnic Collection",

    value: "Traditional / Ethnic Collection",
  },

  {
    name: "🌸 Floral Collection",

    value: "Floral Collection",
  },

  {
    name: "🏷️ Discount / Special Offer",

    value: "Discount / Special Offer",
  },

  {
    name: "🧵 Handmade Craft Collection",

    value: "Handmade Craft Collection",
  },

  {
    name: "💝 Valentine's / Love Collection",

    value: "Valentine's / Love Collection",
  },

  {
    name: "✨ New Arrivals",

    value: "New Arrivals",
  },
];

// ============================================================

// CATEGORY MATCH

// ============================================================

const productMatchesCategory = (product, selectedCategory) => {
  if (!selectedCategory) {
    return true;
  }

  const category = normalizeText(selectedCategory);

  const productCategory = normalizeText(product?.c_category);

  const productSubCategory = normalizeText(product?.c_subCategory);

  const productCollection = normalizeText(product?.c_collection);

  const productTags = Array.isArray(product?.c_tags)
    ? normalizeText(product.c_tags.join(" "))
    : normalizeText(product?.c_tags);

  // Artificial Jewellery

  if (category === "artificial jewellery") {
    return (
      productCategory.includes("jewellery") ||
      productCategory.includes("jewelry") ||
      productSubCategory.includes("jewellery") ||
      productSubCategory.includes("jewelry") ||
      productTags.includes("jewellery") ||
      productTags.includes("jewelry")
    );
  }

  // Handmade Gifts

  if (category === "handmade gifts") {
    return (
      productCategory.includes("handmade gifts") ||
      productSubCategory.includes("handmade gifts") ||
      productCategory.includes("gift") ||
      productSubCategory.includes("gift") ||
      productTags.includes("gift")
    );
  }

  // Home Decor

  if (category === "handmade home decor") {
    return (
      productCategory.includes("home decor") ||
      productSubCategory.includes("home decor") ||
      productCategory.includes("decor") ||
      productSubCategory.includes("decor") ||
      productTags.includes("decor")
    );
  }

  // Women's Beauty

  if (category === "women's beauty accessories") {
    return (
      productCategory.includes("beauty") ||
      productCategory.includes("accessories") ||
      productSubCategory.includes("beauty") ||
      productSubCategory.includes("accessories") ||
      productTags.includes("makeup") ||
      productTags.includes("hair") ||
      productTags.includes("women")
    );
  }

  // Traditional

  if (category === "traditional / ethnic collection") {
    return (
      productCategory.includes("traditional") ||
      productCategory.includes("ethnic") ||
      productSubCategory.includes("traditional") ||
      productSubCategory.includes("ethnic") ||
      productTags.includes("ethnic") ||
      productTags.includes("traditional") ||
      productTags.includes("jhumka") ||
      productTags.includes("kundan")
    );
  }

  // Floral

  if (category === "floral collection") {
    return (
      productCategory.includes("floral") ||
      productSubCategory.includes("floral") ||
      productTags.includes("floral") ||
      productTags.includes("flower")
    );
  }

  // Discount

  if (category === "discount / special offer") {
    const price = Number(product?.c_price || 0);

    return (
      price <= 999 ||
      productCategory.includes("discount") ||
      productCategory.includes("offer") ||
      productTags.includes("offer") ||
      productTags.includes("deal") ||
      productTags.includes("sale")
    );
  }

  // Handmade Craft

  if (category === "handmade craft collection") {
    return (
      productCategory.includes("craft") ||
      productCategory.includes("handmade") ||
      productSubCategory.includes("craft") ||
      productSubCategory.includes("handmade") ||
      productTags.includes("craft") ||
      productTags.includes("crochet") ||
      productTags.includes("embroidery")
    );
  }

  // Valentine's

  if (category === "valentine's / love collection") {
    return (
      productCategory.includes("valentine") ||
      productCategory.includes("love") ||
      productSubCategory.includes("valentine") ||
      productSubCategory.includes("love") ||
      productTags.includes("valentine") ||
      productTags.includes("love") ||
      productTags.includes("heart")
    );
  }

  // New Arrivals

  if (category === "new arrivals") {
    return (
      productCategory.includes("new") ||
      productSubCategory.includes("new") ||
      productCollection.includes("new") ||
      productTags.includes("new") ||
      productTags.includes("new arrival") ||
      productTags.includes("latest")
    );
  }

  return (
    productCategory.includes(category) || productSubCategory.includes(category)
  );
};

// ============================================================

// IMAGE FALLBACK

// ============================================================

const FALLBACK_IMAGE =
  "https\://placehold.co/700x700/e5e7eb/6b7280?text=Hoop%26Heart";

// ============================================================

// GET PRODUCT IMAGE

// ============================================================

const getProductImage = (product) => {
  if (
    product?.c_img &&
    typeof product.c_img === "string" &&
    product.c_img.trim()
  ) {
    return product.c_img;
  }

  if (Array.isArray(product?.c_imgs) && product.c_imgs.length > 0) {
    return product.c_imgs[0];
  }

  if (Array.isArray(product?.images) && product.images.length > 0) {
    return product.images[0];
  }

  return FALLBACK_IMAGE;
};

// ============================================================

// NORMALIZE PRODUCT

// ============================================================

const normalizeProduct = (product, source = "database") => {
  const normalized = {
    ...product,

    id: product?.id ?? `hh-${Date.now()}-${Math.random()}`,

    c_name: product?.c_name || "Abhira & Aura Product",

    c_shop: product?.c_shop || "Abhira & Aura",

    c_collection: product?.c_collection || "this month",

    c_price: Number(product?.c_price || 0),

    c_mrp: Number(product?.c_mrp || product?.c_price || 0),

    c_rating: Number(product?.c_rating || 4.5),

    c_reviews: Number(product?.c_reviews || 0),

    c_stock: Number(
      product?.c_stock ?? product?.stock ?? product?.quantity ?? 10,
    ),

    c_status: product?.c_status || "active",

    c_img: getProductImage(product),

    c_imgs:
      Array.isArray(product?.c_imgs) && product.c_imgs.length > 0
        ? product.c_imgs
        : [getProductImage(product)],

    c_category: product?.c_category || "",

    c_subCategory: product?.c_subCategory || "",

    c_tags: Array.isArray(product?.c_tags)
      ? product.c_tags
      : product?.c_tags
        ? [product.c_tags]
        : [],

    c_description: product?.c_description || "",

    _source: source,
  };

  return normalized;
};

// ============================================================

// COURSE LIST

// ============================================================

const PRODUCTS_PER_PAGE = 16;

const CourseList = () => {
  const { user } = useContext(Auth);

  const isAdmin = String(user?.role || "").toLowerCase() === "admin";

  const [products, setProducts] = useState([]);

  const [inventoryByProduct, setInventoryByProduct] = useState({});

  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();

  // ==========================================================

  // LIVE SEARCH STATE

  // ==========================================================

  const [liveSearch, setLiveSearch] = useState(() => {
    const initialParams = new URLSearchParams(window.location.search);

    return initialParams.get("search") || "";
  });

  // ==========================================================

  // URL CATEGORY

  // ==========================================================

  const selectedCategory = searchParams.get("category") || "";

  const [currentPage, setCurrentPage] = useState(1);

  // ==========================================================

  // LIVE SEARCH EVENT

  // ==========================================================

  useEffect(() => {
    const handleLiveSearch = (event) => {
      setLiveSearch(event.detail ?? "");
    };

    window.addEventListener("hoopHeartSearch", handleLiveSearch);

    return () => {
      window.removeEventListener("hoopHeartSearch", handleLiveSearch);
    };
  }, []);

  // ==========================================================

  // BROWSER BACK / FORWARD

  // ==========================================================

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);

      setLiveSearch(params.get("search") || "");
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const searchQuery = liveSearch;

  // ==========================================================
  // LIVE INVENTORY
  // Physical stock minus active cart reservations.
  // ==========================================================

  const refreshInventory = async () => {
    try {
      const [cartResponse, courseResponse] = await Promise.all([
        API.get("/cart"),
        API.get("/course"),
      ]);

      const allCart = Array.isArray(cartResponse.data) ? cartResponse.data : [];
      const databaseProducts = Array.isArray(courseResponse.data)
        ? courseResponse.data
        : [];
      const databaseMap = new Map(
        databaseProducts.map((item) => [String(item.id), item]),
      );
      const now = Date.now();
      const reserved = {};

      allCart.forEach((item) => {
        if (
          item?.reservationExpiresAt &&
          new Date(item.reservationExpiresAt).getTime() <= now
        )
          return;
        const productId = String(item?.productId || "");
        if (!productId) return;
        reserved[productId] =
          (reserved[productId] || 0) + Math.max(0, Number(item?.qty || 0));
      });

      const next = {};
      products.forEach((product) => {
        const latest = databaseMap.get(String(product.id)) || product;
        const physical = Math.max(
          0,
          Number(latest?.c_stock ?? product?.c_stock ?? 10),
        );
        const reservedQty = reserved[String(product.id)] || 0;
        next[String(product.id)] = {
          physical,
          reserved: reservedQty,
          available: Math.max(0, physical - reservedQty),
          status: String(
            latest?.c_status ?? product?.c_status ?? "active",
          ).toLowerCase(),
        };
      });

      setInventoryByProduct(next);
    } catch (error) {
      console.log("Inventory loading error:", error);
    }
  };

  useEffect(() => {
    if (products.length > 0) refreshInventory();
  }, [products.length]);

  useEffect(() => {
    const refresh = () => refreshInventory();
    window.addEventListener("inventoryUpdated", refresh);
    window.addEventListener("cartUpdated", refresh);
    return () => {
      window.removeEventListener("inventoryUpdated", refresh);
      window.removeEventListener("cartUpdated", refresh);
    };
  }, [products.length]);

  // ==========================================================

  // LOAD PRODUCTS

  // ==========================================================

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        setLoading(true);

        // ----------------------------------------------------

        // EXISTING DATABASE PRODUCTS

        // ----------------------------------------------------

        let databaseProducts = [];

        try {
          const response = await API.get("/course");

          databaseProducts = Array.isArray(response.data)
            ? response.data.map((product) =>
                normalizeProduct(product, "database"),
              )
            : [];
        } catch (error) {
          console.error("Database products loading error:", error);
        }

        // ----------------------------------------------------

        // NEW 500 PRODUCTS

        // ----------------------------------------------------

        let extraProducts = [];

        try {
          const response = await fetch("/All_Products_500.json", {
            cache: "no-store",
          });

          if (!response.ok) {
            throw new Error(`500 product file returned ${response.status}`);
          }

          const json = await response.json();

          extraProducts = Array.isArray(json)
            ? json.map((product) => normalizeProduct(product, "extra"))
            : [];

          console.log("500 product file loaded:", extraProducts.length);
        } catch (error) {
          console.error("All_Products_500.json loading error:", error);
        }

        // ----------------------------------------------------

        // COMBINE

        // ----------------------------------------------------

        const mergedProducts = [...databaseProducts, ...extraProducts];

        // ----------------------------------------------------

        // REMOVE DUPLICATE IDS

        // ----------------------------------------------------

        const uniqueProducts = Array.from(
          new Map(
            mergedProducts.map((product) => [String(product.id), product]),
          ).values(),
        );

        console.log("Existing products:", databaseProducts.length);

        console.log("New products:", extraProducts.length);

        console.log("Total products:", uniqueProducts.length);

        if (active) {
          setProducts(uniqueProducts);
        }
      } catch (error) {
        console.error("Product loading error:", error);

        if (active) {
          setProducts([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  // ==========================================================

  // FILTER PRODUCTS

  // ==========================================================

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (!isAdmin) {
      result = result.filter(
        (product) =>
          String(product?.c_status ?? "active").toLowerCase() !== "hidden",
      );
    }

    // ------------------------------------------------------

    // CATEGORY

    // ------------------------------------------------------

    if (selectedCategory) {
      result = result.filter((product) =>
        productMatchesCategory(product, selectedCategory),
      );
    }

    // ------------------------------------------------------

    // SEARCH

    // ------------------------------------------------------

    if (searchQuery.trim()) {
      result = result.filter((product) =>
        productMatchesSearch(product, searchQuery),
      );
    }

    return result;
  }, [products, searchQuery, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const getPageNumbers = () => {
    const maxVisible = 5;
    if (totalPages <= maxVisible)
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  // ==========================================================

  // CATEGORY CLICK

  // ==========================================================

  const handleCategoryClick = (category) => {
    const params = new URLSearchParams();

    params.set("category", category);

    if (searchQuery.trim()) {
      params.set("search", searchQuery.trim());
    }

    setSearchParams(params, {
      replace: true,
    });
  };

  // ==========================================================

  // CLEAR CATEGORY

  // ==========================================================

  const clearCategory = () => {
    const params = new URLSearchParams();

    if (searchQuery.trim()) {
      params.set("search", searchQuery.trim());
    }

    setSearchParams(params, {
      replace: true,
    });
  };

  // ==========================================================

  // ADMIN DELETE PRODUCT

  // ==========================================================

  const handleDeleteProduct = async (product) => {
    if (!isAdmin || product?._source !== "database") {
      return;
    }

    const confirmed = window.confirm(
      `Delete "${product?.c_name || "this product"}"? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await API.delete(`/course/${product.id}`);

      setProducts((current) =>
        current.filter((item) => String(item.id) !== String(product.id)),
      );

      window.dispatchEvent(new Event("courseUpdated"));

      toast.success("Product deleted successfully");
    } catch (error) {
      console.error("Delete product error:", error);

      toast.error("Unable to delete product");
    }
  };

  // ==========================================================

  // IMAGE ERROR HANDLER

  // ==========================================================

  const handleImageError = (event) => {
    if (event.currentTarget.src === FALLBACK_IMAGE) {
      return;
    }

    event.currentTarget.onerror = null;

    event.currentTarget.src = FALLBACK_IMAGE;
  };

  // ==========================================================

  // SCROLL TOP

  // ==========================================================

  const openProduct = () => {
    window.scrollTo({
      top: 0,

      left: 0,

      behavior: "auto",
    });
  };

  // ==========================================================

  // RENDER

  // ==========================================================

  return (
    <main className="min-h-screen bg-[#f6f7fb] dark:bg-[#080d18] text-slate-900 dark:text-white transition-colors duration-300">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-[#243553] bg-gradient-to-br from-white via-blue-50 to-indigo-50 dark:from-[#111b30] dark:via-[#14213a] dark:to-[#101a2e]">
        <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-20 left-1/4 h-44 w-44 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 dark:border-blue-400/20 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Abhira & Aura Collection
            </div>

            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[3.25rem] leading-tight font-black tracking-tight">
              Find something{" "}
              <span className="text-blue-600 dark:text-blue-400">special</span>{" "}
              today.
            </h1>

            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-7">
              Discover jewellery, handmade gifts, home décor and beautiful
              collections made to stand out.
            </p>

            {searchQuery.trim() && (
              <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-3 py-2 text-sm font-semibold shadow-lg shadow-blue-600/20">
                <FaSearch className="text-xs" />
                Results for “{searchQuery}”
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CATEGORY BAR */}

      <div className="sticky top-0 z-30 border-b border-slate-200 dark:border-[#263957] bg-white/95 dark:bg-[#111a2b]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap py-3 scrollbar-hide">
            <button
              type="button"
              onClick={clearCategory}
              className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                !selectedCategory
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "bg-slate-100 dark:bg-[#243552] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#304568]"
              }`}
            >
              All Products
            </button>

            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleCategoryClick(category.value)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === category.value
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 scale-[1.02]"
                    : "bg-slate-100 dark:bg-[#243552] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#304568]"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
        {/* LOADING */}

        {loading && (
          <div className="min-h-[420px] flex flex-col items-center justify-center rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d]">
            <div className="h-12 w-12 rounded-full border-4 border-blue-600/20 border-t-blue-600 animate-spin" />

            <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
              Preparing your collection...
            </p>
          </div>
        )}

        {/* EMPTY */}

        {!loading && filteredProducts.length === 0 && (
          <div className="min-h-[400px] flex flex-col items-center justify-center text-center rounded-3xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] px-5 shadow-sm">
            <div className="h-16 w-16 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
              <FaSearch className="text-blue-600 dark:text-blue-400 text-2xl" />
            </div>

            <h2 className="mt-5 text-xl font-black">No products found</h2>

            <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
              {searchQuery.trim()
                ? `We couldn't find anything matching “${searchQuery}”.`
                : "There are no products in this category yet."}
            </p>

            {(searchQuery || selectedCategory) && (
              <button
                type="button"
                onClick={() => {
                  setLiveSearch("");

                  setSearchParams({}, { replace: true });

                  window.history.replaceState({}, "", "/designs");

                  window.dispatchEvent(
                    new CustomEvent("hoopHeartSearch", { detail: "" }),
                  );
                }}
                className="mt-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-sm font-bold shadow-lg shadow-blue-600/20"
              >
                View All Products
              </button>
            )}
          </div>
        )}

        {/* PRODUCT SUMMARY */}

        {!loading && filteredProducts.length > 0 && (
          <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
                Abhira & Aura Catalogue
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-black tracking-tight">
                {selectedCategory || "All Products"}
              </h2>
            </div>

            <div className="inline-flex self-start sm:self-auto items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {filteredProducts.length} products
            </div>
          </div>
        )}

        {/* PRODUCT GRID */}

        {!loading && filteredProducts.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {paginatedProducts.map((product) => {
              const price = Number(product?.c_price || 0);
              const mrp = Number(product?.c_mrp || product?.c_price || 0);
              const rating = Number(product?.c_rating || 4.5);
              const reviews = Number(product?.c_reviews || 0);
              const image = getProductImage(product);

              const discount =
                mrp > price && mrp > 0
                  ? Math.round(((mrp - price) / mrp) * 100)
                  : 0;

              const isHighlyRated = rating >= 4.5;
              const inventory = inventoryByProduct[String(product.id)] || {
                physical: Number(product?.c_stock ?? 10),
                reserved: 0,
                available: Number(product?.c_stock ?? 10),
                status: String(product?.c_status ?? "active").toLowerCase(),
              };
              const availableStock = Math.max(
                0,
                Number(inventory.available || 0),
              );
              const stockText =
                availableStock <= 0
                  ? "Out of stock"
                  : availableStock <= 5
                    ? `Only ${availableStock} left`
                    : availableStock <= 10
                      ? `${availableStock} available`
                      : "In stock";

              return (
                <article
                  key={String(product.id)}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] shadow-sm hover:shadow-[0_18px_45px_rgba(15,23,42,0.14)] hover:-translate-y-1 transition-all duration-300"
                >
                  <Link
                    to={`/details/${product.id}`}
                    state={{ product }}
                    onClick={openProduct}
                    className="block"
                  >
                    <div className="relative aspect-[1/1.02] overflow-hidden bg-gradient-to-br from-rose-50 via-white to-slate-100 dark:from-[#20283b] dark:via-[#17233a] dark:to-[#111827]">
                      <img
                        src={image}
                        alt={product?.c_name || "Product"}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={handleImageError}
                      />

                      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
                        {discount > 0 ? (
                          <span className="rounded-lg bg-[#e51f4b] px-2.5 py-1.5 text-[10px] font-black tracking-wide text-white shadow-md">
                            {discount}% OFF
                          </span>
                        ) : (
                          <span />
                        )}

                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#e51f4b] shadow-md backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                          <FaHeart className="text-sm" />
                        </span>
                      </div>

                      {isHighlyRated && (
                        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-sm backdrop-blur-sm">
                          ★ Highly Rated
                        </span>
                      )}
                    </div>

                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500 truncate">
                          {product?.c_shop || "Abhira & Aura"}
                        </p>

                        {product?.c_category && (
                          <span className="max-w-[48%] truncate rounded-full bg-slate-100 px-2 py-1 text-[9px] font-semibold text-slate-500 dark:bg-white/5 dark:text-slate-400">
                            {product.c_category}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 min-h-[44px] text-[15px] font-extrabold leading-5 text-slate-900 dark:text-white line-clamp-2">
                        {product?.c_name || "Product"}
                      </h3>

                      <div className="mt-3 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2 py-1 text-[11px] font-black text-white">
                          {rating.toFixed(1)}
                          <FaStar className="text-[8px]" />
                        </span>

                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {reviews > 0 ? `${reviews} reviews` : "New"}
                        </span>
                      </div>

                      <div className="mt-3 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                              ₹{price.toLocaleString("en-IN")}
                            </span>

                            {mrp > price && (
                              <span className="text-xs font-medium text-slate-400 line-through">
                                ₹{mrp.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>

                          <p
                            className={`mt-1 text-[10px] font-bold ${availableStock <= 0 ? "text-red-600 dark:text-red-400" : availableStock <= 5 ? "text-orange-600 dark:text-orange-400" : "text-emerald-600 dark:text-emerald-400"}`}
                          >
                            {isAdmin
                              ? `Stock ${inventory.physical} • ${availableStock} available`
                              : stockText}
                          </p>
                          <p className="mt-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            ✓ Verified product
                          </p>
                        </div>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-all duration-200 group-hover:border-[#e51f4b] group-hover:bg-[#e51f4b] group-hover:text-white dark:border-[#33476b] dark:bg-white/5 dark:text-slate-300">
                          <FaChevronRight className="text-xs" />
                        </span>
                      </div>
                    </div>
                  </Link>

                  {isAdmin && product?._source === "database" && (
                    <div className="mx-3 mb-3 grid grid-cols-2 gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-1.5 dark:border-white/5 dark:bg-white/[0.03]">
                      <Link
                        to={`/update/${product.id}`}
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20 transition"
                      >
                        <FaEdit />
                        Update
                      </Link>

                      <button
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          handleDeleteProduct(product);
                        }}
                        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-red-50 text-red-600 border border-red-100 text-xs font-bold hover:bg-red-100 dark:bg-red-500/10 dark:text-red-300 dark:border-red-500/20 transition"
                      >
                        <FaTrash />
                        Delete
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* PAGINATION */}
        {!loading && filteredProducts.length > 0 && totalPages > 1 && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-[#2b3d60] bg-white dark:bg-[#111b2d] px-4 py-4 shadow-sm">
            <div className="text-sm text-slate-500 dark:text-slate-400">
              Showing{" "}
              <span className="font-bold text-slate-800 dark:text-white">
                {(currentPage - 1) * PRODUCTS_PER_PAGE + 1}
              </span>
              –
              <span className="font-bold text-slate-800 dark:text-white">
                {Math.min(
                  currentPage * PRODUCTS_PER_PAGE,
                  filteredProducts.length,
                )}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-800 dark:text-white">
                {filteredProducts.length}
              </span>{" "}
              products
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                className="h-9 px-3 rounded-xl border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-50 dark:hover:bg-[#243552] transition"
              >
                Previous
              </button>
              {getPageNumbers().map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 min-w-9 px-2 rounded-xl text-sm font-bold transition ${currentPage === page ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#243552]"}`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage === totalPages}
                className="h-9 px-3 rounded-xl border border-slate-200 dark:border-[#2b3d60] bg-slate-50 dark:bg-[#17233a] text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-50 dark:hover:bg-[#243552] transition"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default CourseList;
