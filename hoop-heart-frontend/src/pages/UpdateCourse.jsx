// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { useNavigate, useParams } from "react-router-dom";
// import { FaEdit, FaArrowLeft, FaLayerGroup } from "react-icons/fa";

// const categories = [
//   { name: "Artificial Jewellery", icon: "💎" },
//   { name: "Handmade Gifts", icon: "🎁" },
//   { name: "Handmade Home Decor", icon: "🏠" },
//   { name: "Women's Beauty & Accessories", icon: "💄" },
//   { name: "Traditional / Ethnic Collection", icon: "🧿" },
//   { name: "Floral Collection", icon: "🌸" },
//   { name: "Discount / Special Offer", icon: "🏷️" },
//   { name: "Handmade Craft Collection", icon: "🧵" },
//   { name: "Valentine's / Love Collection", icon: "💝" },
//   { name: "New Arrivals", icon: "✨" },
// ];

// const UpdateCourse = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const [courseData, setCourseData] = useState({
//     id: "",
//     c_name: "",
//     c_shop: "",
//     c_collection: "",
//     c_category: "",
//     c_price: "",
//     c_mrp: "",
//     c_deliveryCharge: "0",
//     c_deliveryDays: "5",
//     c_returnDays: "10",
//     c_rating: "4.5",
//     c_reviews: "120",
//     c_img: "",
//     c_imgs: [],
//   });

//   const [additionalImages, setAdditionalImages] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     if (!id) return;

//     const loadProduct = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(`http://localhost:3000/course/${id}`);
//         const data = response.data;

//         setCourseData({
//           id: data.id,
//           c_name: data.c_name || "",
//           c_shop: data.c_shop || "",
//           c_collection: data.c_collection || "",
//           c_category: data.c_category || "",
//           c_price: data.c_price ?? "",
//           c_mrp: data.c_mrp ?? data.c_price ?? "",
//           c_deliveryCharge: data.c_deliveryCharge ?? 0,
//           c_deliveryDays: data.c_deliveryDays ?? 5,
//           c_returnDays: data.c_returnDays ?? 10,
//           c_rating: data.c_rating ?? 4.5,
//           c_reviews: data.c_reviews ?? 120,
//           c_img: data.c_img || "",
//           c_imgs: Array.isArray(data.c_imgs) ? data.c_imgs : [],
//         });

//         setAdditionalImages(
//           (Array.isArray(data.c_imgs) ? data.c_imgs : [])
//             .filter((image) => image !== data.c_img)
//             .join("\n"),
//         );
//       } catch (error) {
//         console.error("Load product error:", error);
//         toast.error("Failed to load product");
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadProduct();
//   }, [id]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCourseData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const { c_name, c_shop, c_collection, c_category, c_price, c_mrp, c_img } =
//       courseData;

//     if (
//       !c_name.trim() ||
//       !c_shop.trim() ||
//       !c_collection.trim() ||
//       !c_category.trim() ||
//       !c_price ||
//       !c_mrp ||
//       !c_img.trim()
//     ) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     const price = Number(c_price);
//     const mrp = Number(c_mrp);
//     const rating = Number(courseData.c_rating || 0);

//     if (price <= 0 || mrp <= 0) {
//       toast.error("Price must be greater than 0");
//       return;
//     }

//     if (price > mrp) {
//       toast.error("Selling price cannot be greater than MRP");
//       return;
//     }

//     if (rating < 0 || rating > 5) {
//       toast.error("Rating must be between 0 and 5");
//       return;
//     }

//     try {
//       setSaving(true);

//       const extraImages = additionalImages
//         .split(/\r?\n|,/)
//         .map((image) => image.trim())
//         .filter(Boolean);

//       const images = [...new Set([c_img.trim(), ...extraImages])];

//       await axios.put(`http://localhost:3000/course/${id}`, {
//         id,
//         c_name: c_name.trim(),
//         c_shop: c_shop.trim(),
//         c_collection: c_collection.trim(),
//         c_category: c_category.trim(),
//         c_price: price,
//         c_mrp: mrp,
//         c_deliveryCharge: Number(courseData.c_deliveryCharge || 0),
//         c_deliveryDays: Number(courseData.c_deliveryDays || 5),
//         c_returnDays: Number(courseData.c_returnDays || 10),
//         c_rating: rating,
//         c_reviews: Number(courseData.c_reviews || 0),
//         c_img: c_img.trim(),
//         c_imgs: images,
//       });

