// import React from "react";
// import { Link } from "react-router-dom";
// import { FaEye, FaEdit, FaTrash, FaStar } from "react-icons/fa";

// const CourseCard = ({
//   id,
//   c_name,
//   c_shop,
//   c_collection,
//   c_price,
//   c_img,
//   c_rating,
//   c_reviews,
//   c_imgs,
//   c_mrp,
//   c_discount,
//   handleDelete,
// }) => {
//   // =========================================================
//   // PRODUCT DATA
//   // =========================================================

//   const productData = {
//     id,
//     productId: id,

//     c_name,
//     c_shop,
//     c_collection,

//     c_price,
//     c_mrp,
//     c_discount,

//     c_img,

//     c_imgs: Array.isArray(c_imgs) ? c_imgs : [],
//   };

//   // =========================================================
//   // PRICE
//   // =========================================================

//   const price = Number(c_price || 0);

//   const mrp = Number(c_mrp || Math.round(price / 0.8));

//   const discount =
//     c_discount ||
//     (mrp > price ? `${Math.round(((mrp - price) / mrp) * 100)}% OFF` : "");

//   // =========================================================
//   // UI
//   // =========================================================

//   return (
//     <div className="group w-full max-w-[300px] mx-auto bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
//       {/* =====================================================
//           IMAGE
//       ===================================================== */}

//       <div className="relative bg-gray-50">
//         <Link
//           to={`/details/${id}`}
//           state={{
//             product: productData,
//           }}
//           className="block"
//         >
//           <div className="h-[190px] sm:h-[200px] flex items-center justify-center overflow-hidden">
//             <img
//               src={c_img}
//               alt={c_name}
//               className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
//             />
//           </div>
//         </Link>

//         {/* COLLECTION */}

//         {c_collection && (
//           <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-semibold">
//             {c_collection}
//           </span>
//         )}
//       </div>

//       {/* =====================================================
//           CONTENT
//       ===================================================== */}

//       <div className="p-4">
//         {/* PRODUCT NAME */}

//         <Link
//           to={`/details/${id}`}
//           state={{
//             product: productData,
//           }}
//         >
//           <h3 className="text-base font-semibold text-[#0b1d3a] line-clamp-1 hover:text-blue-600 transition">
//             {c_name}
//           </h3>
//         </Link>

//         {/* SHOP */}

//         {c_shop && <p className="mt-1 text-xs text-gray-500">By {c_shop}</p>}

//         {/* PRICE */}

//         <div className="mt-3">
//           <div className="flex items-center gap-2 flex-wrap">
//             <span className="text-2xl font-bold text-[#0b1d3a]">
//               ₹{price.toLocaleString("en-IN")}
//             </span>

//             {mrp > price && (
//               <span className="text-sm text-gray-400 line-through">
//                 ₹{mrp.toLocaleString("en-IN")}
//               </span>
//             )}

//             {discount && mrp > price && (
//               <span className="px-2 py-1 rounded-md bg-green-100 text-green-700 text-[11px] font-bold">
//                 {discount}
//               </span>
//             )}
//           </div>

//           <p className="mt-1 text-xs text-gray-500">
//             Inclusive of all applicable taxes
//           </p>
//         </div>

//         {/* RATING */}

//         <div className="flex items-center justify-between mt-3">
//           <div className="flex items-center gap-1 text-yellow-500 text-sm">
//             <FaStar />

//             <span>{c_rating || 4.5}</span>

//             <span>/ 5</span>
//           </div>

//           <span className="text-xs text-gray-400">
//             {c_reviews || 120} reviews
//           </span>
//         </div>

//         {/* DETAILS BUTTON */}

//         <Link
//           to={`/details/${id}`}
//           state={{
//             product: productData,
//           }}
//           className="mt-4 w-full h-10 rounded-lg border border-gray-200 text-gray-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center gap-2 text-sm font-semibold transition"
//         >
//           <FaEye />
//           View Product Details
//         </Link>

//         {/* ADMIN CONTROLS */}

//         {handleDelete && (
//           <div className="mt-2 grid grid-cols-2 gap-2">
//             <Link
//               to={`/update/${id}`}
//               className="h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center gap-2 text-xs font-semibold hover:bg-blue-100"
//             >
//               <FaEdit />
//               Update
//             </Link>

//             <button
//               type="button"
//               onClick={() => handleDelete(id)}
//               className="h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center gap-2 text-xs font-semibold hover:bg-red-100"
//             >
//               <FaTrash />
//               Delete
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CourseCard;

