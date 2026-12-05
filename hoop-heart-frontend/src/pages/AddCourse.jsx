// import axios from "axios";
// import React, { useState } from "react";
// import { v4 as rId } from "uuid";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import {
//   FaPlus,
//   FaBoxOpen,
//   FaRupeeSign,
//   FaTruck,
//   FaUndo,
//   FaStar,
//   FaImage,
//   FaStore,
//   FaLayerGroup,
//   FaSave,
//   FaArrowLeft,
// } from "react-icons/fa";

// const AddCourse = () => {
//   const navigate = useNavigate();

//   const [courseData, setCourseData] = useState({
//     id: rId(),
//     c_name: "",
//     c_shop: "",
//     c_collection: "",
//     c_price: "",
//     c_mrp: "",
//     c_deliveryCharge: "0",
//     c_deliveryDays: "5",
//     c_returnDays: "10",
//     c_rating: "4.5",
//     c_reviews: "120",
//     c_img: "",
//     c_imgs: "",
//   });

//   const [saving, setSaving] = useState(false);

//   const handleChange = (e) => {
//     setCourseData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const { c_name, c_shop, c_collection, c_price, c_mrp, c_img } = courseData;

//     if (
//       !c_name.trim() ||
//       !c_shop.trim() ||
//       !c_collection.trim() ||
//       !c_price ||
//       !c_mrp ||
//       !c_img.trim()
//     ) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     const price = Number(c_price);
//     const mrp = Number(c_mrp);

//     if (price <= 0 || mrp <= 0) {
//       toast.error("Price must be greater than 0");
//       return;
//     }

//     if (price > mrp) {
//       toast.error("Selling price cannot be greater than MRP");
//       return;
//     }

//     const rating = Number(courseData.c_rating || 0);

//     if (rating < 0 || rating > 5) {
//       toast.error("Rating must be between 0 and 5");
//       return;
//     }

//     try {
//       setSaving(true);

//       const imageList = courseData.c_imgs
//         .split(/\r?\n|,/)
//         .map((url) => url.trim())
//         .filter(Boolean);

//       const finalImages = [
//         ...new Set([c_img.trim(), ...imageList].filter(Boolean)),
//       ];

//       const product = {
//         id: courseData.id,

//         c_name: c_name.trim(),
//         c_shop: c_shop.trim(),
//         c_collection: c_collection.trim(),

//         c_price: price,
//         c_mrp: mrp,

//         c_deliveryCharge: Number(courseData.c_deliveryCharge || 0),

//         c_deliveryDays: Number(courseData.c_deliveryDays || 5),

//         c_returnDays: Number(courseData.c_returnDays || 10),

//         c_rating: rating,

//         c_reviews: Number(courseData.c_reviews || 0),

//         c_img: c_img.trim(),

//         c_imgs: finalImages,
//       };

//       await axios.post("http://localhost:3000/course", product);

//       toast.success("Product added successfully");

//       setTimeout(() => {
//         navigate("/designs");
//       }, 500);
//     } catch (error) {
//       console.error("Add product error:", error);
//       toast.error("Error adding product");
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div
//       className="
//         min-h-screen
//         px-4
//         py-8
//         sm:px-6
//         lg:px-8

//         bg-[#EEF3FF]
//         dark:bg-[#0b1220]

//         text-slate-900
//         dark:text-slate-100

//         transition-colors
//         duration-300
//       "
//     >
//       <div className="mx-auto max-w-5xl">
//         {/* ================= TOP BAR ================= */}

//         <div className="mb-5 flex items-center justify-between gap-3">
//           <button
//             type="button"
//             onClick={() => navigate(-1)}
//             className="
//               inline-flex
//               items-center
//               gap-2
//               rounded-xl

//               border
//               border-slate-300
//               dark:border-slate-700

//               bg-white
//               dark:bg-[#172033]

//               px-4
//               py-2.5

//               text-sm
//               font-semibold

//               text-slate-700
//               dark:text-slate-200

//               hover:bg-slate-50
//               dark:hover:bg-[#1e2a40]

//               transition
//             "
//           >
//             <FaArrowLeft />
//             Back
//           </button>

//           <div
//             className="
//               hidden
//               sm:flex
//               items-center
//               gap-2

//               rounded-full

//               bg-blue-50
//               dark:bg-blue-500/10

//               px-4
//               py-2

//               text-sm
//               font-semibold

//               text-blue-700
//               dark:text-blue-400
//             "
//           >
//             <FaBoxOpen />
//             Product Management
//           </div>
//         </div>

//         {/* ================= MAIN CARD ================= */}

//         <form
//           onSubmit={handleSubmit}
//           className="
//             overflow-hidden
//             rounded-3xl

//             border
//             border-[#D6E3FF]
//             dark:border-[#33476b]

//             bg-white
//             dark:bg-[#111a2b]

//             shadow-xl

//             transition-colors
//             duration-300
//           "
//         >
//           {/* ================= HEADER ================= */}

//           <div
//             className="
//               border-b
//               border-slate-200
//               dark:border-slate-700

//               px-6
//               py-7

//               sm:px-10
//               sm:py-9
//             "
//           >
//             <div className="flex items-center justify-center gap-4">
//               <div
//                 className="
//                   flex
//                   h-14
//                   w-14
//                   shrink-0
//                   items-center
//                   justify-center

//                   rounded-2xl

//                   bg-blue-50
//                   dark:bg-blue-500/10

//                   text-blue-600
//                   dark:text-blue-400
//                 "
//               >
//                 <FaPlus className="text-xl" />
//               </div>

//               <div>
//                 <h1
//                   className="
//                     text-2xl
//                     sm:text-3xl
//                     font-bold

//                     text-[#172033]
//                     dark:text-white
//                   "
//                 >
//                   Add Product
//                 </h1>

//                 <p
//                   className="
//                     mt-1
//                     text-sm