//       toast.success("Product updated successfully");
//       window.dispatchEvent(new Event("courseUpdated"));

//       setTimeout(() => {
//         navigate("/designs");
//       }, 500);
//     } catch (error) {
//       console.error("Update product error:", error);
//       toast.error("Update failed");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const inputClass =
//     "w-full h-10 px-3 rounded-lg " +
//     "bg-white dark:bg-slate-800 " +
//     "text-sm text-slate-900 dark:text-slate-100 " +
//     "placeholder-slate-400 dark:placeholder-slate-500 " +
//     "border border-slate-300 dark:border-slate-700 " +
//     "outline-none transition-all duration-200 " +
//     "hover:border-slate-400 dark:hover:border-slate-600 " +
//     "focus:border-blue-500 dark:focus:border-blue-400 " +
//     "focus:ring-2 focus:ring-blue-500/10";

//   const labelClass =
//     "w-full sm:w-1/3 px-3 py-3 bg-slate-50 dark:bg-slate-800/70 " +
//     "text-sm text-slate-700 dark:text-slate-200 font-semibold";

//   const rowClass =
//     "border-b border-slate-200 dark:border-slate-700 last:border-b-0";

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300">
//         Loading product...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center px-3 py-6 bg-slate-50 dark:bg-slate-950">
//       <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl">
//         {/* HEADER */}
//         <div className="px-5 py-5 border-b border-slate-200 dark:border-slate-700">
//           <div className="flex items-center justify-between gap-3">
//             <button
//               type="button"
//               onClick={() => navigate("/designs")}
//               className="flex items-center gap-2 h-9 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm transition"
//             >
//               <FaArrowLeft className="text-xs" />
//               <span>Back</span>
//             </button>

//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20">
//                 <FaEdit className="text-blue-600 dark:text-blue-400" />
//               </div>
//               <div>
//                 <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
//                   Update Product
//                 </h2>
//                 <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
//                   Update your product information
//                 </p>
//               </div>
//             </div>

//             <div className="w-12" />
//           </div>
//         </div>

//         {/* FORM */}
//         <form onSubmit={handleSubmit} className="p-4 sm:p-5">
//           <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
//             <table className="w-full border-collapse">
//               <tbody>
//                 <tr className={rowClass}>
//                   <td className={labelClass}>
//                     Product Name <span className="text-red-500">*</span>
//                   </td>
//                   <td className="px-3 py-2">
//                     <input
//                       name="c_name"
//                       value={courseData.c_name}
//                       onChange={handleChange}
//                       placeholder="Enter product name"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>
//                     Shop Name <span className="text-red-500">*</span>
//                   </td>
//                   <td className="px-3 py-2">
//                     <input
//                       name="c_shop"
//                       value={courseData.c_shop}
//                       onChange={handleChange}
//                       placeholder="Enter shop name"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>
//                     Collection <span className="text-red-500">*</span>
//                   </td>
//                   <td className="px-3 py-2">
//                     <input
//                       name="c_collection"
//                       value={courseData.c_collection}
//                       onChange={handleChange}
//                       placeholder="Enter collection"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 {/* CATEGORY */}
//                 <tr className={rowClass}>
//                   <td className={labelClass}>
//                     <div className="flex items-center gap-2">
//                       <FaLayerGroup className="text-blue-500" />
//                       <span>Category</span>
//                       <span className="text-red-500">*</span>
//                     </div>
//                   </td>
//                   <td className="px-3 py-2">
//                     <select
//                       name="c_category"
//                       value={courseData.c_category}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="">Select a category</option>
//                       {categories.map((category) => (
//                         <option key={category.name} value={category.name}>
//                           {category.icon} {category.name}
//                         </option>
//                       ))}
//                     </select>
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>
//                     MRP (₹) <span className="text-red-500">*</span>
//                   </td>
//                   <td className="px-3 py-2">
//                     <input
//                       type="number"
//                       min="0"
//                       name="c_mrp"
//                       value={courseData.c_mrp}
//                       onChange={handleChange}
//                       placeholder="Enter MRP"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>
//                     Selling Price (₹) <span className="text-red-500">*</span>
//                   </td>
//                   <td className="px-3 py-2">
//                     <input
//                       type="number"
//                       min="0"
//                       name="c_price"
//                       value={courseData.c_price}
//                       onChange={handleChange}
//                       placeholder="Enter selling price"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>Delivery Charge (₹)</td>
//                   <td className="px-3 py-2">
//                     <input
//                       type="number"
//                       min="0"
//                       name="c_deliveryCharge"
//                       value={courseData.c_deliveryCharge}
//                       onChange={handleChange}
//                       placeholder="0"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>Delivery Days</td>
//                   <td className="px-3 py-2">
//                     <input
//                       type="number"
//                       min="1"
//                       name="c_deliveryDays"
//                       value={courseData.c_deliveryDays}
//                       onChange={handleChange}
//                       placeholder="5"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>Return Days</td>
//                   <td className="px-3 py-2">
//                     <input
//                       type="number"
//                       min="0"
//                       name="c_returnDays"
//                       value={courseData.c_returnDays}
//                       onChange={handleChange}
//                       placeholder="10"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>Rating</td>
//                   <td className="px-3 py-2">
//                     <input
//                       type="number"
//                       min="0"
//                       max="5"
//                       step="0.1"
//                       name="c_rating"
//                       value={courseData.c_rating}
//                       onChange={handleChange}
//                       placeholder="4.5"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>Reviews</td>
//                   <td className="px-3 py-2">
//                     <input
//                       type="number"
//                       min="0"
//                       name="c_reviews"
//                       value={courseData.c_reviews}
//                       onChange={handleChange}
//                       placeholder="120"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr className={rowClass}>
//                   <td className={labelClass}>
//                     Main Image URL <span className="text-red-500">*</span>
//                   </td>
//                   <td className="px-3 py-2">
//                     <input
//                       type="url"
//                       name="c_img"
//                       value={courseData.c_img}
//                       onChange={handleChange}
//                       placeholder="https://example.com/image.jpg"
//                       className={inputClass}
//                     />
//                   </td>
//                 </tr>

