// // import React, { useEffect, useState } from "react";

// // import { useLocation, useNavigate } from "react-router-dom";
import HelpSupportChatbot from "../components/HelpSupportChatbot";

// // import {
// //   FaArrowLeft,
// //   FaMapMarkerAlt,
// //   FaPlus,
// //   FaEdit,
// //   FaTrash,
// //   FaCheckCircle,
// //   FaPhone,
// //   FaTimes,
// //   FaSave,
// //   FaHome,
// //   FaLocationArrow,
// //   FaShoppingBag,
// //   FaUserCircle,
// //   FaHeart,
// //   FaHeadset,
// // } from "react-icons/fa";

// // import toast from "react-hot-toast";

// // import { API } from "../api";

// // // =========================================================

// // // PROFILE

// // // =========================================================

// // // =========================================================
// // // SHARED ACCOUNT LAYOUT
// // // =========================================================

// // const AccountSidebar = () => {
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const isActive = (path) => location.pathname === path;

// //   const itemClass = (path) =>
// //     `w-full flex items-center gap-3 px-4 py-3.5 text-left text-sm transition ${
// //       isActive(path)
// //         ? "bg-blue-50 dark:bg-[#1d2b43] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-400"
// //         : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#1d2b43]"
// //     }`;

// //   return (
// //     <aside className="lg:sticky lg:top-24 lg:self-start">
// //       <div className="space-y-4">
// //         <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm overflow-hidden">
// //           <div className="p-4 sm:p-5 flex items-center gap-3">
// //             <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
// //               HC
// //             </div>
// //             <div className="min-w-0">
// //               <p className="text-[11px] text-gray-500 dark:text-gray-400">
// //                 Hello,
// //               </p>
// //               <p className="font-bold text-gray-900 dark:text-white truncate">
// //                 Abhira & Aura Customer
// //               </p>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm overflow-hidden">
// //           <button
// //             type="button"
// //             onClick={() => navigate("/orders")}
// //             className={itemClass("/orders")}
// //           >
// //             <FaShoppingBag className="text-blue-600 dark:text-blue-400" />
// //             <span className="flex-1">My Orders</span>
// //             <span className="text-gray-400">›</span>
// //           </button>

// //           <div className="border-t border-gray-200 dark:border-[#33476b]" />

// //           <div className="px-4 pt-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
// //             Account Settings
// //           </div>

// //           <button
// //             type="button"
// //             onClick={() => navigate("/profile")}
// //             className={itemClass("/profile")}
// //           >
// //             <FaUserCircle />
// //             <span>Profile Information</span>
// //           </button>

// //           <button
// //             type="button"
// //             onClick={() => navigate("/saved-address")}
// //             className={itemClass("/saved-address")}
// //           >
// //             <FaMapMarkerAlt />
// //             <span>Manage Addresses</span>
// //           </button>

// //           <div className="border-t border-gray-200 dark:border-[#33476b] mt-1" />

// //           <div className="px-4 pt-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
// //             My Stuff
// //           </div>

// //           <button
// //             type="button"
// //             onClick={() => navigate("/wishlist")}
// //             className={itemClass("/wishlist")}
// //           >
// //             <FaHeart className="text-red-500" />
// //             <span>My Wishlist</span>
// //           </button>

// //           <button
// //             type="button"
// //             onClick={() => navigate("/customer-care")}
// //             className={itemClass("/customer-care")}
// //           >
// //             <FaHeadset className="text-green-500" />
// //             <span>Help &amp; Support</span>
// //           </button>
// //         </div>
// //       </div>
// //     </aside>
// //   );
// // };

// // export const AccountLayout = ({ children }) => {
// //   const navigate = useNavigate();

// //   return (
// //     <div className="min-h-screen bg-[#f5f7fb] dark:bg-[#0f172a] px-3 sm:px-5 lg:px-8 py-5 sm:py-8 transition-colors duration-300">
// //       <div className="max-w-7xl mx-auto">
// //         <button
// //           type="button"
// //           onClick={() => navigate("/")}
// //           className="inline-flex items-center gap-2 mb-5 text-blue-600 dark:text-blue-400 font-semibold hover:underline"
// //         >
// //           <FaArrowLeft />
// //           Back
// //         </button>

// //         <div className="grid grid-cols-1 lg:grid-cols-[285px_minmax(0,1fr)] gap-5 items-start">
// //           <AccountSidebar />
// //           <main className="min-w-0">{children}</main>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export const Profile = () => {
// //   const navigate = useNavigate();

// //   const [user, setUser] = useState(null);
// //   const [addresses, setAddresses] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [editingAdditional, setEditingAdditional] = useState(false);
// //   const [savingAdditional, setSavingAdditional] = useState(false);
// //   const [additionalForm, setAdditionalForm] = useState({
// //     gender: "",
// //     alternatePhone: "",
// //     dateOfBirth: "",
// //   });

// //   const getUserId = (value) =>
// //     String(value?.id || value?.email || value?.username || "");

// //   useEffect(() => {
// //     const loadProfile = async () => {
// //       try {
// //         setLoading(true);

// //         const storedUser = localStorage.getItem("user");

// //         if (storedUser) {
// //           try {
// //             const parsedUser = JSON.parse(storedUser);
// //             setUser(parsedUser);
// //             setAdditionalForm({
// //               gender: parsedUser?.gender || "",
// //               alternatePhone:
// //                 parsedUser?.alternatePhone || parsedUser?.alternateMobile || "",
// //               dateOfBirth: parsedUser?.dateOfBirth || parsedUser?.dob || "",
// //             });
// //           } catch (error) {
// //             console.log("User data error:", error);
// //           }
// //         }

// //         const addressResponse = await API.get("/address");
// //         const addressData = Array.isArray(addressResponse.data)
// //           ? addressResponse.data
// //           : [];

// //         setAddresses(addressData);
// //       } catch (error) {
// //         console.log("Profile loading error:", error);
// //         setAddresses([]);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     loadProfile();
// //   }, []);

// //   const displayName =
// //     user?.name ||
// //     user?.username ||
// //     user?.fullName ||
// //     user?.displayName ||
// //     "Abhira & Aura Customer";

// //   const email = user?.email || "Email not added";
// //   const phone =
// //     user?.phone ||
// //     user?.mobile ||
// //     user?.mobileNumber ||
// //     user?.phoneNumber ||
// //     "Mobile number not added";

// //   const initials = displayName
// //     .split(" ")
// //     .filter(Boolean)
// //     .slice(0, 2)
// //     .map((part) => part.charAt(0).toUpperCase())
// //     .join("");

// //   const defaultAddress =
// //     addresses.find((address) => address.selected === true) ||
// //     addresses.find(
// //       (address) =>
// //         String(address.id) === localStorage.getItem("selectedAddressId"),
// //     ) ||
// //     addresses[0] ||
// //     null;

// //   const handleAdditionalChange = (event) => {
// //     const { name, value } = event.target;

// //     setAdditionalForm((previous) => ({
// //       ...previous,
// //       [name]: value,
// //     }));
// //   };

// //   const handleUpdateAdditionalInfo = async () => {
// //     try {
// //       setSavingAdditional(true);

// //       const updatedUser = {
// //         ...user,
// //         gender: additionalForm.gender.trim(),
// //         alternatePhone: additionalForm.alternatePhone.trim(),
// //         dateOfBirth: additionalForm.dateOfBirth,
// //       };

// //       // Only additional profile information is updated here.
// //       // Name, email and signup-time phone number are never changed.
// //       if (user?.id) {
// //         try {
// //           await API.patch(`/users/${user.id}`, {
// //             gender: updatedUser.gender,
// //             alternatePhone: updatedUser.alternatePhone,
// //             dateOfBirth: updatedUser.dateOfBirth,
// //           });
// //         } catch (apiError) {
// //           console.log("Additional profile API update skipped:", apiError);
// //         }
// //       }

// //       localStorage.setItem("user", JSON.stringify(updatedUser));
// //       setUser(updatedUser);
// //       setEditingAdditional(false);

// //       window.dispatchEvent(new Event("userUpdated"));
// //       toast.success("Additional information updated");
// //     } catch (error) {
// //       console.log("Additional profile update error:", error);
// //       toast.error("Unable to update information");
// //     } finally {
// //       setSavingAdditional(false);
// //     }
// //   };

// //   const goToAddresses = () => {
// //     navigate("/saved-address", {
// //       state: {
// //         returnTo: "/profile",
// //       },
// //     });
// //   };

// //   const goToWishlist = () => {
// //     navigate("/wishlist");
// //   };

// //   const goToOrders = () => {
// //     navigate("/orders");
// //   };

// //   return (
// //     <main className="space-y-5 min-w-0">
// //       {/* Header */}
// //       <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm p-5 sm:p-7">
// //         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// //           <div>
// //             <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
// //               My Profile
// //             </h1>
// //             <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
// //               Manage your account information, addresses and wishlist.
// //             </p>
// //           </div>

// //           <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
// //             {initials || "H"}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Personal Information */}
// //       <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm overflow-hidden">
// //         <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
// //           <div>
// //             <h2 className="font-bold text-gray-900 dark:text-white">
// //               Personal Information
// //             </h2>
// //             <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //               Your name, email and primary phone number come from your signup
// //               account.
// //             </p>
// //           </div>

// //           {!editingAdditional ? (
// //             <button
// //               type="button"
// //               onClick={() => {
// //                 setAdditionalForm({
// //                   gender: user?.gender || "",
// //                   alternatePhone:
// //                     user?.alternatePhone || user?.alternateMobile || "",
// //                   dateOfBirth: user?.dateOfBirth || user?.dob || "",
// //                 });
// //                 setEditingAdditional(true);
// //               }}
// //               className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#1d2b43] text-sm font-semibold transition"
// //             >
// //               <FaEdit />
// //               Update More Information
// //             </button>
// //           ) : (
// //             <button
// //               type="button"
// //               onClick={() => setEditingAdditional(false)}
// //               className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-[#4d6288] text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1d2b43] text-sm font-semibold transition"
// //             >
// //               <FaTimes />
// //               Cancel
// //             </button>
// //           )}
// //         </div>

// //         {/* Signup information - read only */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2">
// //           <div className="px-5 sm:px-6 py-5 border-b sm:border-r border-gray-100 dark:border-[#33476b]">
// //             <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
// //               Full Name
// //             </p>
// //             <p className="font-semibold text-gray-900 dark:text-white">
// //               {displayName}
// //             </p>
// //             <p className="text-[11px] text-gray-400 mt-1">From signup</p>
// //           </div>

// //           <div className="px-5 sm:px-6 py-5 border-b border-gray-100 dark:border-[#33476b]">
// //             <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
// //               Email Address
// //             </p>
// //             <p className="font-semibold text-gray-900 dark:text-white break-all">
// //               {email}
// //             </p>
// //             <p className="text-[11px] text-gray-400 mt-1">From signup</p>
// //           </div>

// //           <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
// //             <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
// //               Primary Mobile Number
// //             </p>
// //             <p className="font-semibold text-gray-900 dark:text-white">
// //               {phone}
// //             </p>
// //             <p className="text-[11px] text-gray-400 mt-1">From signup</p>
// //           </div>

// //           <div className="px-5 sm:px-6 py-5">
// //             <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
// //               Account ID
// //             </p>
// //             <p className="font-semibold text-gray-900 dark:text-white">
// //               {getUserId(user) || "Not available"}
// //             </p>
// //           </div>
// //         </div>

// //         {/* Additional information */}
// //         {!editingAdditional ? (
// //           <div className="border-t border-gray-200 dark:border-[#33476b]">
// //             <div className="px-5 sm:px-6 py-4">
// //               <h3 className="font-semibold text-gray-900 dark:text-white">
// //                 Additional Information
// //               </h3>
// //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //                 Optional details you can add or update anytime.
// //               </p>
// //             </div>

// //             <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-gray-100 dark:border-[#33476b]">
// //               <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
// //                 <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
// //                   Gender
// //                 </p>
// //                 <p className="font-semibold text-gray-900 dark:text-white">
// //                   {user?.gender || "Not added"}
// //                 </p>
// //               </div>

// //               <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
// //                 <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
// //                   Alternate Phone
// //                 </p>
// //                 <p className="font-semibold text-gray-900 dark:text-white">
// //                   {user?.alternatePhone || user?.alternateMobile || "Not added"}
// //                 </p>
// //               </div>

// //               <div className="px-5 sm:px-6 py-5">
// //                 <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
// //                   Date of Birth
// //                 </p>
// //                 <p className="font-semibold text-gray-900 dark:text-white">
// //                   {user?.dateOfBirth || user?.dob || "Not added"}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         ) : (
// //           <div className="border-t border-gray-200 dark:border-[#33476b] p-5 sm:p-6">
// //             <div className="mb-5">
// //               <h3 className="font-semibold text-gray-900 dark:text-white">
// //                 Update More Information
// //               </h3>
// //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //                 Your signup name, email and primary phone number will not be
// //                 changed here.
// //               </p>
// //             </div>

// //             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //               <div>
// //                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
// //                   Gender
// //                 </label>
// //                 <select
// //                   name="gender"
// //                   value={additionalForm.gender}
// //                   onChange={handleAdditionalChange}
// //                   className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
// //                 >
// //                   <option value="">Select gender</option>
// //                   <option value="Male">Male</option>
// //                   <option value="Female">Female</option>
// //                   <option value="Other">Other</option>
// //                   <option value="Prefer not to say">Prefer not to say</option>
// //                 </select>
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
// //                   Alternate Phone Number
// //                 </label>
// //                 <input
// //                   type="tel"
// //                   name="alternatePhone"
// //                   value={additionalForm.alternatePhone}
// //                   onChange={handleAdditionalChange}
// //                   placeholder="Optional alternate number"
// //                   className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
// //                 />
// //               </div>

// //               <div>
// //                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
// //                   Date of Birth
// //                 </label>
// //                 <input
// //                   type="date"
// //                   name="dateOfBirth"
// //                   value={additionalForm.dateOfBirth}
// //                   onChange={handleAdditionalChange}
// //                   className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
// //                 />
// //               </div>
// //             </div>

// //             <div className="mt-5 flex flex-col sm:flex-row gap-3">
// //               <button
// //                 type="button"
// //                 onClick={handleUpdateAdditionalInfo}
// //                 disabled={savingAdditional}
// //                 className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold transition"
// //               >
// //                 <FaSave />
// //                 {savingAdditional ? "Saving..." : "Save Information"}
// //               </button>

// //               <button
// //                 type="button"
// //                 onClick={() => setEditingAdditional(false)}
// //                 className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-gray-300 dark:border-[#4d6288] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1d2b43] font-semibold transition"
// //               >
// //                 <FaTimes />
// //                 Cancel
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </section>