// import React, { useContext } from "react";
// import { Link } from "react-router-dom";
// import { FaEye, FaEdit, FaTrash, FaStar } from "react-icons/fa";
// import { Auth } from "../context/AuthContext";

// const CourseCard = ({
//   id,
//   c_name,
//   c_shop,
//   c_collection,
//   c_price,
//   c_img,
//   c_rating,
//   c_reviews,
//   c_imgs,
//   c_mrp,
//   c_discount,
//   handleDelete,
// }) => {
//   const { user } = useContext(Auth);

//   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

//   const productData = {
//     id,
//     productId: id,
//     c_name,
//     c_shop,
//     c_collection,
//     c_price,
//     c_mrp,
//     c_discount,
//     c_img,
//     c_imgs: Array.isArray(c_imgs) ? c_imgs : [],
//   };

//   const price = Number(c_price || 0);

//   const mrp = Number(c_mrp || Math.round(price / 0.8));

//   const calculatedDiscount =
//     mrp > price ? `${Math.round(((mrp - price) / mrp) * 100)}% OFF` : "";

//   const discount = c_discount || calculatedDiscount;

//   return (
//     <div className="group w-full max-w-[300px] mx-auto bg-white dark:bg-[#172033] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-[#33476b]">
//       {/* =====================================================
//           PRODUCT IMAGE
//           ===================================================== */}
//       <div className="relative bg-gray-50 dark:bg-[#111827]">
//         <Link
//           to={`/details/${id}`}
//           state={{ product: productData }}
//           className="block"
//         >
//           <div className="h-[190px] sm:h-[200px] flex items-center justify-center overflow-hidden">
//             <img
//               src={c_img}
//               alt={c_name}
//               className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
//             />
//           </div>
//         </Link>
//       </div>

//       {/* =====================================================
//           PRODUCT INFORMATION
//           ===================================================== */}
//       <div className="p-4">
//         {/* PRODUCT NAME */}
//         <Link to={`/details/${id}`} state={{ product: productData }}>
//           <h3 className="text-base font-semibold text-[#0b1d3a] dark:text-white line-clamp-2 hover:text-blue-600 transition">
//             {c_name}
//           </h3>
//         </Link>

//         {/* SHOP */}
//         {c_shop && (
//           <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//             By {c_shop}
//           </p>
//         )}

//         {/* =====================================================
//             RATING
//             ===================================================== */}
//         <div className="flex items-center gap-1 mt-3">
//           <div className="flex items-center gap-1 text-white bg-green-600 px-2 py-1 rounded-md text-xs font-bold">
//             <span>{c_rating || 4.5}</span>

//             <FaStar className="text-white text-[10px]" />
//           </div>

//           <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
//             {c_reviews || 120} Reviews
//           </span>
//         </div>

//         {/* =====================================================
//             PRICE
//             ===================================================== */}
//         <div className="mt-3">
//           <div className="flex items-center gap-2 flex-wrap">
//             <span className="text-2xl font-bold text-[#0b1d3a] dark:text-white">
//               ₹{price.toLocaleString("en-IN")}
//             </span>

//             {mrp > price && (
//               <span className="text-sm text-gray-400 line-through">
//                 ₹{mrp.toLocaleString("en-IN")}
//               </span>
//             )}

//             {discount && mrp > price && (
//               <span className="text-sm font-semibold text-green-600">
//                 {discount}
//               </span>
//             )}
//           </div>
//         </div>

//         {/* =====================================================
//             COLLECTION / CATEGORY
//             ===================================================== */}
//         {c_collection && (
//           <p className="mt-2 text-sm text-blue-500">{c_collection}</p>
//         )}

//         {/* =====================================================
//             VIEW PRODUCT
//             ===================================================== */}
//         <Link
//           to={`/details/${id}`}
//           state={{ product: productData }}
//           className="mt-4 w-full h-10 rounded-lg text-blue-600 hover:text-blue-700 flex items-center justify-between text-sm font-semibold transition"
//         >
//           <span>View Product</span>

//           <span className="text-xl">›</span>
//         </Link>

//         {/* =====================================================
//             ADMIN ONLY
//             UPDATE + DELETE
//             ===================================================== */}
//         {isAdmin && handleDelete && (
//           <div className="mt-2 grid grid-cols-2 gap-2">
//             {/* UPDATE */}
//             <Link
//               to={`/update/${id}`}
//               className="h-9 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center gap-2 text-xs font-semibold hover:bg-blue-100 dark:hover:bg-blue-500/20 transition"
//             >
//               <FaEdit />

//               <span>Update</span>
//             </Link>