//                 <tr>
//                   <td className={`${labelClass} align-top`}>
//                     <div>Additional Images</div>
//                     <p className="text-[11px] font-normal text-slate-500 dark:text-slate-400 mt-1">
//                       One image URL per line
//                     </p>
//                   </td>
//                   <td className="px-3 py-2">
//                     <textarea
//                       value={additionalImages}
//                       onChange={(e) => setAdditionalImages(e.target.value)}
//                       rows="3"
//                       placeholder="One image URL per line"
//                       className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 border border-slate-300 dark:border-slate-700 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
//                     />
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>

//           {/* BUTTONS */}
//           <div className="mt-4 flex flex-col-reverse sm:flex-row justify-center gap-2">
//             <button
//               type="button"
//               onClick={() => navigate("/designs")}
//               className="w-full sm:w-auto min-w-40 h-10 px-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={saving}
//               className="w-full sm:w-auto min-w-48 h-10 px-6 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//             >
//               {saving ? (
//                 <>
//                   <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                   Saving...
//                 </>
//               ) : (
//                 <>
//                   <FaEdit />
//                   Update Product
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default UpdateCourse;

import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { FaEdit, FaArrowLeft, FaLayerGroup } from "react-icons/fa";

const categories = [
  { name: "Artificial Jewellery", icon: "💎" },
  { name: "Handmade Gifts", icon: "🎁" },
  { name: "Handmade Home Decor", icon: "🏠" },
  { name: "Women's Beauty & Accessories", icon: "💄" },
  { name: "Traditional / Ethnic Collection", icon: "🧿" },
  { name: "Floral Collection", icon: "🌸" },
  { name: "Discount / Special Offer", icon: "🏷️" },
  { name: "Handmade Craft Collection", icon: "🧵" },
  { name: "Valentine's / Love Collection", icon: "💝" },
  { name: "New Arrivals", icon: "✨" },
];