//                     text-slate-500
//                     dark:text-slate-400
//                   "
//                 >
//                   Add a new product to your Abhira & Aura store
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* ================= TABLE ================= */}

//           <div className="p-5 sm:p-8">
//             <div
//               className="
//                 overflow-hidden
//                 rounded-2xl

//                 border-2
//                 border-[#DCE6F8]
//                 dark:border-[#33476b]
//               "
//             >
//               <table className="w-full border-collapse">
//                 <tbody>
//                   {/* PRODUCT NAME */}

//                   <FormRow label="Product Name" required>
//                     <Input
//                       name="c_name"
//                       value={courseData.c_name}
//                       onChange={handleChange}
//                       placeholder="Enter product name"
//                     />
//                   </FormRow>

//                   {/* SHOP */}

//                   <FormRow label="Shop Name" required>
//                     <Input
//                       name="c_shop"
//                       value={courseData.c_shop}
//                       onChange={handleChange}
//                       placeholder="Enter shop name"
//                     />
//                   </FormRow>

//                   {/* COLLECTION */}

//                   <FormRow label="Collection" required>
//                     <Input
//                       name="c_collection"
//                       value={courseData.c_collection}
//                       onChange={handleChange}
//                       placeholder="e.g. recently"
//                     />
//                   </FormRow>

//                   {/* MRP */}

//                   <FormRow label="MRP (₹)" icon={<FaRupeeSign />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_mrp"
//                       value={courseData.c_mrp}
//                       onChange={handleChange}
//                       placeholder="Example: 499"
//                     />
//                   </FormRow>

//                   {/* SELLING PRICE */}

//                   <FormRow label="Selling Price (₹)" icon={<FaRupeeSign />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_price"
//                       value={courseData.c_price}
//                       onChange={handleChange}
//                       placeholder="Example: 399"
//                     />
//                   </FormRow>

//                   {/* DELIVERY CHARGE */}

//                   <FormRow label="Delivery Charge (₹)" icon={<FaTruck />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_deliveryCharge"
//                       value={courseData.c_deliveryCharge}
//                       onChange={handleChange}
//                       placeholder="0 for FREE"
//                     />
//                   </FormRow>

//                   {/* DELIVERY DAYS */}

//                   <FormRow label="Delivery Days" icon={<FaTruck />}>
//                     <Input
//                       type="number"
//                       min="1"
//                       name="c_deliveryDays"
//                       value={courseData.c_deliveryDays}
//                       onChange={handleChange}
//                       placeholder="Example: 5"
//                     />
//                   </FormRow>

//                   {/* RETURN DAYS */}

//                   <FormRow label="Return Days" icon={<FaUndo />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_returnDays"
//                       value={courseData.c_returnDays}
//                       onChange={handleChange}
//                       placeholder="Example: 10"
//                     />
//                   </FormRow>

//                   {/* RATING */}

//                   <FormRow label="Rating" icon={<FaStar />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       max="5"
//                       step="0.1"
//                       name="c_rating"
//                       value={courseData.c_rating}
//                       onChange={handleChange}
//                       placeholder="4.5"
//                     />
//                   </FormRow>

//                   {/* REVIEWS */}

//                   <FormRow label="Reviews" icon={<FaStar />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_reviews"
//                       value={courseData.c_reviews}
//                       onChange={handleChange}
//                       placeholder="120"
//                     />
//                   </FormRow>

//                   {/* MAIN IMAGE */}

//                   <FormRow label="Main Image URL" icon={<FaImage />}>
//                     <Input
//                       type="url"
//                       name="c_img"
//                       value={courseData.c_img}
//                       onChange={handleChange}
//                       placeholder="https://example.com/product.jpg"
//                     />
//                   </FormRow>

//                   {/* ADDITIONAL IMAGES */}

//                   <tr
//                     className="
//                       border-b
//                       border-[#E5ECF8]
//                       dark:border-[#33476b]
//                     "
//                   >
//                     <td
//                       className="
//                         w-1/3
//                         align-top

//                         px-4
//                         py-5

//                         bg-[#F3F6FC]
//                         dark:bg-[#172033]

//                         font-semibold

//                         text-[#172033]
//                         dark:text-white

//                         sm:px-6
//                       "
//                     >
//                       <div className="flex items-center gap-2">
//                         <FaImage
//                           className="
//                             text-blue-600
//                             dark:text-blue-400
//                           "
//                         />
//                         Additional Images
//                       </div>

//                       <p
//                         className="
//                           mt-1
//                           text-xs
//                           font-normal

//                           text-slate-500
//                           dark:text-slate-400
//                         "
//                       >
//                         One image URL per line
//                       </p>
//                     </td>

//                     <td
//                       className="
//                         px-4
//                         py-4

//                         bg-white
//                         dark:bg-[#111a2b]

//                         sm:px-6
//                       "
//                     >
//                       <textarea
//                         name="c_imgs"
//                         value={courseData.c_imgs}
//                         onChange={handleChange}
//                         rows="5"
//                         placeholder={`https://image1.jpg
// https://image2.jpg
// https://image3.jpg`}
//                         className="
//                           w-full

//                           rounded-xl

//                           border-2
//                           border-[#DCE6F8]
//                           dark:border-[#33476b]

//                           bg-white
//                           dark:bg-[#172033]

//                           px-4
//                           py-3

//                           text-slate-900
//                           dark:text-white

//                           placeholder:text-slate-400
//                           dark:placeholder:text-slate-500

//                           outline-none

//                           focus:border-blue-500
//                           dark:focus:border-blue-400

//                           focus:ring-2
//                           focus:ring-blue-500/20

//                           resize-none

//                           transition
//                         "
//                       />
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>

//             {/* ================= IMAGE PREVIEW ================= */}
//             {/*
//             {courseData.c_img && (
//               <div
//                 className="
//                   mt-5

//                   rounded-2xl

//                   border
//                   border-slate-200
//                   dark:border-slate-700