//             {/* DELETE */}
//             <button
//               type="button"
//               onClick={() => handleDelete(id)}
//               className="h-9 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 flex items-center justify-center gap-2 text-xs font-semibold hover:bg-red-100 dark:hover:bg-red-500/20 transition"
//             >
//               <FaTrash />

//               <span>Delete</span>
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CourseCard;

import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaStar } from "react-icons/fa";
import { Auth } from "../context/AuthContext";

const CourseCard = ({
  id,
  c_name,
  c_shop,
  c_collection,
  c_price,
  c_img,
  c_rating,
  c_reviews,
  c_imgs,
  c_mrp,
  c_discount,
  c_stock,
  c_status,
  handleDelete,
}) => {
  const { user } = useContext(Auth);
  const isAdmin = String(user?.role || "").toLowerCase() === "admin";
  const stock = Math.max(0, Number(c_stock ?? 10));
  const isHidden = String(c_status || "active").toLowerCase() === "hidden";
  const stockLabel =
    stock === 0
      ? "Out of stock"
      : stock <= 5
        ? `Only ${stock} left`
        : stock <= 10
          ? `${stock} available`
          : "In stock";
  const productData = {
    id,
    productId: id,
    c_name,
    c_shop,
    c_collection,
    c_price,
    c_mrp,
    c_discount,
    c_img,
    c_imgs: Array.isArray(c_imgs) ? c_imgs : [],
    c_stock: stock,
    c_status: isHidden ? "hidden" : "active",
  };
  const price = Number(c_price || 0);
  const mrp = Number(c_mrp || Math.round(price / 0.8));
  const discount =
    c_discount ||
    (mrp > price ? `${Math.round(((mrp - price) / mrp) * 100)}% OFF` : "");
  return (
    <div className="group w-full max-w-[300px] mx-auto bg-white dark:bg-[#172033] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-200 dark:border-[#33476b]">
      <div className="relative bg-gray-50 dark:bg-[#111827]">
        <Link
          to={`/details/${id}`}
          state={{ product: productData }}
          className="block"
        >
          <div className="h-[190px] sm:h-[200px] flex items-center justify-center overflow-hidden">
            <img
              src={c_img}
              alt={c_name}
              className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div
            className={`absolute left-3 bottom-3 rounded-full px-2.5 py-1 text-[10px] font-bold ${stock === 0 ? "bg-red-100 text-red-700" : stock <= 5 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}
          >
            {stockLabel}
          </div>
          {isAdmin && isHidden && (
            <div className="absolute right-3 top-3 rounded-full bg-slate-900 text-white px-2.5 py-1 text-[10px] font-bold">
              Hidden
            </div>
          )}
        </Link>
      </div>
      <div className="p-4">
        <Link to={`/details/${id}`} state={{ product: productData }}>
          <h3 className="text-base font-semibold text-[#0b1d3a] dark:text-white line-clamp-2">
            {c_name}
          </h3>
        </Link>
        {c_shop && (
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            By {c_shop}
          </p>
        )}
        <div className="flex items-center gap-1 mt-3">
          <div className="flex items-center gap-1 text-white bg-green-600 px-2 py-1 rounded-md text-xs font-bold">
            {c_rating || 4.5}
            <FaStar className="text-[10px]" />
          </div>
          <span className="text-xs text-gray-500 ml-1">
            {c_reviews || 120} Reviews
          </span>
        </div>
        <div className="mt-3 flex items-baseline gap-2 flex-wrap">
          <span className="text-2xl font-bold dark:text-white">
            ₹{price.toLocaleString("en-IN")}
          </span>
          {mrp > price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{mrp.toLocaleString("en-IN")}
            </span>
          )}
          {discount && mrp > price && (
            <span className="text-sm font-semibold text-green-600">
              {discount}
            </span>
          )}
        </div>
        {c_collection && (
          <p className="mt-2 text-sm text-blue-500">{c_collection}</p>
        )}
        <Link
          to={`/details/${id}`}
          state={{ product: productData }}
          className="mt-4 w-full h-10 rounded-lg text-blue-600 flex items-center justify-between text-sm font-semibold"
        >
          <span>View Product</span>
          <span className="text-xl">›</span>
        </Link>
        {isAdmin && handleDelete && (
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link
              to={`/update/${id}`}
              className="h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center gap-2 text-xs font-semibold"
            >
              <FaEdit />
              Update
            </Link>
            <button
              type="button"
              onClick={() => handleDelete(id)}
              className="h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center gap-2 text-xs font-semibold"
            >
              <FaTrash />
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default CourseCard;