const UpdateCourse = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [courseData, setCourseData] = useState({
    id: "",
    c_name: "",
    c_shop: "",
    c_collection: "",
    c_category: "",
    c_stock: "10",
    c_status: "active",
    c_price: "",
    c_mrp: "",
    c_deliveryCharge: "0",
    c_deliveryDays: "5",
    c_returnDays: "10",
    c_rating: "4.5",
    c_reviews: "120",
    c_img: "",
    c_imgs: [],
  });

  const [additionalImages, setAdditionalImages] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;

    const loadProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://abhira-aura-api.onrender.com/course/${id}`,
        );
        const data = response.data;

        setCourseData({
          id: data.id,
          c_name: data.c_name || "",
          c_shop: data.c_shop || "",
          c_collection: data.c_collection || "",
          c_category: data.c_category || "",
          c_stock: data.c_stock ?? 10,
          c_status: data.c_status || "active",
          c_price: data.c_price ?? "",
          c_mrp: data.c_mrp ?? data.c_price ?? "",
          c_deliveryCharge: data.c_deliveryCharge ?? 0,
          c_deliveryDays: data.c_deliveryDays ?? 5,
          c_returnDays: data.c_returnDays ?? 10,
          c_rating: data.c_rating ?? 4.5,
          c_reviews: data.c_reviews ?? 120,
          c_img: data.c_img || "",
          c_imgs: Array.isArray(data.c_imgs) ? data.c_imgs : [],
        });

        setAdditionalImages(
          (Array.isArray(data.c_imgs) ? data.c_imgs : [])
            .filter((image) => image !== data.c_img)
            .join("\n"),
        );
      } catch (error) {
        console.error("Load product error:", error);
        toast.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourseData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { c_name, c_shop, c_collection, c_category, c_price, c_mrp, c_img } =
      courseData;

    if (
      !c_name.trim() ||
      !c_shop.trim() ||
      !c_collection.trim() ||
      !c_category.trim() ||
      !c_price ||
      !c_mrp ||
      !c_img.trim()
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    const price = Number(c_price);
    const mrp = Number(c_mrp);
    const rating = Number(courseData.c_rating || 0);

    if (price <= 0 || mrp <= 0) {
      toast.error("Price must be greater than 0");
      return;
    }

    if (price > mrp) {
      toast.error("Selling price cannot be greater than MRP");
      return;
    }

    if (rating < 0 || rating > 5) {
      toast.error("Rating must be between 0 and 5");
      return;
    }

    try {
      setSaving(true);

      const extraImages = additionalImages
        .split(/\r?\n|,/)
        .map((image) => image.trim())
        .filter(Boolean);

      const images = [...new Set([c_img.trim(), ...extraImages])];

      await axios.put(`https://abhira-aura-api.onrender.com/course/${id}`, {
        id,
        c_name: c_name.trim(),
        c_shop: c_shop.trim(),
        c_collection: c_collection.trim(),
        c_category: c_category.trim(),
        c_stock: Math.max(0, Number(courseData.c_stock || 0)),
        c_status: courseData.c_status === "hidden" ? "hidden" : "active",
        c_price: price,
        c_mrp: mrp,
        c_deliveryCharge: Number(courseData.c_deliveryCharge || 0),
        c_deliveryDays: Number(courseData.c_deliveryDays || 5),
        c_returnDays: Number(courseData.c_returnDays || 10),
        c_rating: rating,
        c_reviews: Number(courseData.c_reviews || 0),
        c_img: c_img.trim(),
        c_imgs: images,
      });

      toast.success("Product updated successfully");
      window.dispatchEvent(new Event("courseUpdated"));

      setTimeout(() => {
        navigate("/designs");
      }, 500);
    } catch (error) {
      console.error("Update product error:", error);
      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full h-10 px-3 rounded-lg " +
    "bg-white dark:bg-slate-800 " +
    "text-sm text-slate-900 dark:text-slate-100 " +
    "placeholder-slate-400 dark:placeholder-slate-500 " +
    "border border-slate-300 dark:border-slate-700 " +
    "appearance-none outline-none transition-all duration-200 " +
    "hover:border-slate-400 dark:hover:border-slate-600 " +
    "focus:border-blue-500 dark:focus:border-blue-400 " +
    "focus:ring-2 focus:ring-blue-500/10";

  const labelClass =
    "w-full sm:w-1/3 px-3 py-3 bg-slate-50 dark:bg-slate-800/70 " +
    "text-sm text-slate-700 dark:text-slate-200 font-semibold";

  const rowClass =
    "border-b border-slate-200 dark:border-slate-700 last:border-b-0";

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300">
        Loading product...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-3 py-6 bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-5xl overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl">
        {/* HEADER */}
        <div className="px-5 py-5 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate("/designs")}
              className="flex items-center gap-2 h-9 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm transition"
            >
              <FaArrowLeft className="text-xs" />
              <span>Back</span>
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20">
                <FaEdit className="text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Update Product
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Update your product information
                </p>
              </div>
            </div>

            <div className="w-12" />
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full border-collapse">
              <tbody>
                <tr className={rowClass}>
                  <td className={labelClass}>
                    Product Name <span className="text-red-500">*</span>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      name="c_name"
                      value={courseData.c_name}
                      onChange={handleChange}
                      placeholder="Enter product name"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>
                    Shop Name <span className="text-red-500">*</span>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      name="c_shop"
                      value={courseData.c_shop}
                      onChange={handleChange}
                      placeholder="Enter shop name"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>
                    Collection <span className="text-red-500">*</span>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      name="c_collection"
                      value={courseData.c_collection}
                      onChange={handleChange}
                      placeholder="Enter collection"
                      className={inputClass}
                    />
                  </td>
                </tr>

                {/* CATEGORY */}
                <tr className={rowClass}>
                  <td className={labelClass}>
                    <div className="flex items-center gap-2">
                      <FaLayerGroup className="text-blue-500" />
                      <span>Category</span>
                      <span className="text-red-500">*</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <select
                      name="c_category"
                      value={courseData.c_category}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category.name} value={category.name}>
                          {category.icon} {category.name}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>
                    <div className="flex items-center gap-2">
                      <span>📦</span>
                      <span>Stock Quantity</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      name="c_stock"
                      value={courseData.c_stock}
                      onChange={handleChange}
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      className={inputClass}
                      placeholder="Enter stock quantity"
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      0 = Out of stock • 1–5 = Only X left • 6–10 = X available
                      • 11+ = In stock
                    </p>
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>
                    <div className="flex items-center gap-2">
                      <span>👁️</span>
                      <span>Product Status</span>
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <select
                      name="c_status"
                      value={courseData.c_status}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="active">
                        Active — visible to customers
                      </option>
                      <option value="hidden">
                        Hidden — only visible to admin
                      </option>
                    </select>
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>
                    MRP (₹) <span className="text-red-500">*</span>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_mrp"
                      value={courseData.c_mrp}
                      onChange={handleChange}
                      placeholder="Enter MRP"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>
                    Selling Price (₹) <span className="text-red-500">*</span>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_price"
                      value={courseData.c_price}
                      onChange={handleChange}
                      placeholder="Enter selling price"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>Delivery Charge (₹)</td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_deliveryCharge"
                      value={courseData.c_deliveryCharge}
                      onChange={handleChange}
                      placeholder="0"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>Delivery Days</td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="1"
                      name="c_deliveryDays"
                      value={courseData.c_deliveryDays}
                      onChange={handleChange}
                      placeholder="5"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>Return Days</td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_returnDays"
                      value={courseData.c_returnDays}
                      onChange={handleChange}
                      placeholder="10"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>Rating</td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      max="5"
                      step="0.1"
                      name="c_rating"
                      value={courseData.c_rating}
                      onChange={handleChange}
                      placeholder="4.5"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>Reviews</td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_reviews"
                      value={courseData.c_reviews}
                      onChange={handleChange}
                      placeholder="120"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr className={rowClass}>
                  <td className={labelClass}>
                    Main Image URL <span className="text-red-500">*</span>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="url"
                      name="c_img"
                      value={courseData.c_img}
                      onChange={handleChange}
                      placeholder="https://example.com/image.jpg"
                      className={inputClass}
                    />
                  </td>
                </tr>

                <tr>
                  <td className={`${labelClass} align-top`}>
                    <div>Additional Images</div>
                    <p className="text-[11px] font-normal text-slate-500 dark:text-slate-400 mt-1">
                      One image URL per line
                    </p>
                  </td>
                  <td className="px-3 py-2">
                    <textarea
                      value={additionalImages}
                      onChange={(e) => setAdditionalImages(e.target.value)}
                      rows="3"
                      placeholder="One image URL per line"
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 border border-slate-300 dark:border-slate-700 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* BUTTONS */}
          <div className="mt-4 flex flex-col-reverse sm:flex-row justify-center gap-2">
            <button
              type="button"
              onClick={() => navigate("/designs")}
              className="w-full sm:w-auto min-w-40 h-10 px-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto min-w-48 h-10 px-6 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Saving...
                </>
              ) : (
                <>
                  <FaEdit />
                  Update Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateCourse;