// //       {/* Address */}
// //       <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm overflow-hidden">
// //         <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
// //           <div>
// //             <h2 className="font-bold text-gray-900 dark:text-white">
// //               Manage Addresses
// //             </h2>
// //             <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //               Your saved delivery addresses
// //             </p>
// //           </div>

// //           <button
// //             type="button"
// //             onClick={goToAddresses}
// //             className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
// //           >
// //             <FaMapMarkerAlt />
// //             View Addresses
// //           </button>
// //         </div>

// //         <div className="p-5 sm:p-6">
// //           {loading ? (
// //             <div className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
// //               Loading address...
// //             </div>
// //           ) : defaultAddress ? (
// //             <div className="rounded-xl border border-blue-200 dark:border-[#3b5b92] bg-blue-50/60 dark:bg-[#111827] p-4 sm:p-5">
// //               <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
// //                 <div className="flex gap-3">
// //                   <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#263653] text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 shadow-sm">
// //                     <FaHome />
// //                   </div>

// //                   <div>
// //                     <div className="flex flex-wrap items-center gap-2">
// //                       <h3 className="font-bold text-gray-900 dark:text-white">
// //                         {defaultAddress.name || "Delivery Address"}
// //                       </h3>

// //                       <span className="px-2 py-1 rounded-md bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase">
// //                         Default
// //                       </span>
// //                     </div>

// //                     <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
// //                       {defaultAddress.fullAddress ||
// //                         defaultAddress.address ||
// //                         "Address details not available"}
// //                     </p>

// //                     <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
// //                       <span className="font-semibold">Pincode:</span>{" "}
// //                       {defaultAddress.pincode || "—"}
// //                     </p>

// //                     {defaultAddress.phone && (
// //                       <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
// //                         <span className="font-semibold">Phone:</span>{" "}
// //                         {defaultAddress.phone}
// //                       </p>
// //                     )}
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           ) : (
// //             <div className="rounded-xl border border-dashed border-gray-300 dark:border-[#4d6fa8] p-8 text-center">
// //               <FaMapMarkerAlt className="mx-auto text-3xl text-blue-500" />
// //               <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
// //                 No address saved
// //               </h3>
// //               <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
// //                 Add a delivery address to make checkout faster.
// //               </p>
// //               <button
// //                 type="button"
// //                 onClick={goToAddresses}
// //                 className="mt-4 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
// //               >
// //                 Add Address
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       </section>
// //     </main>
// //   );
// // };

// // export const Orders = () => {
// //   const navigate = useNavigate();

// //   return (
// //     <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] px-4 py-8 transition-colors duration-300">
// //       <div className="max-w-5xl mx-auto">
// //         <button
// //           onClick={() => navigate(-1)}
// //           className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold mb-6"
// //         >
// //           <FaArrowLeft />
// //           Back
// //         </button>

// //         <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm p-6">
// //           <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
// //             Order Details
// //           </h1>

// //           <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
// //             Your orders will appear here.
// //           </p>

// //           <div className="text-center py-12">
// //             <div className="text-5xl mb-4">📦</div>

// //             <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
// //               No orders yet
// //             </h2>

// //             <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
// //               Your completed orders will appear here.
// //             </p>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // =========================================================

// // // SAVED ADDRESSES

// // // =========================================================

// // export const SavedAddresses = () => {
// //   const navigate = useNavigate();

// //   const location = useLocation();

// //   const [addresses, setAddresses] = useState([]);

// //   const [loading, setLoading] = useState(true);

// //   const [showForm, setShowForm] = useState(false);

// //   const [editingId, setEditingId] = useState(null);

// //   const [form, setForm] = useState({
// //     name: "",

// //     pincode: "",

// //     fullAddress: "",

// //     phone: "",
// //   });

// //   // =========================================================

// //   // LOAD

// //   // =========================================================

// //   const loadAddresses = async () => {
// //     try {
// //       setLoading(true);

// //       const response = await API.get("/address");

// //       const data = Array.isArray(response.data) ? response.data : [];

// //       setAddresses(data);
// //     } catch (error) {
// //       console.log(error);

// //       toast.error("Unable to load addresses");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     loadAddresses();
// //   }, []);

// //   // =========================================================

// //   // CHANGE FORM

// //   // =========================================================

// //   const handleChange = (event) => {
// //     const { name, value } = event.target;

// //     setForm({
// //       ...form,

// //       [name]: value,
// //     });
// //   };

// //   // =========================================================

// //   // RESET

// //   // =========================================================

// //   const resetForm = () => {
// //     setForm({
// //       name: "",

// //       pincode: "",

// //       fullAddress: "",

// //       phone: "",
// //     });

// //     setEditingId(null);

// //     setShowForm(false);
// //   };

// //   // =========================================================

// //   // SUBMIT

// //   // =========================================================

// //   const handleSubmit = async (event) => {
// //     event.preventDefault();

// //     const name = form.name.trim();

// //     const pincode = form.pincode.trim().replace(/\s/g, "");

// //     const fullAddress = form.fullAddress.trim();

// //     const phone = form.phone.trim();

// //     if (!name || !pincode || !fullAddress) {
// //       toast.error("Please fill name, pincode and address");

// //       return;
// //     }

// //     if (!/^\d{6}$/.test(pincode)) {
// //       toast.error("Pincode must contain 6 digits");

// //       return;
// //     }

// //     try {
// //       // =====================================================

// //       // EDIT

// //       // =====================================================

// //       if (editingId) {
// //         const oldAddress = addresses.find(
// //           (item) => String(item.id) === String(editingId),
// //         );

// //         await API.patch(`/address/${editingId}`, {
// //           name,

// //           pincode,

// //           fullAddress,

// //           phone,

// //           selected: oldAddress?.selected === true,
// //         });

// //         toast.success("Address updated successfully");
// //       }

// //       // =====================================================

// //       // NEW

// //       // =====================================================
// //       else {
// //         const hasSelected = addresses.some((item) => item.selected === true);

// //         await API.post("/address", {
// //           id: Date.now().toString(),

// //           name,

// //           pincode,

// //           fullAddress,

// //           phone,

// //           selected: addresses.length === 0 || !hasSelected,
// //         });

// //         toast.success("Address added successfully");
// //       }

// //       await loadAddresses();

// //       // IMPORTANT

// //       window.dispatchEvent(new Event("addressUpdated"));

// //       resetForm();
// //     } catch (error) {
// //       console.log(error);

// //       toast.error("Unable to save address");
// //     }
// //   };

// //   // =========================================================

// //   // SELECT

// //   // =========================================================

// //   const handleSelectAddress = async (addressId) => {
// //     try {
// //       const response = await API.get("/address");

// //       const allAddresses = Array.isArray(response.data) ? response.data : [];

// //       for (const address of allAddresses) {
// //         const shouldSelect = String(address.id) === String(addressId);

// //         if (Boolean(address.selected) !== shouldSelect) {
// //           await API.patch(`/address/${address.id}`, {
// //             selected: shouldSelect,
// //           });
// //         }
// //       }

// //       await loadAddresses();

// //       // IMPORTANT

// //       // THIS UPDATES PRODUCT DETAILS

// //       // AND CART

// //       window.dispatchEvent(new Event("addressUpdated"));

// //       toast.success("Delivery address changed");

// //       // -----------------------------------------------------

// //       // RETURN TO PRODUCT DETAILS

// //       // -----------------------------------------------------

// //       const returnTo = location.state?.returnTo;

// //       if (returnTo) {
// //         navigate(returnTo);
// //       }
// //     } catch (error) {
// //       console.log(error);

// //       toast.error("Unable to change address");
// //     }
// //   };

// //   // =========================================================

// //   // EDIT

// //   // =========================================================

// //   const handleEdit = (address) => {
// //     setForm({
// //       name: address.name || "",

// //       pincode: address.pincode || "",

// //       fullAddress: address.fullAddress || "",

// //       phone: address.phone || "",
// //     });

// //     setEditingId(address.id);

// //     setShowForm(true);

// //     window.scrollTo({
// //       top: 0,

// //       behavior: "smooth",
// //     });
// //   };

// //   // =========================================================

// //   // DELETE

// //   // =========================================================

// //   const handleDelete = async (address) => {
// //     const confirmed = window.confirm(
// //       "Are you sure you want to delete this address?",
// //     );

// //     if (!confirmed) {
// //       return;
// //     }

// //     try {
// //       await API.delete(`/address/${address.id}`);

// //       if (address.selected === true && addresses.length > 1) {
// //         const next = addresses.find(
// //           (item) => String(item.id) !== String(address.id),
// //         );

// //         if (next) {
// //           await API.patch(`/address/${next.id}`, {
// //             selected: true,
// //           });
// //         }
// //       }

// //       await loadAddresses();

// //       window.dispatchEvent(new Event("addressUpdated"));

// //       toast.success("Address deleted");
// //     } catch (error) {
// //       console.log(error);

// //       toast.error("Unable to delete address");
// //     }
// //   };

// //   // =========================================================

// //   // PAGE

// //   // =========================================================

// //   return (
// //     <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] px-3 sm:px-5 lg:px-8 py-5 sm:py-8 transition-colors duration-300">
// //       <div className="max-w-6xl mx-auto">
// //         {/* ===================================================

// //               BACK

// //           =================================================== */}

// //         <button
// //           onClick={() => navigate(-1)}
// //           className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm mb-5 hover:text-blue-700 dark:hover:text-blue-300"
// //         >
// //           <FaArrowLeft />
// //           Back
// //         </button>

// //         {/* ===================================================

// //               HEADER

// //           =================================================== */}

// //         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
// //           <div className="flex items-center gap-3">
// //             <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
// //               <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-xl" />
// //             </div>

// //             <div>
// //               <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
// //                 Saved Address
// //               </h1>

// //               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
// //                 Choose where you want your order delivered.
// //               </p>
// //             </div>
// //           </div>

// //           <button
// //             type="button"
// //             onClick={() => {
// //               if (showForm) {
// //                 resetForm();
// //               } else {
// //                 setShowForm(true);
// //               }
// //             }}
// //             className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition"
// //           >
// //             {showForm ? (
// //               <>
// //                 <FaTimes />
// //                 Cancel
// //               </>
// //             ) : (
// //               <>
// //                 <FaPlus />
// //                 Add New
// //               </>
// //             )}
// //           </button>
// //         </div>

// //         {/* ===================================================

// //               ADD / EDIT FORM

// //           =================================================== */}

// //         {showForm && (
// //           <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm p-5 sm:p-6 mb-6 transition-colors duration-300">
// //             <div className="flex items-center justify-between mb-5">
// //               <div>
// //                 <h2 className="text-xl font-bold text-gray-900 dark:text-white">
// //                   {editingId ? "Edit Address" : "Add New Address"}
// //                 </h2>

// //                 <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
// //                   Your pincode is used to check delivery availability.
// //                 </p>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={resetForm}
// //                 className="w-9 h-9 rounded-full bg-gray-100 dark:bg-[#263653] text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-[#34496d]"
// //               >
// //                 <FaTimes />
// //               </button>
// //             </div>

// //             <form onSubmit={handleSubmit}>
// //               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                 {/* NAME */}

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
// //                     Name
// //                   </label>

// //                   <input
// //                     type="text"
// //                     name="name"
// //                     value={form.name}
// //                     onChange={handleChange}
// //                     placeholder="Enter full name"
// //                     className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
// //                   />
// //                 </div>

// //                 {/* PINCODE */}

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
// //                     Pincode
// //                   </label>

// //                   <input
// //                     type="text"
// //                     inputMode="numeric"
// //                     maxLength={6}
// //                     name="pincode"
// //                     value={form.pincode}
// //                     onChange={handleChange}
// //                     placeholder="Enter 6 digit pincode"
// //                     className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
// //                   />
// //                 </div>

// //                 {/* PHONE */}

// //                 <div>
// //                   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
// //                     Phone
// //                   </label>

// //                   <input
// //                     type="text"
// //                     inputMode="numeric"
// //                     maxLength={10}
// //                     name="phone"
// //                     value={form.phone}
// //                     onChange={handleChange}
// //                     placeholder="Enter phone number"
// //                     className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
// //                   />
// //                 </div>

// //                 {/* ADDRESS */}

// //                 <div className="md:col-span-2">
// //                   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
// //                     Full Address
// //                   </label>

// //                   <textarea
// //                     name="fullAddress"
// //                     value={form.fullAddress}
// //                     onChange={handleChange}
// //                     rows={3}
// //                     placeholder="House number, street, area, city, state"
// //                     className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition resize-none"
// //                   />
// //                 </div>
// //               </div>

// //               <div className="flex justify-end mt-5">
// //                 <button
// //                   type="submit"
// //                   className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition"
// //                 >
// //                   <FaSave />

// //                   {editingId ? "Update Address" : "Save Address"}
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         )}

// //         {/* ===================================================

// //               ADDRESS LIST

// //           =================================================== */}

// //         <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm overflow-hidden transition-colors duration-300">
// //           <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex items-center justify-between">
// //             <div>
// //               <h2 className="font-bold text-lg text-gray-900 dark:text-white">
// //                 Saved addresses
// //               </h2>

// //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //                 {addresses.length}{" "}
// //                 {addresses.length === 1 ? "address" : "addresses"} saved
// //               </p>
// //             </div>

// //             <FaHome className="text-blue-600 dark:text-blue-400" />
// //           </div>

// //           {/* LOADING */}

// //           {loading && (
// //             <div className="p-10 text-center">
// //               <div className="w-8 h-8 mx-auto rounded-full border-4 border-blue-100 dark:border-blue-900 border-t-blue-600 animate-spin" />

// //               <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
// //                 Loading addresses...
// //               </p>
// //             </div>
// //           )}

// //           {/* EMPTY */}

// //           {!loading && addresses.length === 0 && (
// //             <div className="p-10 text-center">
// //               <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
// //                 <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-2xl" />
// //               </div>

// //               <h3 className="font-bold text-lg text-gray-900 dark:text-white mt-4">
// //                 No saved address
// //               </h3>

// //               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
// //                 Add an address before placing your order.
// //               </p>

// //               <button
// //                 type="button"
// //                 onClick={() => setShowForm(true)}
// //                 className="mt-5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
// //               >
// //                 Add New Address
// //               </button>
// //             </div>
// //           )}

// //           {/* ADDRESS CARDS */}

// //           {!loading && addresses.length > 0 && (
// //             <div>
// //               {addresses.map((address) => {
// //                 const isSelected = address.selected === true;

// //                 return (
// //                   <div
// //                     key={address.id}
// //                     className={`p-4 sm:p-5 border-b last:border-b-0 border-gray-200 dark:border-[#33476b] transition ${
// //                       isSelected
// //                         ? "bg-blue-50/70 dark:bg-blue-500/10"
// //                         : "bg-white dark:bg-[#172033] hover:bg-gray-50 dark:hover:bg-[#1d2a40]"
// //                     }`}
// //                   >
// //                     <div className="flex items-start gap-3 sm:gap-4">
// //                       {/* LOCATION ICON */}