//                   bg-slate-50
//                   dark:bg-[#0d1525]

//                   p-4
//                 "
//               >
//                 <div className="flex items-center gap-2 mb-3">
//                   <FaImage
//                     className="
//                       text-blue-600
//                       dark:text-blue-400
//                     "
//                   />

//                   <p
//                     className="
//                       text-sm
//                       font-semibold

//                       text-slate-800
//                       dark:text-slate-200
//                     "
//                   >
//                     Main Image Preview
//                   </p>
//                 </div>

//                 <div
//                   className="
//                     h-48
//                     w-full
//                     overflow-hidden
//                     rounded-xl

//                     border
//                     border-slate-200
//                     dark:border-slate-700

//                     bg-white
//                   "
//                 >
//                   <img
//                     src={courseData.c_img}
//                     alt="Product preview"
//                     className="h-full w-full object-contain"
//                     onError={(e) => {
//                       e.currentTarget.style.display = "none";
//                     }}
//                   />
//                 </div>
//               </div>
//             )} */}

//             {/* ================= BUTTON ================= */}

//             <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => navigate(-1)}
//                 className="
//                   inline-flex
//                   items-center
//                   justify-center
//                   gap-2

//                   h-12
//                   px-7

//                   rounded-xl

//                   border
//                   border-slate-300
//                   dark:border-slate-600

//                   bg-white
//                   dark:bg-[#172033]

//                   text-slate-700
//                   dark:text-slate-200

//                   font-semibold

//                   hover:bg-slate-100
//                   dark:hover:bg-[#1e2a40]

//                   transition
//                 "
//               >
//                 <FaArrowLeft />
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="
//                   inline-flex
//                   items-center
//                   justify-center
//                   gap-2

//                   min-w-52
//                   h-12
//                   px-7

//                   rounded-xl

//                   bg-blue-600
//                   hover:bg-blue-700
//                   dark:bg-blue-600
//                   dark:hover:bg-blue-500

//                   text-white

//                   font-semibold

//                   shadow-lg
//                   shadow-blue-600/20

//                   disabled:cursor-not-allowed
//                   disabled:opacity-60

//                   transition
//                 "
//               >
//                 {saving ? (
//                   <>
//                     <span
//                       className="
//                         h-5
//                         w-5
//                         animate-spin
//                         rounded-full
//                         border-2
//                         border-white
//                         border-t-transparent
//                       "
//                     />
//                     Saving...
//                   </>
//                 ) : (
//                   <>
//                     <FaSave />
//                     Add Product
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// /* =========================================================
//   FORM ROW
// ========================================================= */

// const FormRow = ({ label, icon, required, children }) => {
//   return (
//     <tr
//       className="
//         border-b
//         border-[#E5ECF8]
//         dark:border-[#33476b]

//         last:border-b-0
//       "
//     >
//       <td
//         className="
//           w-1/3
//           px-4
//           py-5
//           align-middle

//           bg-[#F3F6FC]
//           dark:bg-[#172033]

//           font-semibold

//           text-[#172033]
//           dark:text-white

//           sm:px-6
//         "
//       >
//         <div className="flex items-center gap-2">
//           {icon && (
//             <span
//               className="
//                 text-blue-600
//                 dark:text-blue-400
//               "
//             >
//               {icon}
//             </span>
//           )}

//           <span>{label}</span>

//           {required && <span className="text-red-500">*</span>}
//         </div>
//       </td>

//       <td
//         className="
//           px-4
//           py-4

//           bg-white
//           dark:bg-[#111a2b]

//           sm:px-6
//         "
//       >
//         {children}
//       </td>
//     </tr>
//   );
// };

// /* =========================================================
//   INPUT
// ========================================================= */

// const Input = ({
//   type = "text",
//   name,
//   value,
//   onChange,
//   placeholder,
//   min,
//   max,
//   step,
// }) => {
//   return (
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       min={min}
//       max={max}
//       step={step}
//       className="
//         w-full
//         h-12

//         rounded-xl

//         border-2
//         border-[#DCE6F8]
//         dark:border-[#33476b]

//         bg-white
//         dark:bg-[#172033]

//         px-4

//         text-slate-900
//         dark:text-white

//         placeholder:text-slate-400
//         dark:placeholder:text-slate-500

//         outline-none

//         focus:border-blue-500
//         dark:focus:border-blue-400

//         focus:ring-2
//         focus:ring-blue-500/20

//         transition
//       "
//     />
//   );
// };

// export default AddCourse;

// import axios from "axios";

// import React, { useState } from "react";

// import { v4 as rId } from "uuid";

// import toast from "react-hot-toast";

// import { useNavigate } from "react-router-dom";

// import {
//   FaPlus,
//   FaBoxOpen,
//   FaRupeeSign,
//   FaTruck,
//   FaUndo,
//   FaStar,
//   FaImage,
//   FaStore,
//   FaLayerGroup,
//   FaSave,
//   FaArrowLeft,
// } from "react-icons/fa";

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

// const AddCourse = () => {
//   const navigate = useNavigate();

//   const [courseData, setCourseData] = useState({
//     id: rId(),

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

//     c_imgs: "",
//   });

//   const [saving, setSaving] = useState(false);

//   const handleChange = (e) => {
//     setCourseData((prev) => ({
//       ...prev,

//       [e.target.name]: e.target.value,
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

//     if (price <= 0 || mrp <= 0) {
//       toast.error("Price must be greater than 0");

//       return;
//     }

//     if (price > mrp) {
//       toast.error("Selling price cannot be greater than MRP");

//       return;
//     }

//     const rating = Number(courseData.c_rating || 0);

//     if (rating < 0 || rating > 5) {
//       toast.error("Rating must be between 0 and 5");

//       return;
//     }

//     try {
//       setSaving(true);

//       const imageList = courseData.c_imgs

//         .split(/\r?\n|,/)

//         .map((url) => url.trim())

//         .filter(Boolean);