// //                       <div
// //                         className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
// //                           isSelected
// //                             ? "bg-blue-100 dark:bg-blue-500/20"
// //                             : "bg-gray-100 dark:bg-[#263653]"
// //                         }`}
// //                       >
// //                         <FaMapMarkerAlt
// //                           className={
// //                             isSelected
// //                               ? "text-blue-600 dark:text-blue-400"
// //                               : "text-gray-500 dark:text-gray-300"
// //                           }
// //                         />
// //                       </div>

// //                       {/* INFORMATION */}

// //                       <div className="flex-1 min-w-0">
// //                         <div className="flex flex-wrap items-center gap-2">
// //                           <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white">
// //                             {address.name || "User"}
// //                           </h3>

// //                           <span className="text-gray-500 dark:text-gray-400 font-medium text-sm">
// //                             {address.pincode}
// //                           </span>

// //                           {isSelected && (
// //                             <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold">
// //                               <FaCheckCircle />
// //                               Selected
// //                             </span>
// //                           )}
// //                         </div>

// //                         <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 leading-6">
// //                           {address.fullAddress}
// //                         </p>

// //                         {address.phone && (
// //                           <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-2">
// //                             <FaPhone />

// //                             {address.phone}
// //                           </div>
// //                         )}

// //                         {!isSelected && (
// //                           <button
// //                             type="button"
// //                             onClick={() => handleSelectAddress(address.id)}
// //                             className="mt-3 inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline"
// //                           >
// //                             <FaLocationArrow />
// //                             Deliver to this address
// //                           </button>
// //                         )}
// //                       </div>

// //                       {/* ACTION BUTTONS */}

// //                       <div className="flex items-center gap-2">
// //                         <button
// //                           type="button"
// //                           onClick={() => handleEdit(address)}
// //                           title="Edit address"
// //                           className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-gray-200 dark:border-[#3B5B92] bg-white dark:bg-[#263653] text-blue-600 dark:text-blue-400 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-500/10 transition"
// //                         >
// //                           <FaEdit />
// //                         </button>

// //                         <button
// //                           type="button"
// //                           onClick={() => handleDelete(address)}
// //                           title="Delete address"
// //                           className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#263653] text-red-500 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-500/10 transition"
// //                         >
// //                           <FaTrash />
// //                         </button>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // =========================================================

// // // CUSTOMER CARE

// // // =========================================================

// // export const CustomerCare = () => {
// //   const navigate = useNavigate();

// //   return (
// //     <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] px-4 py-8 transition-colors duration-300">
// //       <div className="max-w-5xl mx-auto">
// //         <button
// //           onClick={() => navigate(-1)}
// //           className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold mb-6"
// //         >
// //           <FaArrowLeft />
// //           Back
// //         </button>

// //         <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm p-6">
// //           <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
// //             Customer Care
// //           </h1>

// //           <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
// //             We are here to help you.
// //           </p>

// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
// //             <div className="bg-blue-50 dark:bg-blue-500/10 rounded-xl p-5">
// //               <h3 className="font-bold text-gray-900 dark:text-white">
// //                 Order Support
// //               </h3>

// //               <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
// //                 Get help with your orders and delivery.
// //               </p>
// //             </div>

// //             <div className="bg-red-50 dark:bg-red-500/10 rounded-xl p-5">
// //               <h3 className="font-bold text-gray-900 dark:text-white">
// //                 Returns
// //               </h3>

// //               <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
// //                 Get assistance with returns and refunds.
// //               </p>
// //             </div>

// //             <div className="bg-green-50 dark:bg-green-500/10 rounded-xl p-5">
// //               <h3 className="font-bold text-gray-900 dark:text-white">
// //                 General Help
// //               </h3>

// //               <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
// //                 Contact us for general shopping support.
// //               </p>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// import React, { useEffect, useState } from "react";

// import { useLocation, useNavigate } from "react-router-dom";

// import {
//   FaArrowLeft,
//   FaMapMarkerAlt,
//   FaPlus,
//   FaEdit,
//   FaTrash,
//   FaCheckCircle,
//   FaPhone,
//   FaTimes,
//   FaSave,
//   FaHome,
//   FaLocationArrow,
//   FaShoppingBag,
//   FaUserCircle,
//   FaHeart,
//   FaHeadset,
// } from "react-icons/fa";

// import toast from "react-hot-toast";

// import { API } from "../api";

// // =========================================================

// // PROFILE

// // =========================================================

// // =========================================================

// // SHARED ACCOUNT LAYOUT

// // =========================================================

// const AccountSidebar = () => {
//   const navigate = useNavigate();

//   const location = useLocation();

//   const isActive = (path) => location.pathname === path;

//   const itemClass = (path) =>
//     `w-full flex items-center gap-3 px-4 py-3.5 text-left text-sm transition ${
//       isActive(path)
//         ? "bg-blue-50 dark:bg-[#1d2b43] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-400"
//         : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#1d2b43]"
//     }`;

//   return (
//     <aside className="relative w-full">
//       <div className="space-y-4">
//         <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm overflow-hidden">
//           <div className="p-4 sm:p-5 flex items-center gap-3">
//             <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
//               HC
//             </div>

//             <div className="min-w-0">
//               <p className="text-[11px] text-gray-500 dark:text-gray-400">
//                 Hello,
//               </p>

//               <p className="font-bold text-gray-900 dark:text-white truncate">
//                 Abhira & Aura Customer
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm overflow-hidden">
//           <button
//             type="button"
//             onClick={() => navigate("/orders")}
//             className={itemClass("/orders")}
//           >
//             <FaShoppingBag className="text-blue-600 dark:text-blue-400" />

//             <span className="flex-1">My Orders</span>

//             <span className="text-gray-400">›</span>
//           </button>

//           <div className="border-t border-gray-200 dark:border-[#33476b]" />

//           <div className="px-4 pt-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
//             Account Settings
//           </div>

//           <button
//             type="button"
//             onClick={() => navigate("/profile")}
//             className={itemClass("/profile")}
//           >
//             <FaUserCircle />

//             <span>Profile Information</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => navigate("/saved-address")}
//             className={itemClass("/saved-address")}
//           >
//             <FaMapMarkerAlt />

//             <span>Manage Addresses</span>
//           </button>

//           <div className="border-t border-gray-200 dark:border-[#33476b] mt-1" />

//           <div className="px-4 pt-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
//             My Stuff
//           </div>

//           <button
//             type="button"
//             onClick={() => navigate("/wishlist")}
//             className={itemClass("/wishlist")}
//           >
//             <FaHeart className="text-red-500" />

//             <span>My Wishlist</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => navigate("/customer-care")}
//             className={itemClass("/customer-care")}
//           >
//             <FaHeadset className="text-green-500" />

//             <span>Help &amp; Support</span>
//           </button>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export const AccountLayout = ({ children }) => {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-[#f5f7fb] dark:bg-[#0f172a] px-3 sm:px-5 lg:px-8 py-5 sm:py-8 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto">
//         <button
//           type="button"
//           onClick={() => navigate("/")}
//           className="inline-flex items-center gap-2 mb-5 text-blue-600 dark:text-blue-400 font-semibold hover:underline"
//         >
//           <FaArrowLeft />
//           Back
//         </button>

//         <div className="flex flex-col md:flex-row items-start gap-5 w-full">
//           <div className="w-full md:w-[260px] lg:w-[285px] md:flex-shrink-0 relative z-10">
//             <AccountSidebar />
//           </div>
//           <main className="relative z-0 w-full min-w-0 flex-1">{children}</main>
//         </div>
//       </div>
//     </div>
//   );
// };

// export const Profile = () => {
//   const navigate = useNavigate();

//   const [user, setUser] = useState(null);

//   const [addresses, setAddresses] = useState([]);

//   const [loading, setLoading] = useState(true);

//   const [editingAdditional, setEditingAdditional] = useState(false);

//   const [savingAdditional, setSavingAdditional] = useState(false);

//   const [additionalForm, setAdditionalForm] = useState({
//     gender: "",

//     alternatePhone: "",

//     dateOfBirth: "",
//   });

//   const getUserId = (value) =>
//     String(value?.id || value?.email || value?.username || "");

//   useEffect(() => {
//     const loadProfile = async () => {
//       try {
//         setLoading(true);

//         const storedUser = localStorage.getItem("user");

//         if (storedUser) {
//           try {
//             const parsedUser = JSON.parse(storedUser);

//             setUser(parsedUser);

//             setAdditionalForm({
//               gender: parsedUser?.gender || "",

//               alternatePhone:
//                 parsedUser?.alternatePhone || parsedUser?.alternateMobile || "",

//               dateOfBirth: parsedUser?.dateOfBirth || parsedUser?.dob || "",
//             });
//           } catch (error) {
//             console.log("User data error:", error);
//           }
//         }

//         const addressResponse = await API.get("/address");

//         const addressData = Array.isArray(addressResponse.data)
//           ? addressResponse.data
//           : [];

//         setAddresses(addressData);
//       } catch (error) {
//         console.log("Profile loading error:", error);

//         setAddresses([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadProfile();
//   }, []);

//   const displayName =
//     user?.name ||
//     user?.username ||
//     user?.fullName ||
//     user?.displayName ||
//     "Abhira & Aura Customer";

//   const email = user?.email || "Email not added";

//   const phone =
//     user?.phone ||
//     user?.mobile ||
//     user?.mobileNumber ||
//     user?.phoneNumber ||
//     "Mobile number not added";

//   const initials = displayName

//     .split(" ")

//     .filter(Boolean)

//     .slice(0, 2)

//     .map((part) => part.charAt(0).toUpperCase())

//     .join("");

//   const defaultAddress =
//     addresses.find((address) => address.selected === true) ||
//     addresses.find(
//       (address) =>
//         String(address.id) === localStorage.getItem("selectedAddressId"),
//     ) ||
//     addresses[0] ||
//     null;

//   const handleAdditionalChange = (event) => {
//     const { name, value } = event.target;

//     setAdditionalForm((previous) => ({
//       ...previous,

//       [name]: value,
//     }));
//   };

//   const handleUpdateAdditionalInfo = async () => {
//     try {
//       setSavingAdditional(true);

//       const updatedUser = {
//         ...user,

//         gender: additionalForm.gender.trim(),

//         alternatePhone: additionalForm.alternatePhone.trim(),

//         dateOfBirth: additionalForm.dateOfBirth,
//       };

//       // Only additional profile information is updated here.

//       // Name, email and signup-time phone number are never changed.

//       if (user?.id) {
//         try {
//           await API.patch(`/users/${user.id}`, {
//             gender: updatedUser.gender,

//             alternatePhone: updatedUser.alternatePhone,

//             dateOfBirth: updatedUser.dateOfBirth,
//           });
//         } catch (apiError) {
//           console.log("Additional profile API update skipped:", apiError);
//         }
//       }

//       localStorage.setItem("user", JSON.stringify(updatedUser));

//       setUser(updatedUser);

//       setEditingAdditional(false);

//       window.dispatchEvent(new Event("userUpdated"));

//       toast.success("Additional information updated");
//     } catch (error) {
//       console.log("Additional profile update error:", error);

//       toast.error("Unable to update information");
//     } finally {
//       setSavingAdditional(false);
//     }
//   };

//   const goToAddresses = () => {
//     navigate("/saved-address", {
//       state: {
//         returnTo: "/profile",
//       },
//     });
//   };

//   const goToWishlist = () => {
//     navigate("/wishlist");
//   };

//   const goToOrders = () => {
//     navigate("/orders");
//   };

//   return (
//     <main className="space-y-5 min-w-0">
//       {/* Header */}

//       <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm p-5 sm:p-7">
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div>
//             <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
//               My Profile
//             </h1>

//             <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
//               Manage your account information, addresses and wishlist.
//             </p>
//           </div>

//           <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
//             {initials || "H"}
//           </div>
//         </div>
//       </section>

//       {/* Personal Information */}

//       <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm overflow-hidden">
//         <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//           <div>
//             <h2 className="font-bold text-gray-900 dark:text-white">
//               Personal Information
//             </h2>

//             <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//               Your name, email and primary phone number come from your signup
//               account.
//             </p>
//           </div>

//           {!editingAdditional ? (
//             <button
//               type="button"
//               onClick={() => {
//                 setAdditionalForm({
//                   gender: user?.gender || "",

//                   alternatePhone:
//                     user?.alternatePhone || user?.alternateMobile || "",

//                   dateOfBirth: user?.dateOfBirth || user?.dob || "",
//                 });

//                 setEditingAdditional(true);
//               }}
//               className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#1d2b43] text-sm font-semibold transition"
//             >
//               <FaEdit />
//               Update More Information
//             </button>
//           ) : (
//             <button
//               type="button"
//               onClick={() => setEditingAdditional(false)}
//               className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-[#4d6288] text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1d2b43] text-sm font-semibold transition"
//             >
//               <FaTimes />
//               Cancel
//             </button>
//           )}
//         </div>

//         {/* Signup information - read only */}

//         <div className="grid grid-cols-1 sm:grid-cols-2">
//           <div className="px-5 sm:px-6 py-5 border-b sm:border-r border-gray-100 dark:border-[#33476b]">
//             <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
//               Full Name
//             </p>

//             <p className="font-semibold text-gray-900 dark:text-white">
//               {displayName}
//             </p>

//             <p className="text-[11px] text-gray-400 mt-1">From signup</p>
//           </div>

//           <div className="px-5 sm:px-6 py-5 border-b border-gray-100 dark:border-[#33476b]">
//             <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
//               Email Address
//             </p>

//             <p className="font-semibold text-gray-900 dark:text-white break-all">
//               {email}
//             </p>

//             <p className="text-[11px] text-gray-400 mt-1">From signup</p>
//           </div>

//           <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
//             <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
//               Primary Mobile Number
//             </p>

//             <p className="font-semibold text-gray-900 dark:text-white">
//               {phone}
//             </p>

//             <p className="text-[11px] text-gray-400 mt-1">From signup</p>
//           </div>

//           <div className="px-5 sm:px-6 py-5">
//             <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
//               Account ID
//             </p>

//             <p className="font-semibold text-gray-900 dark:text-white">
//               {getUserId(user) || "Not available"}
//             </p>
//           </div>
//         </div>

//         {/* Additional information */}

//         {!editingAdditional ? (
//           <div className="border-t border-gray-200 dark:border-[#33476b]">
//             <div className="px-5 sm:px-6 py-4">
//               <h3 className="font-semibold text-gray-900 dark:text-white">
//                 Additional Information
//               </h3>

//               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//                 Optional details you can add or update anytime.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-gray-100 dark:border-[#33476b]">
//               <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
//                 <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
//                   Gender
//                 </p>

//                 <p className="font-semibold text-gray-900 dark:text-white">
//                   {user?.gender || "Not added"}
//                 </p>
//               </div>

//               <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
//                 <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
//                   Alternate Phone
//                 </p>

//                 <p className="font-semibold text-gray-900 dark:text-white">
//                   {user?.alternatePhone || user?.alternateMobile || "Not added"}
//                 </p>
//               </div>

//               <div className="px-5 sm:px-6 py-5">
//                 <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
//                   Date of Birth
//                 </p>

//                 <p className="font-semibold text-gray-900 dark:text-white">
//                   {user?.dateOfBirth || user?.dob || "Not added"}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="border-t border-gray-200 dark:border-[#33476b] p-5 sm:p-6">
//             <div className="mb-5">
//               <h3 className="font-semibold text-gray-900 dark:text-white">
//                 Update More Information
//               </h3>

//               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//                 Your signup name, email and primary phone number will not be
//                 changed here.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
//                   Gender
//                 </label>

//                 <select
//                   name="gender"
//                   value={additionalForm.gender}
//                   onChange={handleAdditionalChange}
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                   <option value="">Select gender</option>

//                   <option value="Male">Male</option>

//                   <option value="Female">Female</option>

//                   <option value="Other">Other</option>

//                   <option value="Prefer not to say">Prefer not to say</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
//                   Alternate Phone Number
//                 </label>

//                 <input
//                   type="tel"
//                   name="alternatePhone"
//                   value={additionalForm.alternatePhone}
//                   onChange={handleAdditionalChange}
//                   placeholder="Optional alternate number"
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
//                   Date of Birth
//                 </label>

//                 <input
//                   type="date"
//                   name="dateOfBirth"
//                   value={additionalForm.dateOfBirth}
//                   onChange={handleAdditionalChange}
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>
//             </div>

//             <div className="mt-5 flex flex-col sm:flex-row gap-3">
//               <button
//                 type="button"
//                 onClick={handleUpdateAdditionalInfo}
//                 disabled={savingAdditional}
//                 className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold transition"
//               >
//                 <FaSave />

//                 {savingAdditional ? "Saving..." : "Save Information"}
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setEditingAdditional(false)}
//                 className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-gray-300 dark:border-[#4d6288] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1d2b43] font-semibold transition"
//               >
//                 <FaTimes />
//                 Cancel
//               </button>
//             </div>
//           </div>
//         )}
//       </section>

//       {/* Address */}

//       <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm overflow-hidden">
//         <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//           <div>
//             <h2 className="font-bold text-gray-900 dark:text-white">
//               Manage Addresses
//             </h2>

//             <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//               Your saved delivery addresses
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={goToAddresses}
//             className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
//           >
//             <FaMapMarkerAlt />
//             View Addresses
//           </button>
//         </div>

//         <div className="p-5 sm:p-6">
//           {loading ? (
//             <div className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
//               Loading address...
//             </div>
//           ) : defaultAddress ? (
//             <div className="rounded-xl border border-blue-200 dark:border-[#3b5b92] bg-blue-50/60 dark:bg-[#111827] p-4 sm:p-5">
//               <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
//                 <div className="flex gap-3">
//                   <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#263653] text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 shadow-sm">
//                     <FaHome />
//                   </div>

//                   <div>
//                     <div className="flex flex-wrap items-center gap-2">
//                       <h3 className="font-bold text-gray-900 dark:text-white">
//                         {defaultAddress.name || "Delivery Address"}
//                       </h3>

//                       <span className="px-2 py-1 rounded-md bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase">
//                         Default
//                       </span>
//                     </div>

//                     <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
//                       {defaultAddress.fullAddress ||
//                         defaultAddress.address ||
//                         "Address details not available"}
//                     </p>

//                     <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
//                       <span className="font-semibold">Pincode:</span>{" "}
//                       {defaultAddress.pincode || "—"}
//                     </p>

//                     {defaultAddress.phone && (
//                       <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
//                         <span className="font-semibold">Phone:</span>{" "}
//                         {defaultAddress.phone}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <div className="rounded-xl border border-dashed border-gray-300 dark:border-[#4d6fa8] p-8 text-center">
//               <FaMapMarkerAlt className="mx-auto text-3xl text-blue-500" />

//               <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
//                 No address saved
//               </h3>

//               <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
//                 Add a delivery address to make checkout faster.
//               </p>

//               <button
//                 type="button"
//                 onClick={goToAddresses}
//                 className="mt-4 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
//               >
//                 Add Address
//               </button>
//             </div>
//           )}
//         </div>
//       </section>
//     </main>
//   );
// };

// export const Orders = () => {
//   const navigate = useNavigate();
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [loadError, setLoadError] = useState(false);
//   const [selectedOrder, setSelectedOrder] = useState(null);

//   useEffect(() => {
//     let active = true;

//     const loadOrders = async () => {
//       try {
//         setLoading(true);
//         setLoadError(false);
//         const response = await API.get("/orders");
//         const allOrders = Array.isArray(response.data) ? response.data : [];

//         let currentUser = null;
//         try {
//           currentUser = JSON.parse(localStorage.getItem("user") || "null");
//         } catch {
//           currentUser = null;
//         }

//         // Show only this customer's orders when the order has customer details.
//         // If older order records have no customer identifier, keep them visible
//         // so legacy orders are not silently lost.
//         const userKeys = [
//           currentUser?.id,
//           currentUser?.email,
//           currentUser?.username,
//         ]
//           .filter(
//             (value) =>
//               value !== undefined && value !== null && String(value).trim(),
//           )
//           .map((value) => String(value).trim().toLowerCase());

//         const filteredOrders = allOrders.filter((order) => {
//           const orderKeys = [
//             order?.userId,
//             order?.customerId,
//             order?.userEmail,
//             order?.customerEmail,
//             order?.email,
//             order?.username,
//           ]
//             .filter(
//               (value) =>
//                 value !== undefined && value !== null && String(value).trim(),
//             )
//             .map((value) => String(value).trim().toLowerCase());

//           if (orderKeys.length === 0 || userKeys.length === 0) return true;
//           return orderKeys.some((key) => userKeys.includes(key));
//         });

//         filteredOrders.sort((a, b) => {
//           const dateA = new Date(
//             a?.createdAt || a?.orderDate || a?.date || 0,
//           ).getTime();
//           const dateB = new Date(
//             b?.createdAt || b?.orderDate || b?.date || 0,
//           ).getTime();
//           return dateB - dateA;
//         });

//         if (active) setOrders(filteredOrders);
//       } catch (error) {
//         console.error("Unable to load orders:", error);
//         if (active) {
//           setOrders([]);
//           setLoadError(true);
//         }
//       } finally {
//         if (active) setLoading(false);
//       }
//     };

//     loadOrders();
//     return () => {
//       active = false;
//     };
//   }, []);

//   const formatMoney = (value) => {
//     const amount = Number(value);
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 2,
//     }).format(Number.isFinite(amount) ? amount : 0);
//   };

//   const getOrderItems = (order) => {
//     if (Array.isArray(order?.items)) return order.items;
//     if (Array.isArray(order?.products)) return order.products;
//     if (Array.isArray(order?.cartItems)) return order.cartItems;
//     return [];
//   };

//   const getItemName = (item) =>
//     item?.name || item?.title || item?.productName || item?.c_name || "Product";

//   const getItemPrice = (item) =>
//     Number(
//       item?.price ?? item?.unitPrice ?? item?.c_price ?? item?.salePrice ?? 0,
//     ) || 0;

//   const getItemQuantity = (item) =>
//     Math.max(1, Number(item?.quantity ?? item?.qty ?? item?.count ?? 1) || 1);

//   const getOrderTotal = (order) => {
//     const explicitTotal =
//       order?.totalAmount ??
//       order?.totalPrice ??
//       order?.grandTotal ??
//       order?.total;
//     if (
//       explicitTotal !== undefined &&
//       explicitTotal !== null &&
//       explicitTotal !== ""
//     ) {
//       return Number(explicitTotal) || 0;
//     }
//     return getOrderItems(order).reduce(
//       (sum, item) => sum + getItemPrice(item) * getItemQuantity(item),
//       0,
//     );
//   };

//   const getOrderDate = (order) => {
//     const rawDate =
//       order?.createdAt || order?.orderDate || order?.date || order?.created_at;
//     if (!rawDate) return "Date not available";
//     const parsed = new Date(rawDate);
//     return Number.isNaN(parsed.getTime())
//       ? String(rawDate)
//       : parsed.toLocaleString("en-IN", {
//           day: "2-digit",
//           month: "short",
//           year: "numeric",
//           hour: "2-digit",
//           minute: "2-digit",
//         });
//   };

//   const escapeHtml = (value) =>
//     String(value ?? "").replace(
//       /[&<>"']/g,
//       (character) =>
//         ({
//           "&": "&amp;",
//           "<": "&lt;",
//           ">": "&gt;",
//           '"': "&quot;",
//           "'": "&#39;",
//         })[character],
//     );

//   const downloadInvoice = (order) => {
//     const items = getOrderItems(order);
//     const invoiceRows = items.length
//       ? items
//           .map(
//             (item) => `
//           <tr>
//             <td>${escapeHtml(getItemName(item))}</td>
//             <td class="number">${getItemQuantity(item)}</td>
//             <td class="number">${formatMoney(getItemPrice(item))}</td>
//             <td class="number">${formatMoney(getItemPrice(item) * getItemQuantity(item))}</td>
//           </tr>`,
//           )
//           .join("")
//       : `<tr><td colspan="4">Order item details are not available.</td></tr>`;

//     const orderNumber =
//       order?.orderNumber || order?.orderId || order?.id || "—";
//     const customer =
//       order?.customerName || order?.name || order?.userName || "Customer";
//     const address =
//       order?.shippingAddress?.fullAddress ||
//       order?.shippingAddress?.address ||
//       order?.address?.fullAddress ||
//       order?.address?.address ||
//       (typeof order?.shippingAddress === "string"
//         ? order.shippingAddress
//         : "") ||
//       (typeof order?.address === "string" ? order.address : "") ||
//       "Not provided";
//     const payment =
//       order?.paymentMethod ||
//       order?.paymentType ||
//       order?.payment?.method ||
//       "Not specified";
//     const status = order?.status || order?.orderStatus || "Order placed";

//     const invoiceWindow = window.open("", "_blank", "width=900,height=700");
//     if (!invoiceWindow) {
//       toast.error("Please allow pop-ups to print or save your invoice.");
//       return;
//     }

//     invoiceWindow.document
//       .write(`<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
//       <title>Invoice ${escapeHtml(orderNumber)}</title>
//       <style>
//         body{font-family:Arial,sans-serif;color:#1f2937;margin:32px;line-height:1.5}
//         .top{display:flex;justify-content:space-between;gap:20px;border-bottom:2px solid #2563eb;padding-bottom:18px}
//         h1{margin:0;color:#1d4ed8}h2{font-size:18px;margin-top:28px}
//         .muted{color:#6b7280;font-size:13px}.details{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}
//         .detail{background:#f8fafc;padding:12px;border-radius:8px}table{width:100%;border-collapse:collapse;margin-top:12px}
//         th,td{border-bottom:1px solid #e5e7eb;padding:12px 8px;text-align:left}th{background:#f3f4f6}
//         .number{text-align:right;white-space:nowrap}.total{text-align:right;font-size:20px;font-weight:bold;margin-top:20px}
//         .footer{margin-top:36px;border-top:1px solid #e5e7eb;padding-top:14px;font-size:12px;color:#6b7280}
//         @media print{body{margin:16mm}.no-print{display:none}}
//       </style></head><body>
//       <div class="top"><div><h1>Abhira &amp; Aura</h1><div class="muted">Order Invoice</div></div>
//       <div style="text-align:right"><strong>Invoice / Order #${escapeHtml(orderNumber)}</strong><br/><span class="muted">${escapeHtml(getOrderDate(order))}</span></div></div>
//       <div class="details">
//         <div class="detail"><strong>Bill to</strong><br/>${escapeHtml(customer)}<br/>${escapeHtml(order?.email || order?.customerEmail || "")}</div>
//         <div class="detail"><strong>Delivery address</strong><br/>${escapeHtml(address)}</div>
//         <div class="detail"><strong>Payment method</strong><br/>${escapeHtml(payment)}</div>
//         <div class="detail"><strong>Order status</strong><br/>${escapeHtml(status)}</div>
//       </div>
//       <h2>Order items</h2><table><thead><tr><th>Item</th><th class="number">Qty</th><th class="number">Price</th><th class="number">Amount</th></tr></thead>
//       <tbody>${invoiceRows}</tbody></table>
//       <div class="total">Total: ${formatMoney(getOrderTotal(order))}</div>
//       <div class="footer">Thank you for shopping with Abhira &amp; Aura.</div>
//       <button class="no-print" onclick="window.print()" style="margin-top:20px;padding:10px 18px;background:#2563eb;color:white;border:0;border-radius:6px;cursor:pointer">Print / Save as PDF</button>
//       </body></html>`);
//     invoiceWindow.document.close();
//   };

//   const statusClass = (status) => {
//     const normalized = String(status || "Order placed").toLowerCase();
//     if (normalized.includes("deliver"))
//       return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
//     if (normalized.includes("cancel") || normalized.includes("fail"))
//       return "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";
//     if (normalized.includes("ship") || normalized.includes("dispatch"))
//       return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
//     return "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400";
//   };

//   return (
//     <div className="min-w-0 space-y-5">
//       <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm p-5 sm:p-7">
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div>
//             <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
//               My Orders
//             </h1>
//             <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//               View your purchases and print invoices.
//             </p>
//           </div>
//           <button
//             type="button"
//             onClick={() => navigate("/")}
//             className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//           >
//             <FaShoppingBag /> Continue Shopping
//           </button>
//         </div>
//       </div>