//       const finalImages = [
//         ...new Set([c_img.trim(), ...imageList].filter(Boolean)),
//       ];

//       const product = {
//         id: courseData.id,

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

//         c_imgs: finalImages,
//       };

//       await axios.post("http://localhost:3000/course", product);

//       toast.success("Product added successfully");

//       setTimeout(() => {
//         navigate("/designs");
//       }, 500);
//     } catch (error) {
//       console.error("Add product error:", error);

//       toast.error("Error adding product");
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div
//       className="

//           min-h-screen

//           px-3

//           py-3

//           sm:px-4

//           lg:px-8

//           bg-[#EEF3FF]

//           dark:bg-[#0b1220]

//           text-slate-900

//           dark:text-slate-100

//           transition-colors

//           duration-300

//         "
//     >
//       <div className="mx-auto max-w-4xl">
//         {/* ================= TOP BAR ================= */}

//         <div className="mb-5 flex items-center justify-between gap-3">
//           <button
//             type="button"
//             onClick={() => navigate(-1)}
//             className="

//                 inline-flex

//                 items-center

//                 gap-1

//                 rounded-lg

//                 border

//                 border-slate-300

//                 dark:border-slate-700

//                 bg-white

//                 dark:bg-[#172033]

//                 px-4

//                 py-2.5

//                 text-sm

//                 font-semibold

//                 text-slate-700

//                 dark:text-slate-200

//                 hover:bg-slate-50

//                 dark:hover:bg-[#1e2a40]

//                 transition

//               "
//           >
//             <FaArrowLeft />
//             Back
//           </button>

//           <div
//             className="

//                 hidden

//                 sm:flex

//                 items-center

//                 gap-2

//                 rounded-full

//                 bg-blue-50

//                 dark:bg-blue-500/10

//                 px-4

//                 py-2

//                 text-sm

//                 font-semibold

//                 text-blue-700

//                 dark:text-blue-400

//               "
//           >
//             <FaBoxOpen />
//             Product Management
//           </div>
//         </div>

//         {/* ================= MAIN CARD ================= */}

//         <form
//           onSubmit={handleSubmit}
//           className="

//               overflow-hidden

//               rounded-3xl

//               border

//               border-[#D6E3FF]

//               dark:border-[#33476b]

//               bg-white

//               dark:bg-[#111a2b]

//               shadow-xl

//               transition-colors

//               duration-300

//             "
//         >
//           {/* ================= HEADER ================= */}

//           <div
//             className="

//                 border-b

//                 border-slate-200

//                 dark:border-slate-700

//                 px-5

//                 py-6

//                 sm:px-8

//                 sm:py-7

//               "
//           >
//             <div className="flex items-center justify-center gap-4">
//               <div
//                 className="

//                     flex

//                     h-14

//                     w-14

//                     shrink-0

//                     items-center

//                     justify-center

//                     rounded-2xl

//                     bg-blue-50

//                     dark:bg-blue-500/10

//                     text-blue-600

//                     dark:text-blue-400

//                   "
//               >
//                 <FaPlus className="text-lg" />
//               </div>

//               <div>
//                 <h1
//                   className="

//                       text-2xl

//                       sm:text-3xl

//                       font-bold

//                       text-[#172033]

//                       dark:text-white

//                     "
//                 >
//                   Add Product
//                 </h1>

//                 <p
//                   className="

//                       mt-1

//                       text-sm

//                       text-slate-500

//                       dark:text-slate-400

//                     "
//                 >
//                   Add a new product to your Abhira & Aura store
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* ================= TABLE ================= */}

//           <div className="p-3 sm:p-4">
//             <div
//               className="

//                   overflow-hidden

//                   rounded-2xl

//                   border-2

//                   border-[#DCE6F8]

//                   dark:border-[#33476b]

//                 "
//             >
//               <table className="w-full border-collapse">
//                 <tbody>
//                   {/* PRODUCT NAME */}

//                   <FormRow label="Product Name" required>
//                     <Input
//                       name="c_name"
//                       value={courseData.c_name}
//                       onChange={handleChange}
//                       placeholder="Enter product name"
//                     />
//                   </FormRow>

//                   {/* SHOP */}

//                   <FormRow label="Shop Name" required>
//                     <Input
//                       name="c_shop"
//                       value={courseData.c_shop}
//                       onChange={handleChange}
//                       placeholder="Enter shop name"
//                     />
//                   </FormRow>

//                   {/* COLLECTION */}

//                   <FormRow label="Collection" required>
//                     <Input
//                       name="c_collection"
//                       value={courseData.c_collection}
//                       onChange={handleChange}
//                       placeholder="e.g. recently"
//                     />
//                   </FormRow>

//                   <FormRow label="Category" required icon={<FaLayerGroup />}>
//                     <select
//                       name="c_category"
//                       value={courseData.c_category}
//                       onChange={handleChange}
//                       className="w-full h-9 rounded-lg border-2 border-[#DCE6F8] dark:border-[#33476b] bg-white dark:bg-[#172033] px-3 text-slate-900 dark:text-white outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
//                     >
//                       <option value="">Select a category</option>

//                       {categories.map((category) => (
//                         <option key={category.name} value={category.name}>
//                           {category.icon} {category.name}
//                         </option>
//                       ))}
//                     </select>
//                   </FormRow>

//                   {/* MRP */}

//                   <FormRow label="MRP (₹)" icon={<FaRupeeSign />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_mrp"
//                       value={courseData.c_mrp}
//                       onChange={handleChange}
//                       placeholder="Example: 499"
//                     />
//                   </FormRow>

//                   {/* SELLING PRICE */}

//                   <FormRow label="Selling Price (₹)" icon={<FaRupeeSign />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_price"
//                       value={courseData.c_price}
//                       onChange={handleChange}
//                       placeholder="Example: 399"
//                     />
//                   </FormRow>

//                   {/* DELIVERY CHARGE */}