//       {loading ? (
//         <div className="bg-white dark:bg-[#172033] rounded-2xl p-12 text-center border border-gray-200 dark:border-[#33476b]">
//           <div className="w-9 h-9 mx-auto rounded-full border-4 border-blue-100 dark:border-blue-900 border-t-blue-600 animate-spin" />
//           <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
//             Loading your orders...
//           </p>
//         </div>
//       ) : loadError ? (
//         <div className="bg-white dark:bg-[#172033] rounded-2xl p-8 text-center border border-gray-200 dark:border-[#33476b]">
//           <p className="font-semibold text-gray-900 dark:text-white">
//             Could not load orders
//           </p>
//           <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
//             Check that JSON Server is running and your database has an{" "}
//             <code>orders</code> array.
//           </p>
//           <button
//             type="button"
//             onClick={() => window.location.reload()}
//             className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold"
//           >
//             Try Again
//           </button>
//         </div>
//       ) : orders.length === 0 ? (
//         <div className="bg-white dark:bg-[#172033] rounded-2xl p-10 sm:p-14 text-center border border-gray-200 dark:border-[#33476b]">
//           <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
//             <FaShoppingBag className="text-2xl" />
//           </div>
//           <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-4">
//             No orders yet
//           </h2>
//           <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
//             Your orders will appear here after checkout saves them to the
//             database.
//           </p>
//           <button
//             type="button"
//             onClick={() => navigate("/")}
//             className="mt-5 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//           >
//             Start Shopping
//           </button>
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {orders.map((order, index) => {
//             const items = getOrderItems(order);
//             const orderId =
//               order?.orderNumber ||
//               order?.orderId ||
//               order?.id ||
//               `ORDER-${index + 1}`;
//             const status =
//               order?.status || order?.orderStatus || "Order placed";
//             const isExpanded =
//               String(selectedOrder) === String(order?.id ?? orderId);
//             return (
//               <section
//                 key={order?.id ?? orderId}
//                 className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm overflow-hidden"
//               >
//                 <div className="p-4 sm:p-6 bg-gray-50/80 dark:bg-[#111827] border-b border-gray-200 dark:border-[#33476b]">
//                   <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
//                       <div>
//                         <p className="text-xs text-gray-500 dark:text-gray-400">
//                           ORDER ID
//                         </p>
//                         <p className="font-bold text-sm text-gray-900 dark:text-white mt-1 break-all">
//                           #{orderId}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-xs text-gray-500 dark:text-gray-400">
//                           ORDER DATE
//                         </p>
//                         <p className="font-semibold text-sm text-gray-900 dark:text-white mt-1">
//                           {getOrderDate(order)}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-xs text-gray-500 dark:text-gray-400">
//                           TOTAL AMOUNT
//                         </p>
//                         <p className="font-bold text-sm text-gray-900 dark:text-white mt-1">
//                           {formatMoney(getOrderTotal(order))}
//                         </p>
//                       </div>
//                     </div>
//                     <span
//                       className={`self-start inline-flex px-3 py-1.5 rounded-full text-xs font-bold ${statusClass(status)}`}
//                     >
//                       {status}
//                     </span>
//                   </div>
//                 </div>
//                 <div className="p-4 sm:p-6">
//                   <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm font-semibold text-gray-900 dark:text-white">
//                         {items.length} {items.length === 1 ? "item" : "items"}{" "}
//                         in this order
//                       </p>
//                       {items.length > 0 ? (
//                         <div className="mt-3 space-y-3">
//                           {items
//                             .slice(0, isExpanded ? items.length : 2)
//                             .map((item, itemIndex) => {
//                               const image =
//                                 item?.image ||
//                                 item?.img ||
//                                 item?.c_img ||
//                                 item?.thumbnail ||
//                                 item?.imageUrl;
//                               return (
//                                 <div
//                                   key={item?.id ?? `${orderId}-${itemIndex}`}
//                                   className="flex items-center gap-3"
//                                 >
//                                   {image ? (
//                                     <img
//                                       src={image}
//                                       alt={getItemName(item)}
//                                       className="w-14 h-14 rounded-lg object-cover border border-gray-200 dark:border-[#33476b]"
//                                     />
//                                   ) : (
//                                     <div className="w-14 h-14 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-blue-500">
//                                       <FaShoppingBag />
//                                     </div>
//                                   )}
//                                   <div className="flex-1 min-w-0">
//                                     <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">
//                                       {getItemName(item)}
//                                     </p>
//                                     <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//                                       Qty: {getItemQuantity(item)} ·{" "}
//                                       {formatMoney(getItemPrice(item))} each
//                                     </p>
//                                   </div>
//                                   <p className="text-sm font-semibold text-gray-900 dark:text-white">
//                                     {formatMoney(
//                                       getItemPrice(item) *
//                                         getItemQuantity(item),
//                                     )}
//                                   </p>
//                                 </div>
//                               );
//                             })}
//                           {items.length > 2 && (
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 setSelectedOrder(
//                                   isExpanded ? null : (order?.id ?? orderId),
//                                 )
//                               }
//                               className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
//                             >
//                               {isExpanded
//                                 ? "Show fewer items"
//                                 : `View all ${items.length} items`}
//                             </button>
//                           )}
//                         </div>
//                       ) : (
//                         <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
//                           Item details are not available for this order.
//                         </p>
//                       )}
//                     </div>
//                     <div className="flex flex-col sm:items-end gap-2 shrink-0">
//                       <button
//                         type="button"
//                         onClick={() => downloadInvoice(order)}
//                         className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-sm font-semibold"
//                       >
//                         <span>↓</span> Invoice / Save PDF
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() =>
//                           setSelectedOrder(
//                             isExpanded ? null : (order?.id ?? orderId),
//                           )
//                         }
//                         className="px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
//                       >
//                         {isExpanded ? "Hide details" : "View details"}
//                       </button>
//                     </div>
//                   </div>
//                   {isExpanded && (
//                     <div className="mt-5 pt-5 border-t border-gray-200 dark:border-[#33476b] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
//                       <div>
//                         <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
//                           Payment method
//                         </p>
//                         <p className="mt-1 text-gray-900 dark:text-white">
//                           {order?.paymentMethod ||
//                             order?.paymentType ||
//                             order?.payment?.method ||
//                             "Not specified"}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
//                           Delivery address
//                         </p>
//                         <p className="mt-1 text-gray-900 dark:text-white">
//                           {order?.shippingAddress?.fullAddress ||
//                             order?.shippingAddress?.address ||
//                             order?.address?.fullAddress ||
//                             order?.address?.address ||
//                             (typeof order?.shippingAddress === "string"
//                               ? order.shippingAddress
//                               : "") ||
//                             (typeof order?.address === "string"
//                               ? order.address
//                               : "") ||
//                             "Not provided"}
//                         </p>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </section>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// // =========================================================

// // SAVED ADDRESSES

// // =========================================================

// export const SavedAddresses = () => {
//   const navigate = useNavigate();

//   const location = useLocation();

//   const [addresses, setAddresses] = useState([]);

//   const [loading, setLoading] = useState(true);

//   const [showForm, setShowForm] = useState(false);

//   const [editingId, setEditingId] = useState(null);

//   const [form, setForm] = useState({
//     name: "",

//     pincode: "",

//     fullAddress: "",

//     phone: "",
//   });

//   // =========================================================

//   // LOAD

//   // =========================================================

//   const loadAddresses = async () => {
//     try {
//       setLoading(true);

//       const response = await API.get("/address");

//       const data = Array.isArray(response.data) ? response.data : [];

//       setAddresses(data);
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to load addresses");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadAddresses();
//   }, []);

//   // =========================================================

//   // CHANGE FORM

//   // =========================================================

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setForm({
//       ...form,

//       [name]: value,
//     });
//   };

//   // =========================================================

//   // RESET

//   // =========================================================

//   const resetForm = () => {
//     setForm({
//       name: "",

//       pincode: "",

//       fullAddress: "",

//       phone: "",
//     });

//     setEditingId(null);

//     setShowForm(false);
//   };

//   // =========================================================

//   // SUBMIT

//   // =========================================================

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     const name = form.name.trim();

//     const pincode = form.pincode.trim().replace(/\s/g, "");

//     const fullAddress = form.fullAddress.trim();

//     const phone = form.phone.trim();

//     if (!name || !pincode || !fullAddress) {
//       toast.error("Please fill name, pincode and address");

//       return;
//     }

//     if (!/^\d{6}$/.test(pincode)) {
//       toast.error("Pincode must contain 6 digits");

//       return;
//     }

//     try {
//       // =====================================================

//       // EDIT

//       // =====================================================

//       if (editingId) {
//         const oldAddress = addresses.find(
//           (item) => String(item.id) === String(editingId),
//         );

//         await API.patch(`/address/${editingId}`, {
//           name,

//           pincode,

//           fullAddress,

//           phone,

//           selected: oldAddress?.selected === true,
//         });

//         toast.success("Address updated successfully");
//       }

//       // =====================================================

//       // NEW

//       // =====================================================
//       else {
//         const hasSelected = addresses.some((item) => item.selected === true);

//         await API.post("/address", {
//           id: Date.now().toString(),

//           name,

//           pincode,

//           fullAddress,

//           phone,

//           selected: addresses.length === 0 || !hasSelected,
//         });

//         toast.success("Address added successfully");
//       }

//       await loadAddresses();

//       // IMPORTANT

//       window.dispatchEvent(new Event("addressUpdated"));

//       resetForm();
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to save address");
//     }
//   };

//   // =========================================================

//   // SELECT

//   // =========================================================

//   const handleSelectAddress = async (addressId) => {
//     try {
//       const response = await API.get("/address");

//       const allAddresses = Array.isArray(response.data) ? response.data : [];

//       for (const address of allAddresses) {
//         const shouldSelect = String(address.id) === String(addressId);

//         if (Boolean(address.selected) !== shouldSelect) {
//           await API.patch(`/address/${address.id}`, {
//             selected: shouldSelect,
//           });
//         }
//       }

//       await loadAddresses();

//       // IMPORTANT

//       // THIS UPDATES PRODUCT DETAILS

//       // AND CART

//       window.dispatchEvent(new Event("addressUpdated"));

//       toast.success("Delivery address changed");

//       // -----------------------------------------------------

//       // RETURN TO PRODUCT DETAILS

//       // -----------------------------------------------------

//       const returnTo = location.state?.returnTo;

//       if (returnTo) {
//         navigate(returnTo);
//       }
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to change address");
//     }
//   };

//   // =========================================================

//   // EDIT

//   // =========================================================

//   const handleEdit = (address) => {
//     setForm({
//       name: address.name || "",

//       pincode: address.pincode || "",

//       fullAddress: address.fullAddress || "",

//       phone: address.phone || "",
//     });

//     setEditingId(address.id);

//     setShowForm(true);

//     window.scrollTo({
//       top: 0,

//       behavior: "smooth",
//     });
//   };

//   // =========================================================

//   // DELETE

//   // =========================================================

//   const handleDelete = async (address) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this address?",
//     );

//     if (!confirmed) {
//       return;
//     }

//     try {
//       await API.delete(`/address/${address.id}`);

//       if (address.selected === true && addresses.length > 1) {
//         const next = addresses.find(
//           (item) => String(item.id) !== String(address.id),
//         );

//         if (next) {
//           await API.patch(`/address/${next.id}`, {
//             selected: true,
//           });
//         }
//       }

//       await loadAddresses();

//       window.dispatchEvent(new Event("addressUpdated"));

//       toast.success("Address deleted");
//     } catch (error) {
//       console.log(error);

//       toast.error("Unable to delete address");
//     }
//   };

//   // =========================================================

//   // PAGE

//   // =========================================================

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] px-3 sm:px-5 lg:px-8 py-5 sm:py-8 transition-colors duration-300">
//       <div className="max-w-6xl mx-auto">
//         {/* ===================================================

//               BACK

//           =================================================== */}

//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm mb-5 hover:text-blue-700 dark:hover:text-blue-300"
//         >
//           <FaArrowLeft />
//           Back
//         </button>

//         {/* ===================================================

//               HEADER

//           =================================================== */}

//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//           <div className="flex items-center gap-3">
//             <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//               <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-xl" />
//             </div>

//             <div>
//               <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
//                 Saved Address
//               </h1>

//               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                 Choose where you want your order delivered.
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => {
//               if (showForm) {
//                 resetForm();
//               } else {
//                 setShowForm(true);
//               }
//             }}
//             className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition"
//           >
//             {showForm ? (
//               <>
//                 <FaTimes />
//                 Cancel
//               </>
//             ) : (
//               <>
//                 <FaPlus />
//                 Add New
//               </>
//             )}
//           </button>
//         </div>

//         {/* ===================================================

//               ADD / EDIT FORM

//           =================================================== */}

//         {showForm && (
//           <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm p-5 sm:p-6 mb-6 transition-colors duration-300">
//             <div className="flex items-center justify-between mb-5">
//               <div>
//                 <h2 className="text-xl font-bold text-gray-900 dark:text-white">
//                   {editingId ? "Edit Address" : "Add New Address"}
//                 </h2>

//                 <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                   Your pincode is used to check delivery availability.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={resetForm}
//                 className="w-9 h-9 rounded-full bg-gray-100 dark:bg-[#263653] text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-[#34496d]"
//               >
//                 <FaTimes />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit}>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {/* NAME */}

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
//                     Name
//                   </label>

//                   <input
//                     type="text"
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     placeholder="Enter full name"
//                     className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
//                   />
//                 </div>

//                 {/* PINCODE */}

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
//                     Pincode
//                   </label>

//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     maxLength={6}
//                     name="pincode"
//                     value={form.pincode}
//                     onChange={handleChange}
//                     placeholder="Enter 6 digit pincode"
//                     className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
//                   />
//                 </div>

//                 {/* PHONE */}

//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
//                     Phone
//                   </label>

//                   <input
//                     type="text"
//                     inputMode="numeric"
//                     maxLength={10}
//                     name="phone"
//                     value={form.phone}
//                     onChange={handleChange}
//                     placeholder="Enter phone number"
//                     className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
//                   />
//                 </div>

//                 {/* ADDRESS */}

//                 <div className="md:col-span-2">
//                   <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
//                     Full Address
//                   </label>

//                   <textarea
//                     name="fullAddress"
//                     value={form.fullAddress}
//                     onChange={handleChange}
//                     rows={3}
//                     placeholder="House number, street, area, city, state"
//                     className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition resize-none"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end mt-5">
//                 <button
//                   type="submit"
//                   className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition"
//                 >
//                   <FaSave />

//                   {editingId ? "Update Address" : "Save Address"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}

//         {/* ===================================================

//               ADDRESS LIST

//           =================================================== */}

//         <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm overflow-hidden transition-colors duration-300">
//           <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex items-center justify-between">
//             <div>
//               <h2 className="font-bold text-lg text-gray-900 dark:text-white">
//                 Saved addresses
//               </h2>

//               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//                 {addresses.length}{" "}
//                 {addresses.length === 1 ? "address" : "addresses"} saved
//               </p>
//             </div>

//             <FaHome className="text-blue-600 dark:text-blue-400" />
//           </div>

//           {/* LOADING */}

//           {loading && (
//             <div className="p-10 text-center">
//               <div className="w-8 h-8 mx-auto rounded-full border-4 border-blue-100 dark:border-blue-900 border-t-blue-600 animate-spin" />

//               <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
//                 Loading addresses...
//               </p>
//             </div>
//           )}

//           {/* EMPTY */}

//           {!loading && addresses.length === 0 && (
//             <div className="p-10 text-center">
//               <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
//                 <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-2xl" />
//               </div>

//               <h3 className="font-bold text-lg text-gray-900 dark:text-white mt-4">
//                 No saved address
//               </h3>

//               <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//                 Add an address before placing your order.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => setShowForm(true)}
//                 className="mt-5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
//               >
//                 Add New Address
//               </button>
//             </div>
//           )}

//           {/* ADDRESS CARDS */}

//           {!loading && addresses.length > 0 && (
//             <div>
//               {addresses.map((address) => {
//                 const isSelected = address.selected === true;

//                 return (
//                   <div
//                     key={address.id}
//                     className={`p-4 sm:p-5 border-b last:border-b-0 border-gray-200 dark:border-[#33476b] transition ${
//                       isSelected
//                         ? "bg-blue-50/70 dark:bg-blue-500/10"
//                         : "bg-white dark:bg-[#172033] hover:bg-gray-50 dark:hover:bg-[#1d2a40]"
//                     }`}
//                   >
//                     <div className="flex items-start gap-3 sm:gap-4">
//                       {/* LOCATION ICON */}

//                       <div
//                         className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
//                           isSelected
//                             ? "bg-blue-100 dark:bg-blue-500/20"
//                             : "bg-gray-100 dark:bg-[#263653]"
//                         }`}
//                       >
//                         <FaMapMarkerAlt
//                           className={
//                             isSelected
//                               ? "text-blue-600 dark:text-blue-400"
//                               : "text-gray-500 dark:text-gray-300"
//                           }
//                         />
//                       </div>

//                       {/* INFORMATION */}

//                       <div className="flex-1 min-w-0">
//                         <div className="flex flex-wrap items-center gap-2">
//                           <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white">
//                             {address.name || "User"}
//                           </h3>

//                           <span className="text-gray-500 dark:text-gray-400 font-medium text-sm">
//                             {address.pincode}
//                           </span>

//                           {isSelected && (
//                             <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold">
//                               <FaCheckCircle />
//                               Selected
//                             </span>
//                           )}
//                         </div>

//                         <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 leading-6">
//                           {address.fullAddress}
//                         </p>

//                         {address.phone && (
//                           <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-2">
//                             <FaPhone />

//                             {address.phone}
//                           </div>
//                         )}

//                         {!isSelected && (
//                           <button
//                             type="button"
//                             onClick={() => handleSelectAddress(address.id)}
//                             className="mt-3 inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline"
//                           >
//                             <FaLocationArrow />
//                             Deliver to this address
//                           </button>
//                         )}
//                       </div>

//                       {/* ACTION BUTTONS */}

//                       <div className="flex items-center gap-2">
//                         <button
//                           type="button"
//                           onClick={() => handleEdit(address)}
//                           title="Edit address"
//                           className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-gray-200 dark:border-[#3B5B92] bg-white dark:bg-[#263653] text-blue-600 dark:text-blue-400 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-500/10 transition"
//                         >
//                           <FaEdit />
//                         </button>

//                         <button
//                           type="button"
//                           onClick={() => handleDelete(address)}
//                           title="Delete address"
//                           className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#263653] text-red-500 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-500/10 transition"
//                         >
//                           <FaTrash />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // =========================================================

// // CUSTOMER CARE

// // =========================================================

// export const CustomerCare = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] px-4 py-8 transition-colors duration-300">
//       <div className="max-w-5xl mx-auto">
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold mb-6"
//         >
//           <FaArrowLeft />
//           Back
//         </button>

//         <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm p-6">
//           <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//             Customer Care
//           </h1>

//           <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
//             We are here to help you.
//           </p>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
//             <div className="bg-blue-50 dark:bg-blue-500/10 rounded-xl p-5">
//               <h3 className="font-bold text-gray-900 dark:text-white">
//                 Order Support
//               </h3>

//               <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
//                 Get help with your orders and delivery.
//               </p>
//             </div>

//             <div className="bg-red-50 dark:bg-red-500/10 rounded-xl p-5">
//               <h3 className="font-bold text-gray-900 dark:text-white">
//                 Returns
//               </h3>

//               <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
//                 Get assistance with returns and refunds.
//               </p>
//             </div>

//             <div className="bg-green-50 dark:bg-green-500/10 rounded-xl p-5">
//               <h3 className="font-bold text-gray-900 dark:text-white">
//                 General Help
//               </h3>

//               <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
//                 Contact us for general shopping support.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import React, { useEffect, useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaPhone,
  FaTimes,
  FaSave,
  FaHome,
  FaLocationArrow,
  FaShoppingBag,
  FaUserCircle,
  FaHeart,
  FaHeadset,
  FaEnvelope,
  FaUndoAlt,
} from "react-icons/fa";

import toast from "react-hot-toast";

import { API } from "../api";

// =========================================================

// PROFILE

// =========================================================

// =========================================================

// SHARED ACCOUNT LAYOUT

// =========================================================

const AccountSidebar = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const itemClass = (path) =>
    `w-full flex items-center gap-3 px-4 py-3.5 text-left text-sm transition ${
      isActive(path)
        ? "bg-blue-50 dark:bg-[#1d2b43] text-blue-600 dark:text-blue-400 font-semibold border-l-4 border-blue-600 dark:border-blue-400"
        : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#1d2b43]"
    }`;

  return (
    <aside className="relative w-full">
      <div className="space-y-4">
        <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
              HC
            </div>

            <div className="min-w-0">
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Hello,
              </p>

              <p className="font-bold text-gray-900 dark:text-white truncate">
                Abhira & Aura Customer
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => navigate("/orders")}
            className={itemClass("/orders")}
          >
            <FaShoppingBag className="text-blue-600 dark:text-blue-400" />

            <span className="flex-1">My Orders</span>

            <span className="text-gray-400">›</span>
          </button>

          <div className="border-t border-gray-200 dark:border-[#33476b]" />

          <div className="px-4 pt-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Account Settings
          </div>

          <button
            type="button"
            onClick={() => navigate("/profile")}
            className={itemClass("/profile")}
          >
            <FaUserCircle />

            <span>Profile Information</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/saved-address")}
            className={itemClass("/saved-address")}
          >
            <FaMapMarkerAlt />

            <span>Manage Addresses</span>
          </button>

          <div className="border-t border-gray-200 dark:border-[#33476b] mt-1" />

          <div className="px-4 pt-4 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            My Stuff
          </div>

          <button
            type="button"
            onClick={() => navigate("/wishlist")}
            className={itemClass("/wishlist")}
          >
            <FaHeart className="text-red-500" />

            <span>My Wishlist</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/customer-care")}
            className={itemClass("/customer-care")}
          >
            <FaHeadset className="text-green-500" />

            <span>Help &amp; Support</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export const AccountLayout = ({ children }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f5f7fb] dark:bg-[#0f172a] px-3 sm:px-5 lg:px-8 py-5 sm:py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 mb-5 text-blue-600 dark:text-blue-400 font-semibold hover:underline"
        >
          <FaArrowLeft />
          Back
        </button>

        <div className="flex flex-col md:flex-row items-start gap-5 w-full">
          <div className="w-full md:w-[260px] lg:w-[285px] md:flex-shrink-0 relative z-10">
            <AccountSidebar />
          </div>
          <main className="relative z-0 w-full min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
};

export const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [addresses, setAddresses] = useState([]);

  const [loading, setLoading] = useState(true);

  const [editingAdditional, setEditingAdditional] = useState(false);

  const [savingAdditional, setSavingAdditional] = useState(false);

  const [additionalForm, setAdditionalForm] = useState({
    gender: "",

    alternatePhone: "",

    dateOfBirth: "",
  });

  const getUserId = (value) =>
    String(value?.id || value?.email || value?.username || "");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);

        const storedUser = localStorage.getItem("user");

        if (storedUser) {
          try {
            const parsedUser = JSON.parse(storedUser);

            setUser(parsedUser);

            setAdditionalForm({
              gender: parsedUser?.gender || "",

              alternatePhone:
                parsedUser?.alternatePhone || parsedUser?.alternateMobile || "",

              dateOfBirth: parsedUser?.dateOfBirth || parsedUser?.dob || "",
            });
          } catch (error) {
            console.log("User data error:", error);
          }
        }

        const addressResponse = await API.get("/address");

        const addressData = Array.isArray(addressResponse.data)
          ? addressResponse.data
          : [];

        setAddresses(addressData);
      } catch (error) {
        console.log("Profile loading error:", error);

        setAddresses([]);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const displayName =
    user?.name ||
    user?.username ||
    user?.fullName ||
    user?.displayName ||
    "Abhira & Aura Customer";

  const email = user?.email || "Email not added";

  const phone =
    user?.phone ||
    user?.mobile ||
    user?.mobileNumber ||
    user?.phoneNumber ||
    "Mobile number not added";

  const initials = displayName

    .split(" ")

    .filter(Boolean)

    .slice(0, 2)

    .map((part) => part.charAt(0).toUpperCase())

    .join("");

  const defaultAddress =
    addresses.find((address) => address.selected === true) ||
    addresses.find(
      (address) =>
        String(address.id) === localStorage.getItem("selectedAddressId"),
    ) ||
    addresses[0] ||
    null;

  const handleAdditionalChange = (event) => {
    const { name, value } = event.target;

    setAdditionalForm((previous) => ({
      ...previous,

      [name]: value,
    }));
  };

  const handleUpdateAdditionalInfo = async () => {
    try {
      setSavingAdditional(true);

      const updatedUser = {
        ...user,

        gender: additionalForm.gender.trim(),

        alternatePhone: additionalForm.alternatePhone.trim(),

        dateOfBirth: additionalForm.dateOfBirth,
      };

      // Only additional profile information is updated here.

      // Name, email and signup-time phone number are never changed.

      if (user?.id) {
        try {
          await API.patch(`/users/${user.id}`, {
            gender: updatedUser.gender,

            alternatePhone: updatedUser.alternatePhone,

            dateOfBirth: updatedUser.dateOfBirth,
          });
        } catch (apiError) {
          console.log("Additional profile API update skipped:", apiError);
        }
      }

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setUser(updatedUser);

      setEditingAdditional(false);

      window.dispatchEvent(new Event("userUpdated"));

      toast.success("Additional information updated");
    } catch (error) {
      console.log("Additional profile update error:", error);

      toast.error("Unable to update information");
    } finally {
      setSavingAdditional(false);
    }
  };

  const goToAddresses = () => {
    navigate("/saved-address", {
      state: {
        returnTo: "/profile",
      },
    });
  };

  const goToWishlist = () => {
    navigate("/wishlist");
  };

  const goToOrders = () => {
    navigate("/orders");
  };

  return (
    <main className="space-y-5 min-w-0">
      {/* Header */}

      <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              My Profile
            </h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Manage your account information, addresses and wishlist.
            </p>
          </div>

          <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
            {initials || "H"}
          </div>
        </div>
      </section>

      {/* Personal Information */}

      <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">
              Personal Information
            </h2>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Your name, email and primary phone number come from your signup
              account.
            </p>
          </div>

          {!editingAdditional ? (
            <button
              type="button"
              onClick={() => {
                setAdditionalForm({
                  gender: user?.gender || "",

                  alternatePhone:
                    user?.alternatePhone || user?.alternateMobile || "",

                  dateOfBirth: user?.dateOfBirth || user?.dob || "",
                });

                setEditingAdditional(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#1d2b43] text-sm font-semibold transition"
            >
              <FaEdit />
              Update More Information
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setEditingAdditional(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-[#4d6288] text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1d2b43] text-sm font-semibold transition"
            >
              <FaTimes />
              Cancel
            </button>
          )}
        </div>

        {/* Signup information - read only */}

        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="px-5 sm:px-6 py-5 border-b sm:border-r border-gray-100 dark:border-[#33476b]">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              Full Name
            </p>

            <p className="font-semibold text-gray-900 dark:text-white">
              {displayName}
            </p>

            <p className="text-[11px] text-gray-400 mt-1">From signup</p>
          </div>

          <div className="px-5 sm:px-6 py-5 border-b border-gray-100 dark:border-[#33476b]">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              Email Address
            </p>

            <p className="font-semibold text-gray-900 dark:text-white break-all">
              {email}
            </p>

            <p className="text-[11px] text-gray-400 mt-1">From signup</p>
          </div>

          <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              Primary Mobile Number
            </p>

            <p className="font-semibold text-gray-900 dark:text-white">
              {phone}
            </p>

            <p className="text-[11px] text-gray-400 mt-1">From signup</p>
          </div>

          <div className="px-5 sm:px-6 py-5">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              Account ID
            </p>

            <p className="font-semibold text-gray-900 dark:text-white">
              {getUserId(user) || "Not available"}
            </p>
          </div>
        </div>

        {/* Additional information */}

        {!editingAdditional ? (
          <div className="border-t border-gray-200 dark:border-[#33476b]">
            <div className="px-5 sm:px-6 py-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Additional Information
              </h3>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Optional details you can add or update anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-gray-100 dark:border-[#33476b]">
              <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Gender
                </p>

                <p className="font-semibold text-gray-900 dark:text-white">
                  {user?.gender || "Not added"}
                </p>
              </div>

              <div className="px-5 sm:px-6 py-5 sm:border-r border-gray-100 dark:border-[#33476b]">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Alternate Phone
                </p>

                <p className="font-semibold text-gray-900 dark:text-white">
                  {user?.alternatePhone || user?.alternateMobile || "Not added"}
                </p>
              </div>

              <div className="px-5 sm:px-6 py-5">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  Date of Birth
                </p>

                <p className="font-semibold text-gray-900 dark:text-white">
                  {user?.dateOfBirth || user?.dob || "Not added"}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="border-t border-gray-200 dark:border-[#33476b] p-5 sm:p-6">
            <div className="mb-5">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Update More Information
              </h3>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Your signup name, email and primary phone number will not be
                changed here.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Gender
                </label>

                <select
                  name="gender"
                  value={additionalForm.gender}
                  onChange={handleAdditionalChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select gender</option>

                  <option value="Male">Male</option>

                  <option value="Female">Female</option>

                  <option value="Other">Other</option>

                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Alternate Phone Number
                </label>

                <input
                  type="tel"
                  name="alternatePhone"
                  value={additionalForm.alternatePhone}
                  onChange={handleAdditionalChange}
                  placeholder="Optional alternate number"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Date of Birth
                </label>

                <input
                  type="date"
                  name="dateOfBirth"
                  value={additionalForm.dateOfBirth}
                  onChange={handleAdditionalChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#40577f] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleUpdateAdditionalInfo}
                disabled={savingAdditional}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold transition"
              >
                <FaSave />

                {savingAdditional ? "Saving..." : "Save Information"}
              </button>

              <button
                type="button"
                onClick={() => setEditingAdditional(false)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-gray-300 dark:border-[#4d6288] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1d2b43] font-semibold transition"
              >
                <FaTimes />
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Address */}

      <section className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-xl shadow-sm overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">
              Manage Addresses
            </h2>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Your saved delivery addresses
            </p>
          </div>

          <button
            type="button"
            onClick={goToAddresses}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
          >
            <FaMapMarkerAlt />
            View Addresses
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {loading ? (
            <div className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
              Loading address...
            </div>
          ) : defaultAddress ? (
            <div className="rounded-xl border border-blue-200 dark:border-[#3b5b92] bg-blue-50/60 dark:bg-[#111827] p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#263653] text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 shadow-sm">
                    <FaHome />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {defaultAddress.name || "Delivery Address"}
                      </h3>

                      <span className="px-2 py-1 rounded-md bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase">
                        Default
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {defaultAddress.fullAddress ||
                        defaultAddress.address ||
                        "Address details not available"}
                    </p>

                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      <span className="font-semibold">Pincode:</span>{" "}
                      {defaultAddress.pincode || "—"}
                    </p>

                    {defaultAddress.phone && (
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                        <span className="font-semibold">Phone:</span>{" "}
                        {defaultAddress.phone}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 dark:border-[#4d6fa8] p-8 text-center">
              <FaMapMarkerAlt className="mx-auto text-3xl text-blue-500" />

              <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                No address saved
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Add a delivery address to make checkout faster.
              </p>

              <button
                type="button"
                onClick={goToAddresses}
                className="mt-4 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
              >
                Add Address
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    let active = true;

    const loadOrders = async () => {
      try {
        setLoading(true);
        setLoadError(false);
        const response = await API.get("/orders");
        const allOrders = Array.isArray(response.data) ? response.data : [];

        let currentUser = null;
        try {
          currentUser = JSON.parse(localStorage.getItem("user") || "null");
        } catch {
          currentUser = null;
        }

        // Show only this customer's orders when the order has customer details.
        // If older order records have no customer identifier, keep them visible
        // so legacy orders are not silently lost.
        const userKeys = [
          currentUser?.id,
          currentUser?.email,
          currentUser?.username,
        ]
          .filter(
            (value) =>
              value !== undefined && value !== null && String(value).trim(),
          )
          .map((value) => String(value).trim().toLowerCase());

        const filteredOrders = allOrders.filter((order) => {
          const orderKeys = [
            order?.userId,
            order?.customerId,
            order?.userEmail,
            order?.customerEmail,
            order?.email,
            order?.username,
          ]
            .filter(
              (value) =>
                value !== undefined && value !== null && String(value).trim(),
            )
            .map((value) => String(value).trim().toLowerCase());

          if (orderKeys.length === 0 || userKeys.length === 0) return true;
          return orderKeys.some((key) => userKeys.includes(key));
        });

        filteredOrders.sort((a, b) => {
          const dateA = new Date(
            a?.createdAt || a?.orderDate || a?.date || 0,
          ).getTime();
          const dateB = new Date(
            b?.createdAt || b?.orderDate || b?.date || 0,
          ).getTime();
          return dateB - dateA;
        });

        if (active) setOrders(filteredOrders);
      } catch (error) {
        console.error("Unable to load orders:", error);
        if (active) {
          setOrders([]);
          setLoadError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadOrders();
    return () => {
      active = false;
    };
  }, []);

  const handleDeleteOrder = async (order) => {
    const orderId = order?.id;

    if (
      orderId === undefined ||
      orderId === null ||
      String(orderId).trim() === ""
    ) {
      toast.error(
        "This order cannot be deleted because it has no database ID.",
      );
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete order #${order?.orderNumber || order?.orderId || orderId}? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await API.delete(`/orders/${encodeURIComponent(String(orderId))}`);
      setOrders((previousOrders) =>
        previousOrders.filter((item) => String(item?.id) !== String(orderId)),
      );
      if (String(selectedOrder) === String(orderId)) setSelectedOrder(null);
      toast.success("Order deleted successfully");
    } catch (error) {
      console.error("Unable to delete order:", error);
      toast.error(
        "Unable to delete this order. Please check JSON Server and try again.",
      );
    }
  };

  const formatMoney = (value) => {
    const amount = Number(value);
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number.isFinite(amount) ? amount : 0);
  };

  const getOrderItems = (order) => {
    if (Array.isArray(order?.items)) return order.items;
    if (Array.isArray(order?.products)) return order.products;
    if (Array.isArray(order?.cartItems)) return order.cartItems;
    return [];
  };

  const getItemName = (item) =>
    item?.name || item?.title || item?.productName || item?.c_name || "Product";

  const getItemPrice = (item) =>
    Number(
      item?.price ?? item?.unitPrice ?? item?.c_price ?? item?.salePrice ?? 0,
    ) || 0;

  const getItemQuantity = (item) =>
    Math.max(1, Number(item?.quantity ?? item?.qty ?? item?.count ?? 1) || 1);

  const getOrderTotal = (order) => {
    const explicitTotal =
      order?.totalAmount ??
      order?.totalPrice ??
      order?.grandTotal ??
      order?.total;
    if (
      explicitTotal !== undefined &&
      explicitTotal !== null &&
      explicitTotal !== ""
    ) {
      return Number(explicitTotal) || 0;
    }
    return getOrderItems(order).reduce(
      (sum, item) => sum + getItemPrice(item) * getItemQuantity(item),
      0,
    );
  };

  const getOrderDate = (order) => {
    const rawDate =
      order?.createdAt || order?.orderDate || order?.date || order?.created_at;
    if (!rawDate) return "Date not available";
    const parsed = new Date(rawDate);
    return Number.isNaN(parsed.getTime())
      ? String(rawDate)
      : parsed.toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
  };

  const escapeHtml = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[character],
    );

  const downloadInvoice = (order) => {
    const items = getOrderItems(order);
    const invoiceRows = items.length
      ? items
          .map(
            (item) => `
          <tr>
            <td>${escapeHtml(getItemName(item))}</td>
            <td class="number">${getItemQuantity(item)}</td>
            <td class="number">${formatMoney(getItemPrice(item))}</td>
            <td class="number">${formatMoney(getItemPrice(item) * getItemQuantity(item))}</td>
          </tr>`,
          )
          .join("")
      : `<tr><td colspan="4">Order item details are not available.</td></tr>`;

    const orderNumber =
      order?.orderNumber || order?.orderId || order?.id || "—";
    const customer =
      order?.customerName || order?.name || order?.userName || "Customer";
    const address =
      order?.shippingAddress?.fullAddress ||
      order?.shippingAddress?.address ||
      order?.address?.fullAddress ||
      order?.address?.address ||
      (typeof order?.shippingAddress === "string"
        ? order.shippingAddress
        : "") ||
      (typeof order?.address === "string" ? order.address : "") ||
      "Not provided";
    const payment =
      order?.paymentMethod ||
      order?.paymentType ||
      order?.payment?.method ||
      "Not specified";
    const status = order?.status || order?.orderStatus || "Order placed";
    const couponCode = String(order?.couponCode || "");
    const couponDiscount = Number(order?.couponDiscount || 0);
    const couponInfo = couponCode
      ? `<div class="detail"><strong>Coupon applied</strong><br/>${escapeHtml(couponCode)}<br/><span class="muted">Savings: −${formatMoney(couponDiscount)}</span></div>`
      : "";

    const invoiceWindow = window.open("", "_blank", "width=900,height=700");
    if (!invoiceWindow) {
      toast.error("Please allow pop-ups to print or save your invoice.");
      return;
    }

    invoiceWindow.document
      .write(`<!doctype html><html><head><meta charset="utf-8" />
      <title>Invoice ${escapeHtml(orderNumber)}</title>
      <style>
        @page{size:A4;margin:14mm}
        *{box-sizing:border-box}
        html,body{width:100%;min-width:0;margin:0;padding:0}
        body{font-family:Arial,sans-serif;color:#1f2937;max-width:900px;margin:0 auto;padding:24px;line-height:1.5;background:#fff}
        .top{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;flex-wrap:wrap;border-bottom:2px solid #2563eb;padding-bottom:18px}
        h1{margin:0;color:#1d4ed8;font-size:28px}h2{font-size:18px;margin-top:28px}
        .muted{color:#6b7280;font-size:13px}.details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}
        .detail{min-width:0;background:#f8fafc;padding:12px;border-radius:8px;overflow-wrap:anywhere}
        table{width:100%;border-collapse:collapse;margin-top:12px;table-layout:auto}
        th,td{border-bottom:1px solid #e5e7eb;padding:12px 8px;text-align:left;overflow-wrap:anywhere}th{background:#f3f4f6}
        .number{text-align:right;white-space:nowrap}.total{text-align:right;font-size:20px;font-weight:bold;margin-top:20px;overflow-wrap:anywhere}
        .footer{margin-top:28px;border-top:1px solid #e5e7eb;padding-top:14px;font-size:12px;color:#6b7280}
        .no-print{margin-top:20px;padding:11px 18px;background:#2563eb;color:#fff;border:0;border-radius:8px;font-weight:700;cursor:pointer}
        @media screen and (max-width:600px){
          body{padding:16px;font-size:14px}
          .top{display:block}
          .top>div:last-child{text-align:left!important;margin-top:12px}
          h1{font-size:23px}
          .details{grid-template-columns:minmax(0,1fr);gap:8px;margin-top:14px}
          .detail{padding:10px}
          h2{margin-top:20px}
          th,td{padding:9px 5px;font-size:12px}
          .number{white-space:nowrap}
          .total{font-size:18px}
        }
        @media print{
          body{max-width:none;margin:0;padding:0;font-size:11px}
          .no-print{display:none!important}
          .detail,table,tr{break-inside:avoid}
          h2{break-after:avoid}
        }
      </style></head><body>
      <div class="top"><div><h1>Abhira &amp; Aura</h1><div class="muted">Order Invoice</div></div>
      <div style="text-align:right"><strong>Invoice / Order #${escapeHtml(orderNumber)}</strong><br/><span class="muted">${escapeHtml(getOrderDate(order))}</span></div></div>
      <div class="details">
        <div class="detail"><strong>Bill to</strong><br/>${escapeHtml(customer)}<br/>${escapeHtml(order?.email || order?.customerEmail || "")}</div>
        <div class="detail"><strong>Delivery address</strong><br/>${escapeHtml(address)}</div>
        <div class="detail"><strong>Payment method</strong><br/>${escapeHtml(payment)}</div>
        <div class="detail"><strong>Order status</strong><br/>${escapeHtml(status)}</div>
        ${couponInfo}
      </div>
      <h2>Order items</h2><table><thead><tr><th>Item</th><th class="number">Qty</th><th class="number">Price</th><th class="number">Amount</th></tr></thead>
      <tbody>${invoiceRows}</tbody></table>
      <div class="total">Total: ${formatMoney(getOrderTotal(order))}</div>
      <div class="footer">Thank you for shopping with Abhira &amp; Aura.</div>
      <button class="no-print" onclick="window.print()" style="margin-top:20px;padding:10px 18px;background:#2563eb;color:white;border:0;border-radius:6px;cursor:pointer">Print / Save as PDF</button>
      </body></html>`);
    invoiceWindow.document.close();
  };

  const statusClass = (status) => {
    const normalized = String(status || "Order placed").toLowerCase();
    if (normalized.includes("deliver"))
      return "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
    if (normalized.includes("cancel") || normalized.includes("fail"))
      return "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";
    if (normalized.includes("ship") || normalized.includes("dispatch"))
      return "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
    return "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400";
  };

  return (
    <div className="min-w-0 space-y-5">
      <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              My Orders
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              View your purchases and print invoices.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            <FaShoppingBag /> Continue Shopping
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-white dark:bg-[#172033] rounded-2xl p-12 text-center border border-gray-200 dark:border-[#33476b]">
          <div className="w-9 h-9 mx-auto rounded-full border-4 border-blue-100 dark:border-blue-900 border-t-blue-600 animate-spin" />
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            Loading your orders...
          </p>
        </div>
      ) : loadError ? (
        <div className="bg-white dark:bg-[#172033] rounded-2xl p-8 text-center border border-gray-200 dark:border-[#33476b]">
          <p className="font-semibold text-gray-900 dark:text-white">
            Could not load orders
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Check that JSON Server is running and your database has an{" "}
            <code>orders</code> array.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold"
          >
            Try Again
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white dark:bg-[#172033] rounded-2xl p-10 sm:p-14 text-center border border-gray-200 dark:border-[#33476b]">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <FaShoppingBag className="text-2xl" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-4">
            No orders yet
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Your orders will appear here after checkout saves them to the
            database.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-5 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order, index) => {
            const items = getOrderItems(order);
            const orderId =
              order?.orderNumber ||
              order?.orderId ||
              order?.id ||
              `ORDER-${index + 1}`;
            const status =
              order?.status || order?.orderStatus || "Order placed";
            const isExpanded =
              String(selectedOrder) === String(order?.id ?? orderId);
            return (
              <section
                key={order?.id ?? orderId}
                className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#33476b] rounded-2xl shadow-sm overflow-hidden"
              >
                <div className="p-4 sm:p-6 bg-gray-50/80 dark:bg-[#111827] border-b border-gray-200 dark:border-[#33476b]">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          ORDER ID
                        </p>
                        <p className="font-bold text-sm text-gray-900 dark:text-white mt-1 break-all">
                          #{orderId}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          ORDER DATE
                        </p>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white mt-1">
                          {getOrderDate(order)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          TOTAL AMOUNT
                        </p>
                        <p className="font-bold text-sm text-gray-900 dark:text-white mt-1">
                          {formatMoney(getOrderTotal(order))}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`self-start inline-flex px-3 py-1.5 rounded-full text-xs font-bold ${statusClass(status)}`}
                    >
                      {status}
                    </span>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {items.length} {items.length === 1 ? "item" : "items"}{" "}
                        in this order
                      </p>
                      {items.length > 0 ? (
                        <div className="mt-3 space-y-3">
                          {items
                            .slice(0, isExpanded ? items.length : 2)
                            .map((item, itemIndex) => {
                              const image =
                                item?.image ||
                                item?.img ||
                                item?.c_img ||
                                item?.thumbnail ||
                                item?.imageUrl;
                              return (
                                <div
                                  key={item?.id ?? `${orderId}-${itemIndex}`}
                                  className="flex items-center gap-3"
                                >
                                  {image ? (
                                    <img
                                      src={image}
                                      alt={getItemName(item)}
                                      className="w-14 h-14 rounded-lg object-cover border border-gray-200 dark:border-[#33476b]"
                                    />
                                  ) : (
                                    <div className="w-14 h-14 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-blue-500">
                                      <FaShoppingBag />
                                    </div>
                                  )}
                                  <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                                      {getItemName(item)}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                      Qty: {getItemQuantity(item)} ·{" "}
                                      {formatMoney(getItemPrice(item))} each
                                    </p>
                                  </div>
                                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {formatMoney(
                                      getItemPrice(item) *
                                        getItemQuantity(item),
                                    )}
                                  </p>
                                </div>
                              );
                            })}
                          {items.length > 2 && (
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedOrder(
                                  isExpanded ? null : (order?.id ?? orderId),
                                )
                              }
                              className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              {isExpanded
                                ? "Show fewer items"
                                : `View all ${items.length} items`}
                            </button>
                          )}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                          Item details are not available for this order.
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col sm:items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => downloadInvoice(order)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 text-sm font-semibold"
                      >
                        <span>↓</span> Invoice / Save PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteOrder(order)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-red-300 text-red-600 dark:text-red-400 dark:border-red-500/50 hover:bg-red-50 dark:hover:bg-red-500/10 text-sm font-semibold"
                      >
                        <FaTrash /> Delete Order
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedOrder(
                            isExpanded ? null : (order?.id ?? orderId),
                          )
                        }
                        className="px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        {isExpanded ? "Hide details" : "View details"}
                      </button>
                    </div>
                  </div>
                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-gray-200 dark:border-[#33476b] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                          Payment method
                        </p>
                        <p className="mt-1 text-gray-900 dark:text-white">
                          {order?.paymentMethod ||
                            order?.paymentType ||
                            order?.payment?.method ||
                            "Not specified"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                          Delivery address
                        </p>
                        <p className="mt-1 text-gray-900 dark:text-white">
                          {order?.shippingAddress?.fullAddress ||
                            order?.shippingAddress?.address ||
                            order?.address?.fullAddress ||
                            order?.address?.address ||
                            (typeof order?.shippingAddress === "string"
                              ? order.shippingAddress
                              : "") ||
                            (typeof order?.address === "string"
                              ? order.address
                              : "") ||
                            "Not provided"}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

// =========================================================

// SAVED ADDRESSES

// =========================================================

export const SavedAddresses = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const [addresses, setAddresses] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",

    pincode: "",

    fullAddress: "",

    phone: "",
  });

  // =========================================================

  // LOAD

  // =========================================================

  const loadAddresses = async () => {
    try {
      setLoading(true);

      const response = await API.get("/address");

      const data = Array.isArray(response.data) ? response.data : [];

      setAddresses(data);
    } catch (error) {
      console.log(error);

      toast.error("Unable to load addresses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  // =========================================================

  // CHANGE FORM

  // =========================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm({
      ...form,

      [name]: value,
    });
  };

  // =========================================================

  // RESET

  // =========================================================

  const resetForm = () => {
    setForm({
      name: "",

      pincode: "",

      fullAddress: "",

      phone: "",
    });

    setEditingId(null);

    setShowForm(false);
  };

  // =========================================================

  // SUBMIT

  // =========================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    const name = form.name.trim();

    const pincode = form.pincode.trim().replace(/\s/g, "");

    const fullAddress = form.fullAddress.trim();

    const phone = form.phone.trim();

    if (!name || !pincode || !fullAddress) {
      toast.error("Please fill name, pincode and address");

      return;
    }

    if (!/^\d{6}$/.test(pincode)) {
      toast.error("Pincode must contain 6 digits");

      return;
    }

    try {
      // =====================================================

      // EDIT

      // =====================================================

      if (editingId) {
        const oldAddress = addresses.find(
          (item) => String(item.id) === String(editingId),
        );

        await API.patch(`/address/${editingId}`, {
          name,

          pincode,

          fullAddress,

          phone,

          selected: oldAddress?.selected === true,
        });

        toast.success("Address updated successfully");
      }

      // =====================================================

      // NEW

      // =====================================================
      else {
        const hasSelected = addresses.some((item) => item.selected === true);

        await API.post("/address", {
          id: Date.now().toString(),

          name,

          pincode,

          fullAddress,

          phone,

          selected: addresses.length === 0 || !hasSelected,
        });

        toast.success("Address added successfully");
      }

      await loadAddresses();

      // IMPORTANT

      window.dispatchEvent(new Event("addressUpdated"));

      resetForm();
    } catch (error) {
      console.log(error);

      toast.error("Unable to save address");
    }
  };

  // =========================================================

  // SELECT

  // =========================================================

  const handleSelectAddress = async (addressId) => {
    try {
      const response = await API.get("/address");

      const allAddresses = Array.isArray(response.data) ? response.data : [];

      for (const address of allAddresses) {
        const shouldSelect = String(address.id) === String(addressId);

        if (Boolean(address.selected) !== shouldSelect) {
          await API.patch(`/address/${address.id}`, {
            selected: shouldSelect,
          });
        }
      }

      await loadAddresses();

      // IMPORTANT

      // THIS UPDATES PRODUCT DETAILS

      // AND CART

      window.dispatchEvent(new Event("addressUpdated"));

      toast.success("Delivery address changed");

      // -----------------------------------------------------

      // RETURN TO PRODUCT DETAILS

      // -----------------------------------------------------

      const returnTo = location.state?.returnTo;

      if (returnTo) {
        navigate(returnTo);
      }
    } catch (error) {
      console.log(error);

      toast.error("Unable to change address");
    }
  };

  // =========================================================

  // EDIT

  // =========================================================

  const handleEdit = (address) => {
    setForm({
      name: address.name || "",

      pincode: address.pincode || "",

      fullAddress: address.fullAddress || "",

      phone: address.phone || "",
    });

    setEditingId(address.id);

    setShowForm(true);

    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  };

  // =========================================================

  // DELETE

  // =========================================================

  const handleDelete = async (address) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await API.delete(`/address/${address.id}`);

      if (address.selected === true && addresses.length > 1) {
        const next = addresses.find(
          (item) => String(item.id) !== String(address.id),
        );

        if (next) {
          await API.patch(`/address/${next.id}`, {
            selected: true,
          });
        }
      }

      await loadAddresses();

      window.dispatchEvent(new Event("addressUpdated"));

      toast.success("Address deleted");
    } catch (error) {
      console.log(error);

      toast.error("Unable to delete address");
    }
  };

  // =========================================================

  // PAGE

  // =========================================================

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] px-3 sm:px-5 lg:px-8 py-5 sm:py-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* ===================================================



              BACK



          =================================================== */}

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm mb-5 hover:text-blue-700 dark:hover:text-blue-300"
        >
          <FaArrowLeft />
          Back
        </button>

        {/* ===================================================



              HEADER



          =================================================== */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
              <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-xl" />
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Saved Address
              </h1>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Choose where you want your order delivered.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setShowForm(true);
              }
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition"
          >
            {showForm ? (
              <>
                <FaTimes />
                Cancel
              </>
            ) : (
              <>
                <FaPlus />
                Add New
              </>
            )}
          </button>
        </div>

        {/* ===================================================



              ADD / EDIT FORM



          =================================================== */}

        {showForm && (
          <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm p-5 sm:p-6 mb-6 transition-colors duration-300">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {editingId ? "Edit Address" : "Add New Address"}
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Your pincode is used to check delivery availability.
                </p>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="w-9 h-9 rounded-full bg-gray-100 dark:bg-[#263653] text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-[#34496d]"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* NAME */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
                  />
                </div>

                {/* PINCODE */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Pincode
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="Enter 6 digit pincode"
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
                  />
                </div>

                {/* PHONE */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Phone
                  </label>

                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition"
                  />
                </div>

                {/* ADDRESS */}

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Full Address
                  </label>

                  <textarea
                    name="fullAddress"
                    value={form.fullAddress}
                    onChange={handleChange}
                    rows={3}
                    placeholder="House number, street, area, city, state"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition resize-none"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-5">
                <button
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition"
                >
                  <FaSave />

                  {editingId ? "Update Address" : "Save Address"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ===================================================



              ADDRESS LIST



          =================================================== */}

        <div className="bg-white dark:bg-[#172033] rounded-2xl shadow-sm overflow-hidden transition-colors duration-300">
          <div className="px-5 sm:px-6 py-4 border-b border-gray-200 dark:border-[#33476b] flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg text-gray-900 dark:text-white">
                Saved addresses
              </h2>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {addresses.length}{" "}
                {addresses.length === 1 ? "address" : "addresses"} saved
              </p>
            </div>

            <FaHome className="text-blue-600 dark:text-blue-400" />
          </div>

          {/* LOADING */}

          {loading && (
            <div className="p-10 text-center">
              <div className="w-8 h-8 mx-auto rounded-full border-4 border-blue-100 dark:border-blue-900 border-t-blue-600 animate-spin" />

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                Loading addresses...
              </p>
            </div>
          )}

          {/* EMPTY */}

          {!loading && addresses.length === 0 && (
            <div className="p-10 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-2xl" />
              </div>

              <h3 className="font-bold text-lg text-gray-900 dark:text-white mt-4">
                No saved address
              </h3>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Add an address before placing your order.
              </p>

              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="mt-5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
              >
                Add New Address
              </button>
            </div>
          )}

          {/* ADDRESS CARDS */}

          {!loading && addresses.length > 0 && (
            <div>
              {addresses.map((address) => {
                const isSelected = address.selected === true;

                return (
                  <div
                    key={address.id}
                    className={`p-4 sm:p-5 border-b last:border-b-0 border-gray-200 dark:border-[#33476b] transition ${
                      isSelected
                        ? "bg-blue-50/70 dark:bg-blue-500/10"
                        : "bg-white dark:bg-[#172033] hover:bg-gray-50 dark:hover:bg-[#1d2a40]"
                    }`}
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      {/* LOCATION ICON */}

                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isSelected
                            ? "bg-blue-100 dark:bg-blue-500/20"
                            : "bg-gray-100 dark:bg-[#263653]"
                        }`}
                      >
                        <FaMapMarkerAlt
                          className={
                            isSelected
                              ? "text-blue-600 dark:text-blue-400"
                              : "text-gray-500 dark:text-gray-300"
                          }
                        />
                      </div>

                      {/* INFORMATION */}

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-base sm:text-lg text-gray-900 dark:text-white">
                            {address.name || "User"}
                          </h3>

                          <span className="text-gray-500 dark:text-gray-400 font-medium text-sm">
                            {address.pincode}
                          </span>

                          {isSelected && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold">
                              <FaCheckCircle />
                              Selected
                            </span>
                          )}
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 leading-6">
                          {address.fullAddress}
                        </p>

                        {address.phone && (
                          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-2">
                            <FaPhone />

                            {address.phone}
                          </div>
                        )}

                        {!isSelected && (
                          <button
                            type="button"
                            onClick={() => handleSelectAddress(address.id)}
                            className="mt-3 inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline"
                          >
                            <FaLocationArrow />
                            Deliver to this address
                          </button>
                        )}
                      </div>

                      {/* ACTION BUTTONS */}

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(address)}
                          title="Edit address"
                          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-gray-200 dark:border-[#3B5B92] bg-white dark:bg-[#263653] text-blue-600 dark:text-blue-400 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-500/10 transition"
                        >
                          <FaEdit />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(address)}
                          title="Delete address"
                          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-red-200 dark:border-red-900/60 bg-white dark:bg-[#263653] text-red-500 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-500/10 transition"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// =========================================================

// CUSTOMER CARE

// =========================================================

export const CustomerCare = () => {
  const navigate = useNavigate();
  const supportEmail = "r.abhisek2002@gmail.com";
  const returnEmail = "mailto:" + supportEmail + "?subject=" + encodeURIComponent("Abhira & Aura - Return or Refund Request");
  const generalEmail = "mailto:" + supportEmail + "?subject=" + encodeURIComponent("Abhira & Aura - General Support");

  return (
    <div className="w-full bg-transparent py-1 transition-colors duration-300">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <section className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-gradient-to-br from-[#17263d] via-[#172033] to-[#111827] p-5 shadow-xl shadow-black/10 sm:p-7 lg:p-8">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl"></div>
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-[11px] font-bold tracking-[0.16em] text-blue-300">
                <FaHeadset /> CUSTOMER SUPPORT
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">How can we help?</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Find quick answers about your orders, delivery, returns and payments — or contact our support team directly.
              </p>
            </div>
            <a
              href={generalEmail}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-500"
            >
              <FaEnvelope /> Email support
            </a>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <button
            type="button"
            onClick={() => navigate("/orders")}
            className="group flex min-h-[176px] flex-col items-start rounded-2xl border border-blue-400/20 bg-[#14243b] p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-[#182c48] hover:shadow-lg hover:shadow-blue-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-xl text-blue-300"><FaShoppingBag /></span>
            <span className="mt-4 text-lg font-bold text-white">Order support</span>
            <span className="mt-1 text-sm leading-6 text-slate-400">View your purchases, order status and invoice details.</span>
            <span className="mt-auto pt-4 text-sm font-bold text-blue-300">View my orders <span aria-hidden="true">→</span></span>
          </button>

          <a
            href={returnEmail}
            className="group flex min-h-[176px] flex-col items-start rounded-2xl border border-rose-400/20 bg-[#2b2030] p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-rose-400/50 hover:bg-[#352438] hover:shadow-lg hover:shadow-rose-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-xl text-rose-300"><FaUndoAlt /></span>
            <span className="mt-4 text-lg font-bold text-white">Returns & refunds</span>
            <span className="mt-1 text-sm leading-6 text-slate-300">Send a request about a return, refund, exchange or item issue.</span>
            <span className="mt-auto pt-4 text-sm font-bold text-rose-300">Contact returns team <span aria-hidden="true">→</span></span>
          </a>

          <a
            href={generalEmail}
            className="group flex min-h-[176px] flex-col items-start rounded-2xl border border-emerald-400/20 bg-[#14312f] p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-[#183b37] hover:shadow-lg hover:shadow-emerald-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-xl text-emerald-300"><FaEnvelope /></span>
            <span className="mt-4 text-lg font-bold text-white">General help</span>
            <span className="mt-1 text-sm leading-6 text-slate-300">Ask us about products, your account or anything else.</span>
            <span className="mt-auto pt-4 text-sm font-bold text-emerald-300">Send an email <span aria-hidden="true">→</span></span>
          </a>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-slate-700/80 bg-[#172033] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300"><FaEnvelope /></span>
            <div className="min-w-0">
              <h2 className="font-bold text-white">Prefer email support?</h2>
              <p className="mt-1 text-sm text-slate-400">Send your question and include your order ID when applicable.</p>
              <a href={generalEmail} className="mt-2 inline-block break-all text-sm font-bold text-blue-300 hover:text-blue-200">{supportEmail}</a>
            </div>
          </div>
          <a href={generalEmail} className="inline-flex shrink-0 items-center justify-center rounded-xl border border-blue-400/30 px-4 py-2.5 text-sm font-bold text-blue-300 transition hover:bg-blue-500/10">Write to us</a>
        </section>

        <div className="space-y-3">
          <div>
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">Chat with our assistant</h2>
            <p className="mt-1 text-sm text-slate-400">Get instant guidance, or email our team for help with a specific order.</p>
          </div>
          <HelpSupportChatbot />
        </div>
      </div>
    </div>
  );
};