//                   <FormRow label="Delivery Charge (₹)" icon={<FaTruck />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_deliveryCharge"
//                       value={courseData.c_deliveryCharge}
//                       onChange={handleChange}
//                       placeholder="0 for FREE"
//                     />
//                   </FormRow>

//                   {/* DELIVERY DAYS */}

//                   <FormRow label="Delivery Days" icon={<FaTruck />}>
//                     <Input
//                       type="number"
//                       min="1"
//                       name="c_deliveryDays"
//                       value={courseData.c_deliveryDays}
//                       onChange={handleChange}
//                       placeholder="Example: 5"
//                     />
//                   </FormRow>

//                   {/* RETURN DAYS */}

//                   <FormRow label="Return Days" icon={<FaUndo />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_returnDays"
//                       value={courseData.c_returnDays}
//                       onChange={handleChange}
//                       placeholder="Example: 10"
//                     />
//                   </FormRow>

//                   {/* RATING */}

//                   <FormRow label="Rating" icon={<FaStar />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       max="5"
//                       step="0.1"
//                       name="c_rating"
//                       value={courseData.c_rating}
//                       onChange={handleChange}
//                       placeholder="4.5"
//                     />
//                   </FormRow>

//                   {/* REVIEWS */}

//                   <FormRow label="Reviews" icon={<FaStar />}>
//                     <Input
//                       type="number"
//                       min="0"
//                       name="c_reviews"
//                       value={courseData.c_reviews}
//                       onChange={handleChange}
//                       placeholder="120"
//                     />
//                   </FormRow>

//                   {/* MAIN IMAGE */}

//                   <FormRow label="Main Image URL" icon={<FaImage />}>
//                     <Input
//                       type="url"
//                       name="c_img"
//                       value={courseData.c_img}
//                       onChange={handleChange}
//                       placeholder="https://example.com/product.jpg"
//                     />
//                   </FormRow>

//                   {/* ADDITIONAL IMAGES */}

//                   <tr
//                     className="

//                         border-b

//                         border-[#E5ECF8]

//                         dark:border-[#33476b]

//                       "
//                   >
//                     <td
//                       className="

//                           w-1/3

//                           align-top

//                           px-4

//                           py-2

//                           bg-[#F3F6FC]

//                           dark:bg-[#172033]

//                           font-semibold

//                           text-[#172033]

//                           dark:text-white

//                           sm:px-4

//                         "
//                     >
//                       <div className="flex items-center gap-2">
//                         <FaImage
//                           className="

//                               text-blue-600

//                               dark:text-blue-400

//                             "
//                         />
//                         Additional Images
//                       </div>

//                       <p
//                         className="

//                             mt-1

//                             text-xs

//                             font-normal

//                             text-slate-500

//                             dark:text-slate-400

//                           "
//                       >
//                         One image URL per line
//                       </p>
//                     </td>

//                     <td
//                       className="

//                           px-4

//                           py-2

//                           bg-white

//                           dark:bg-[#111a2b]

//                           sm:px-4

//                         "
//                     >
//                       <textarea
//                         name="c_imgs"
//                         value={courseData.c_imgs}
//                         onChange={handleChange}
//                         rows="3"
//                         placeholder={`https://image1.jpg

//   https://image2.jpg

//   https://image3.jpg`}
//                         className="

//                             w-full

//                             rounded-xl

//                             border-2

//                             border-[#DCE6F8]

//                             dark:border-[#33476b]

//                             bg-white

//                             dark:bg-[#172033]

//                             px-4

//                             py-3

//                             text-slate-900

//                             dark:text-white

//                             placeholder:text-slate-400

//                             dark:placeholder:text-slate-500

//                             outline-none

//                             focus:border-blue-500

//                             dark:focus:border-blue-400

//                             focus:ring-2

//                             focus:ring-blue-500/20

//                             resize-none

//                             transition

//                           "
//                       />
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>

//             {/* ================= IMAGE PREVIEW ================= */}

//             {/*&#x20;

//               {courseData.c_img && (

//                 <div

//                   className="

//                     mt-5

//                     rounded-2xl

//                     border

//                     border-slate-200

//                     dark:border-slate-700

//                     bg-slate-50

//                     dark:bg-[#0d1525]

//                     p-4

//                   "

//                 >

//                   <div className="flex items-center gap-2 mb-3">

//                     <FaImage

//                       className="

//                         text-blue-600

//                         dark:text-blue-400

//                       "

//                     />

//                     <p

//                       className="

//                         text-sm

//                         font-semibold

//                         text-slate-800

//                         dark:text-slate-200

//                       "

//                     >

//                       Main Image Preview

//                     </p>

//                   </div>

//                   <div

//                     className="

//                       h-48

//                       w-full

//                       overflow-hidden

//                       rounded-xl

//                       border

//                       border-slate-200

//                       dark:border-slate-700

//                       bg-white

//                     "

//                   >

//                     <img

//                       src={courseData.c_img}

//                       alt="Product preview"

//                       className="h-full w-full object-contain"

//                       onError={(e) => {

//                         e.currentTarget.style.display = "none";

//                       }}

//                     />

//                   </div>

//                 </div>

//               )} */}

//             {/* ================= BUTTON ================= */}

//             <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => navigate(-1)}
//                 className="

//                     inline-flex

//                     items-center

//                     justify-center

//                     gap-2

//                     h-12

//                     px-7

//                     rounded-xl

//                     border

//                     border-slate-300

//                     dark:border-slate-600

//                     bg-white

//                     dark:bg-[#172033]

//                     text-slate-700

//                     dark:text-slate-200

//                     font-semibold

//                     hover:bg-slate-100

//                     dark:hover:bg-[#1e2a40]

//                     transition

//                   "
//               >
//                 <FaArrowLeft />
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="

//                     inline-flex

//                     items-center

//                     justify-center

//                     gap-2

//                     min-w-52

//                     h-12

//                     px-7

//                     rounded-xl

//                     bg-blue-600

//                     hover:bg-blue-700

//                     dark:bg-blue-600

//                     dark:hover:bg-blue-500

//                     text-white

//                     font-semibold

//                     shadow-lg

//                     shadow-blue-600/20

//                     disabled:cursor-not-allowed

//                     disabled:opacity-60

//                     transition

//                   "
//               >
//                 {saving ? (
//                   <>
//                     <span
//                       className="

//                           h-5

//                           w-5

//                           animate-spin

//                           rounded-full

//                           border-2

//                           border-white

//                           border-t-transparent

//                         "
//                     />
//                     Saving...
//                   </>
//                 ) : (
//                   <>
//                     <FaSave />
//                     Add Product
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// /* =========================================================

//     FORM ROW

//   ========================================================= */

// const FormRow = ({ label, icon, required, children }) => {
//   return (
//     <tr
//       className="

//           border-b

//           border-[#E5ECF8]

//           dark:border-[#33476b]

//           last:border-b-0

//         "
//     >
//       <td
//         className="

//             w-1/3

//             px-4

//             py-3

//             align-middle

//             bg-[#F3F6FC]

//             dark:bg-[#172033]

//             font-semibold

//             text-[#172033]

//             dark:text-white

//             sm:px-4

//           "
//       >
//         <div className="flex items-center gap-2">
//           {icon && (
//             <span
//               className="

//                   text-blue-600

//                   dark:text-blue-400

//                 "
//             >
//               {icon}
//             </span>
//           )}

//           <span>{label}</span>

//           {required && <span className="text-red-500">*</span>}
//         </div>
//       </td>

//       <td
//         className="

//             px-4

//             py-3

//             bg-white

//             dark:bg-[#111a2b]

//             sm:px-4

//           "
//       >
//         {children}
//       </td>
//     </tr>
//   );
// };

// /* =========================================================

//     INPUT

//   ========================================================= */

// const Input = ({
//   type = "text",

//   name,

//   value,

//   onChange,

//   placeholder,

//   min,

//   max,

//   step,
// }) => {
//   return (
//     <input
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       min={min}
//       max={max}
//       step={step}
//       className="

//           w-full

//           h-12

//           rounded-xl

//           border-2

//           border-[#DCE6F8]

//           dark:border-[#33476b]

//           bg-white

//           dark:bg-[#172033]

//           px-4

//           text-slate-900

//           dark:text-white

//           placeholder:text-slate-400

//           dark:placeholder:text-slate-500

//           outline-none

//           focus:border-blue-500

//           dark:focus:border-blue-400

//           focus:ring-2

//           focus:ring-blue-500/20

//           transition

//         "
//     />
//   );
// };

// export default AddCourse;

import axios from "axios";

import React, { useState } from "react";

import { v4 as rId } from "uuid";

import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

import {
  FaPlus,
  FaBoxOpen,
  FaRupeeSign,
  FaTruck,
  FaUndo,
  FaStar,
  FaImage,
  FaStore,
  FaLayerGroup,
  FaSave,
  FaArrowLeft,
} from "react-icons/fa";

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

const AddCourse = () => {
  const navigate = useNavigate();

  const [courseData, setCourseData] = useState({
    id: rId(),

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

    c_imgs: "",
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setCourseData((prev) => ({
      ...prev,

      [e.target.name]: e.target.value,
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

    if (price <= 0 || mrp <= 0) {
      toast.error("Price must be greater than 0");

      return;
    }

    if (price > mrp) {
      toast.error("Selling price cannot be greater than MRP");

      return;
    }

    const rating = Number(courseData.c_rating || 0);

    if (rating < 0 || rating > 5) {
      toast.error("Rating must be between 0 and 5");

      return;
    }

    try {
      setSaving(true);

      const imageList = courseData.c_imgs

        .split(/\r?\n|,/)

        .map((url) => url.trim())

        .filter(Boolean);

      const finalImages = [
        ...new Set([c_img.trim(), ...imageList].filter(Boolean)),
      ];

      const product = {
        id: courseData.id,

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

        c_imgs: finalImages,
      };

      await axios.post("https://abhira-aura-api.onrender.com/course", product);

      toast.success("Product added successfully");

      setTimeout(() => {
        navigate("/designs");
      }, 500);
    } catch (error) {
      console.error("Add product error:", error);

      toast.error("Error adding product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="

          min-h-screen

          px-3

          py-3

          sm:px-4

          lg:px-8



          bg-[#EEF3FF]

          dark:bg-[#0b1220]



          text-slate-900

          dark:text-slate-100



          transition-colors

          duration-300

        "
    >
      <div className="mx-auto max-w-4xl">
        {/* ================= TOP BAR ================= */}

        <div className="mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="

                inline-flex

                items-center

                gap-1

                rounded-lg



                border

                border-slate-300

                dark:border-slate-700



                bg-white

                dark:bg-[#172033]



                px-4

                py-2.5



                text-sm

                font-semibold



                text-slate-700

                dark:text-slate-200



                hover:bg-slate-50

                dark:hover:bg-[#1e2a40]



                transition

              "
          >
            <FaArrowLeft />
            Back
          </button>

          <div
            className="

                hidden

                sm:flex

                items-center

                gap-2



                rounded-full



                bg-blue-50

                dark:bg-blue-500/10



                px-4

                py-2



                text-sm

                font-semibold



                text-blue-700

                dark:text-blue-400

              "
          >
            <FaBoxOpen />
            Product Management
          </div>
        </div>

        {/* ================= MAIN CARD ================= */}

        <form
          onSubmit={handleSubmit}
          className="

              overflow-hidden

              rounded-3xl



              border

              border-[#D6E3FF]

              dark:border-[#33476b]



              bg-white

              dark:bg-[#111a2b]



              shadow-xl



              transition-colors

              duration-300

            "
        >
          {/* ================= HEADER ================= */}

          <div
            className="

                border-b

                border-slate-200

                dark:border-slate-700



                px-5

                py-6



                sm:px-8

                sm:py-7

              "
          >
            <div className="flex items-center justify-center gap-4">
              <div
                className="

                    flex

                    h-14

                    w-14

                    shrink-0

                    items-center

                    justify-center



                    rounded-2xl



                    bg-blue-50

                    dark:bg-blue-500/10



                    text-blue-600

                    dark:text-blue-400

                  "
              >
                <FaPlus className="text-lg" />
              </div>

              <div>
                <h1
                  className="

                      text-2xl

                      sm:text-3xl

                      font-bold



                      text-[#172033]

                      dark:text-white

                    "
                >
                  Add Product
                </h1>

                <p
                  className="

                      mt-1

                      text-sm



                      text-slate-500

                      dark:text-slate-400

                    "
                >
                  Add a new product to your Abhira & Aura store
                </p>
              </div>
            </div>
          </div>

          {/* ================= TABLE ================= */}

          <div className="p-3 sm:p-4">
            <div
              className="

                  overflow-hidden

                  rounded-2xl



                  border-2

                  border-[#DCE6F8]

                  dark:border-[#33476b]

                "
            >
              <table className="w-full border-collapse">
                <tbody>
                  {/* PRODUCT NAME */}

                  <FormRow label="Product Name" required>
                    <Input
                      name="c_name"
                      value={courseData.c_name}
                      onChange={handleChange}
                      placeholder="Enter product name"
                    />
                  </FormRow>

                  {/* SHOP */}

                  <FormRow label="Shop Name" required>
                    <Input
                      name="c_shop"
                      value={courseData.c_shop}
                      onChange={handleChange}
                      placeholder="Enter shop name"
                    />
                  </FormRow>

                  {/* COLLECTION */}

                  <FormRow label="Collection" required>
                    <Input
                      name="c_collection"
                      value={courseData.c_collection}
                      onChange={handleChange}
                      placeholder="e.g. recently"
                    />
                  </FormRow>

                  <FormRow label="Category" required icon={<FaLayerGroup />}>
                    <select
                      name="c_category"
                      value={courseData.c_category}
                      onChange={handleChange}
                      className="w-full h-9 rounded-lg border-2 border-[#DCE6F8] dark:border-[#33476b] bg-white dark:bg-[#172033] px-3 text-slate-900 dark:text-white appearance-none
          outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition"
                    >
                      <option value="">Select a category</option>

                      {categories.map((category) => (
                        <option key={category.name} value={category.name}>
                          {category.icon} {category.name}
                        </option>
                      ))}
                    </select>
                  </FormRow>

                  {/* MRP */}

                  <FormRow label="Stock Quantity" icon={<FaBoxOpen />}>
                    <Input
                      name="c_stock"
                      type="number"
                      min="0"
                      step="1"
                      value={courseData.c_stock}
                      onChange={handleChange}
                      onWheel={(e) => e.currentTarget.blur()}
                      placeholder="10"
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      0 = Out of stock • 1–5 = Only X left • 6–10 = X available
                      • 11+ = In stock
                    </p>
                  </FormRow>

                  <FormRow label="Product Status" icon={<FaBoxOpen />}>
                    <select
                      name="c_status"
                      value={courseData.c_status}
                      onChange={handleChange}
                      className="w-full h-9 rounded-lg border-2 border-[#DCE6F8] dark:border-[#33476b] bg-white dark:bg-[#111827] px-3 text-sm"
                    >
                      <option value="active">
                        Active — visible to customers
                      </option>
                      <option value="hidden">
                        Hidden — only visible to admin
                      </option>
                    </select>
                  </FormRow>

                  <FormRow label="MRP (₹)" icon={<FaRupeeSign />}>
                    <Input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_mrp"
                      value={courseData.c_mrp}
                      onChange={handleChange}
                      placeholder="Example: 499"
                    />
                  </FormRow>

                  {/* SELLING PRICE */}

                  <FormRow label="Selling Price (₹)" icon={<FaRupeeSign />}>
                    <Input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_price"
                      value={courseData.c_price}
                      onChange={handleChange}
                      placeholder="Example: 399"
                    />
                  </FormRow>

                  {/* DELIVERY CHARGE */}

                  <FormRow label="Delivery Charge (₹)" icon={<FaTruck />}>
                    <Input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_deliveryCharge"
                      value={courseData.c_deliveryCharge}
                      onChange={handleChange}
                      placeholder="0 for FREE"
                    />
                  </FormRow>

                  {/* DELIVERY DAYS */}

                  <FormRow label="Delivery Days" icon={<FaTruck />}>
                    <Input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="1"
                      name="c_deliveryDays"
                      value={courseData.c_deliveryDays}
                      onChange={handleChange}
                      placeholder="Example: 5"
                    />
                  </FormRow>

                  {/* RETURN DAYS */}

                  <FormRow label="Return Days" icon={<FaUndo />}>
                    <Input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_returnDays"
                      value={courseData.c_returnDays}
                      onChange={handleChange}
                      placeholder="Example: 10"
                    />
                  </FormRow>

                  {/* RATING */}

                  <FormRow label="Rating" icon={<FaStar />}>
                    <Input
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
                    />
                  </FormRow>

                  {/* REVIEWS */}

                  <FormRow label="Reviews" icon={<FaStar />}>
                    <Input
                      type="number"
                      onWheel={(e) => e.currentTarget.blur()}
                      style={{ MozAppearance: "textfield" }}
                      min="0"
                      name="c_reviews"
                      value={courseData.c_reviews}
                      onChange={handleChange}
                      placeholder="120"
                    />
                  </FormRow>

                  {/* MAIN IMAGE */}

                  <FormRow label="Main Image URL" icon={<FaImage />}>
                    <Input
                      type="url"
                      name="c_img"
                      value={courseData.c_img}
                      onChange={handleChange}
                      placeholder="https://example.com/product.jpg"
                    />
                  </FormRow>

                  {/* ADDITIONAL IMAGES */}

                  <tr
                    className="

                        border-b

                        border-[#E5ECF8]

                        dark:border-[#33476b]

                      "
                  >
                    <td
                      className="

                          w-1/3

                          align-top



                          px-4

                          py-2



                          bg-[#F3F6FC]

                          dark:bg-[#172033]



                          font-semibold



                          text-[#172033]

                          dark:text-white



                          sm:px-4

                        "
                    >
                      <div className="flex items-center gap-2">
                        <FaImage
                          className="

                              text-blue-600

                              dark:text-blue-400

                            "
                        />
                        Additional Images
                      </div>

                      <p
                        className="

                            mt-1

                            text-xs

                            font-normal



                            text-slate-500

                            dark:text-slate-400

                          "
                      >
                        One image URL per line
                      </p>
                    </td>

                    <td
                      className="

                          px-4

                          py-2



                          bg-white

                          dark:bg-[#111a2b]



                          sm:px-4

                        "
                    >
                      <textarea
                        name="c_imgs"
                        value={courseData.c_imgs}
                        onChange={handleChange}
                        rows="3"
                        placeholder={`https://image1.jpg

  https://image2.jpg

  https://image3.jpg`}
                        className="

                            w-full



                            rounded-xl



                            border-2

                            border-[#DCE6F8]

                            dark:border-[#33476b]



                            bg-white

                            dark:bg-[#172033]



                            px-4

                            py-3



                            text-slate-900

                            dark:text-white



                            placeholder:text-slate-400

                            dark:placeholder:text-slate-500



                            outline-none



                            focus:border-blue-500

                            dark:focus:border-blue-400



                            focus:ring-2

                            focus:ring-blue-500/20



                            resize-none



                            transition

                          "
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* ================= IMAGE PREVIEW ================= */}

            {/*&#x20;

              {courseData.c_img && (

                <div

                  className="

                    mt-5



                    rounded-2xl



                    border

                    border-slate-200

                    dark:border-slate-700



                    bg-slate-50

                    dark:bg-[#0d1525]



                    p-4

                  "

                >

                  <div className="flex items-center gap-2 mb-3">

                    <FaImage

                      className="

                        text-blue-600

                        dark:text-blue-400

                      "

                    />



                    <p

                      className="

                        text-sm

                        font-semibold



                        text-slate-800

                        dark:text-slate-200

                      "

                    >

                      Main Image Preview

                    </p>

                  </div>



                  <div

                    className="

                      h-48

                      w-full

                      overflow-hidden

                      rounded-xl



                      border

                      border-slate-200

                      dark:border-slate-700



                      bg-white

                    "

                  >

                    <img

                      src={courseData.c_img}

                      alt="Product preview"

                      className="h-full w-full object-contain"

                      onError={(e) => {

                        e.currentTarget.style.display = "none";

                      }}

                    />

                  </div>

                </div>

              )} */}

            {/* ================= BUTTON ================= */}

            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="

                    inline-flex

                    items-center

                    justify-center

                    gap-2



                    h-12

                    px-7



                    rounded-xl



                    border

                    border-slate-300

                    dark:border-slate-600



                    bg-white

                    dark:bg-[#172033]



                    text-slate-700

                    dark:text-slate-200



                    font-semibold



                    hover:bg-slate-100

                    dark:hover:bg-[#1e2a40]



                    transition

                  "
              >
                <FaArrowLeft />
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="

                    inline-flex

                    items-center

                    justify-center

                    gap-2



                    min-w-52

                    h-12

                    px-7



                    rounded-xl



                    bg-blue-600

                    hover:bg-blue-700

                    dark:bg-blue-600

                    dark:hover:bg-blue-500



                    text-white



                    font-semibold



                    shadow-lg

                    shadow-blue-600/20



                    disabled:cursor-not-allowed

                    disabled:opacity-60



                    transition

                  "
              >
                {saving ? (
                  <>
                    <span
                      className="

                          h-5

                          w-5

                          animate-spin

                          rounded-full

                          border-2

                          border-white

                          border-t-transparent

                        "
                    />
                    Saving...
                  </>
                ) : (
                  <>
                    <FaSave />
                    Add Product
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

/* =========================================================

    FORM ROW

  ========================================================= */

const FormRow = ({ label, icon, required, children }) => {
  return (
    <tr
      className="

          border-b

          border-[#E5ECF8]

          dark:border-[#33476b]



          last:border-b-0

        "
    >
      <td
        className="

            w-1/3

            px-4

            py-3

            align-middle



            bg-[#F3F6FC]

            dark:bg-[#172033]



            font-semibold



            text-[#172033]

            dark:text-white



            sm:px-4

          "
      >
        <div className="flex items-center gap-2">
          {icon && (
            <span
              className="

                  text-blue-600

                  dark:text-blue-400

                "
            >
              {icon}
            </span>
          )}

          <span>{label}</span>

          {required && <span className="text-red-500">*</span>}
        </div>
      </td>

      <td
        className="

            px-4

            py-3



            bg-white

            dark:bg-[#111a2b]



            sm:px-4

          "
      >
        {children}
      </td>
    </tr>
  );
};

/* =========================================================

    INPUT

  ========================================================= */

const Input = ({
  type = "text",

  name,

  value,

  onChange,

  placeholder,

  min,

  max,

  step,
}) => {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      min={min}
      max={max}
      step={step}
      className="

          w-full

          h-12



          rounded-xl



          border-2

          border-[#DCE6F8]

          dark:border-[#33476b]



          bg-white

          dark:bg-[#172033]



          px-4



          text-slate-900

          dark:text-white



          placeholder:text-slate-400

          dark:placeholder:text-slate-500



          outline-none



          focus:border-blue-500

          dark:focus:border-blue-400



          focus:ring-2

          focus:ring-blue-500/20



          transition

        "
    />
  );
};

export default AddCourse;
