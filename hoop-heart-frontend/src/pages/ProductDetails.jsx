// // import React, {
// //   useContext,
// //   useEffect,
// //   useLayoutEffect,
// //   useMemo,
// //   useState,
// // } from "react";

// // import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

// // import toast from "react-hot-toast";

// // import {
// //   FaHeart,
// //   FaShareAlt,
// //   FaMapMarkerAlt,
// //   FaTruck,
// //   FaStore,
// //   FaShoppingCart,
// //   FaShieldAlt,
// //   FaUndo,
// //   FaStar,
// //   FaChevronDown,
// //   FaChevronUp,
// //   FaBolt,
// //   FaCheckCircle,
// //   FaClock,
// //   FaTag,
// //   FaGift,
// // } from "react-icons/fa";

// // import { API } from "../api";
// // import { Auth } from "../context/AuthContext";
// // import { CartContext } from "../context/CartContext";

// // const ProductDetails = () => {
// //   const { user } = useContext(Auth);
// //   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

// //   const { addToCart } = useContext(CartContext);
// //   const { id } = useParams();

// //   const location = useLocation();

// //   const navigate = useNavigate();

// //   const [product, setProduct] = useState(location.state?.product || null);

// //   const [loading, setLoading] = useState(false);

// //   const [selectedAddress, setSelectedAddress] = useState(null);

// //   const [deliveryAvailable, setDeliveryAvailable] = useState(false);

// //   const [deliveryDays, setDeliveryDays] = useState(5);

// //   const [deliveryCharge, setDeliveryCharge] = useState(0);

// //   const [deliveryMessage, setDeliveryMessage] = useState("");

// //   const [deliveryLoading, setDeliveryLoading] = useState(true);

// //   const [wishlist, setWishlist] = useState(false);

// //   const [activeImage, setActiveImage] = useState(0);
// //   const [showImageModal, setShowImageModal] = useState(false);
// //   const [galleryImageIndex, setGalleryImageIndex] = useState(0);

// //   const [showHighlights, setShowHighlights] = useState(true);

// //   const [showAllDetails, setShowAllDetails] = useState(false);

// //   const [showReviews, setShowReviews] = useState(true);

// //   const [addedToCart, setAddedToCart] = useState(false);

// //   const [quantity, setQuantity] = useState(1);

// //   const [activeDetailTab, setActiveDetailTab] = useState("Specifications");

// //   // Always open Product Details at the top.
// //   useLayoutEffect(() => {
// //     window.scrollTo(0, 0);
// //     document.documentElement.scrollTop = 0;
// //     document.body.scrollTop = 0;
// //   }, [id]);

// //   // =========================================================
// //   // LOAD PRODUCT
// //   // =========================================================

// //   useEffect(() => {
// //     const loadProduct = async () => {
// //       if (location.state?.product) {
// //         setProduct(location.state.product);

// //         return;
// //       }

// //       try {
// //         setLoading(true);

// //         const response = await API.get(`/course/${id}`);

// //         setProduct(response.data);
// //       } catch (error) {
// //         console.log("Product loading error:", error);

// //         toast.error("Product not found");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     loadProduct();
// //   }, [id, location.state]); // =========================================================
// //   // LOAD ADDRESS + DELIVERY
// //   // =========================================================

// //   const loadSelectedAddress = async () => {
// //     try {
// //       setDeliveryLoading(true);

// //       const response = await API.get("/address");

// //       const addresses = Array.isArray(response.data) ? response.data : [];

// //       if (addresses.length === 0) {
// //         setSelectedAddress(null);

// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Please add a delivery address.");

// //         return;
// //       } // ONE GLOBAL SELECTED ADDRESS for the whole website.

// //       const savedAddressId = localStorage.getItem("selectedAddressId");

// //       let selected = null;

// //       if (savedAddressId) {
// //         selected = addresses.find(
// //           (address) => String(address.id) === String(savedAddressId),
// //         );
// //       }

// //       if (!selected) {
// //         selected = addresses.find((address) => address.selected === true);
// //       }

// //       if (!selected) {
// //         selected = addresses[0];
// //       }

// //       localStorage.setItem("selectedAddressId", String(selected.id));

// //       setSelectedAddress(selected);

// //       const userPincode = String(selected?.pincode || "")
// //         .trim()

// //         .replace(/\s/g, "");

// //       if (!userPincode) {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Pincode is missing from this address.");

// //         return;
// //       } // Check the selected address pincode against db.json
// //       // through the /deliverySettings endpoint.

// //       const deliveryResponse = await API.get("/deliverySettings");

// //       const settings = deliveryResponse.data;

// //       let rawPincodes = "";

// //       let matchedZone = null;

// //       if (Array.isArray(settings)) {
// //         rawPincodes = settings.flatMap(
// //           (item) =>
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [],
// //         );

// //         matchedZone = settings.find((item) => {
// //           const zonePincodes =
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [];

// //           const zoneList = (
// //             Array.isArray(zonePincodes)
// //               ? zonePincodes
// //               : String(zonePincodes).split(",")
// //           )

// //             .flatMap((value) => String(value).split(","))

// //             .map((pin) => pin.trim().replace(/\s/g, ""))

// //             .filter(Boolean);

// //           return zoneList.includes(userPincode);
// //         });
// //       } else if (typeof settings === "string") {
// //         rawPincodes = settings;
// //       } else {
// //         rawPincodes =
// //           settings?.deliveryPincodes ||
// //           settings?.pincodes ||
// //           settings?.allowedPincodes ||
// //           settings?.pincode ||
// //           [];
// //       }

// //       const allowedPincodes = (
// //         Array.isArray(rawPincodes)
// //           ? rawPincodes
// //           : String(rawPincodes).split(",")
// //       )

// //         .flatMap((value) => String(value).split(","))

// //         .map((pin) => pin.trim().replace(/\s/g, ""))

// //         .filter(Boolean);

// //       const matched = allowedPincodes.includes(userPincode);

// //       if (matched) {
// //         const days = Number(
// //           matchedZone?.deliveryDays ?? settings?.deliveryDays ?? 5,
// //         );

// //         const charge = Number(
// //           matchedZone?.deliveryCharge ?? settings?.deliveryCharge ?? 0,
// //         );

// //         setDeliveryAvailable(true);

// //         setDeliveryDays(days);

// //         setDeliveryCharge(charge);

// //         setDeliveryMessage("Delivery available");
// //       } else {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage(
// //           `Delivery is currently not available to pincode ${userPincode}.`,
// //         );
// //       }
// //     } catch (error) {
// //       console.log("Address/delivery error:", error);

// //       setDeliveryAvailable(false);

// //       setDeliveryDays(0);

// //       setDeliveryCharge(0);

// //       setDeliveryMessage(
// //         "Unable to check delivery availability. Please try again.",
// //       );
// //     } finally {
// //       setDeliveryLoading(false);
// //     }
// //   }; // =========================================================
// //   // INITIAL ADDRESS LOAD
// //   // =========================================================

// //   useEffect(() => {
// //     loadSelectedAddress();
// //   }, []); // =========================================================
// //   // RELOAD AFTER ADDRESS CHANGE
// //   // =========================================================

// //   useEffect(() => {
// //     const handleAddressUpdated = () => {
// //       loadSelectedAddress();
// //     };

// //     window.addEventListener("addressUpdated", handleAddressUpdated);

// //     return () => {
// //       window.removeEventListener("addressUpdated", handleAddressUpdated);
// //     };
// //   }, []); // =========================================================
// //   // PRODUCT IMAGES
// //   // =========================================================

// //   const productImages = useMemo(() => {
// //     if (!product) {
// //       return [];
// //     }

// //     let images = [];

// //     if (Array.isArray(product.c_imgs)) {
// //       images.push(...product.c_imgs);
// //     }

// //     if (product.c_img) {
// //       images.unshift(product.c_img);
// //     }

// //     images = images

// //       .filter(Boolean)

// //       .map((image) => String(image).trim())

// //       .filter(Boolean);

// //     images = [...new Set(images)];

// //     if (images.length === 0) {
// //       images.push("https://via.placeholder.com/600x600?text=No+Image");
// //     }

// //     return images;
// //   }, [product]); // =========================================================
// //   // RESET IMAGE
// //   // =========================================================

// //   useEffect(() => {
// //     setActiveImage(0);
// //     setGalleryImageIndex(0);
// //   }, [productImages.length]);

// //   // =========================================================
// //   // IMAGE GALLERY KEYBOARD CONTROLS
// //   // Left / Right = previous / next image
// //   // Escape = close full-screen viewer
// //   // Works for both logged-in and logged-out users
// //   // =========================================================

// //   useEffect(() => {
// //     if (productImages.length === 0) return;

// //     const handleGalleryKeyDown = (event) => {
// //       const tag = event.target?.tagName?.toLowerCase();
// //       if (
// //         tag === "input" ||
// //         tag === "textarea" ||
// //         event.target?.isContentEditable
// //       ) {
// //         return;
// //       }

// //       if (event.key === "ArrowLeft") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === 0 ? productImages.length - 1 : current - 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "ArrowRight") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === productImages.length - 1 ? 0 : current + 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "Escape" && showImageModal) {
// //         event.preventDefault();
// //         setShowImageModal(false);
// //       }
// //     };

// //     window.addEventListener("keydown", handleGalleryKeyDown);
// //     return () => window.removeEventListener("keydown", handleGalleryKeyDown);
// //   }, [productImages.length, showImageModal]);

// //   // =========================================================
// //   //
// //   // =========================================================

// //   const currentPrice = Number(product?.c_price || 0);

// //   const discountPercent = 20;

// //   const originalPrice =
// //     currentPrice > 0
// //       ? Math.round(currentPrice / (1 - discountPercent / 100))
// //       : 0;

// //   const ratingValue = Number(product?.c_rating || 4.5);
// //   const reviewCount = Number(product?.c_reviews || 120);
// //   const isHighlyRated = ratingValue >= 4.5;

// //   // Treat explicit stock/availability fields as authoritative when present.
// //   // If the product has no stock field, the fact that it loaded is used as availability.
// //   const stockValue = product?.c_stock ?? product?.stock ?? product?.quantity;
// //   const explicitAvailability =
// //     product?.c_available ??
// //     product?.available ??
// //     product?.isAvailable ??
// //     product?.inStock ??
// //     product?.c_inStock;

// //   const isProductAvailable =
// //     explicitAvailability !== undefined
// //       ? String(explicitAvailability).toLowerCase() !== "false" &&
// //         String(explicitAvailability).toLowerCase() !== "0" &&
// //         String(explicitAvailability).toLowerCase() !== "no"
// //       : stockValue !== undefined
// //         ? Number(stockValue) > 0
// //         : Boolean(product);

// //   const stockLabel =
// //     stockValue !== undefined && Number(stockValue) > 0
// //       ? `Only ${Number(stockValue).toLocaleString("en-IN")} left`
// //       : isProductAvailable
// //         ? "In stock"
// //         : "Out of stock";
// //   // =========================================================
// //   // DELIVERY DATE
// //   // =========================================================

// //   const getDeliveryDate = () => {
// //     const date = new Date();

// //     date.setDate(date.getDate() + Number(deliveryDays || 5));

// //     return date.toLocaleDateString("en-IN", {
// //       weekday: "short",

// //       day: "2-digit",

// //       month: "short",
// //     });
// //   }; // =========================================================
// //   // ADD TO CART
// //   // =========================================================

// //   const handleAddToCart = async () => {
// //     // Nothing is added when the product page opens.
// //     // Cart changes happen only when this function is called by the
// //     // Add to Cart button.
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return false;
// //     }

// //     if (!product) {
// //       toast.error("Product is not available");
// //       return false;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return false;
// //     }

// //     try {
// //       // Use the single CartContext implementation used by the Cart page.
// //       // This adds the product to /cart only because this button was clicked.
// //       await addToCart(product);

// //       setAddedToCart(true);
// //       window.dispatchEvent(new Event("cartUpdated"));

// //       toast.success("Product added to cart 🛒");
// //       return true;
// //     } catch (error) {
// //       console.error("Add to cart error:", error);

// //       if (error?.message === "LOGIN_REQUIRED") {
// //         toast.error("Please login to your account first");
// //       } else if (error?.response?.status === 404) {
// //         toast.error(
// //           "Cart not found. Please make sure JSON Server is running on port 3000.",
// //         );
// //       } else {
// //         toast.error("Unable to add to cart");
// //       }

// //       return false;
// //     }
// //   };

// //   // BUY NOW
// //   // =========================================================

// //   const handleBuyNow = async () => {
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!product) {
// //       return;
// //     }

// //     if (!selectedAddress) {
// //       toast.error("Please add a delivery address");
// //       navigate("/saved-address", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return;
// //     }

// //     // IMPORTANT:
// //     // Buy Now is a separate checkout flow.
// //     // It does NOT add/increase this product in the normal cart.
// //     const buyNowItem = {
// //       id: `buy-now-${String(product.id || product.productId)}`,
// //       userId: String(user.id || user.email || user.username || ""),
// //       productId: String(product.productId || product.id),
// //       c_name: product.c_name,
// //       c_shop: product.c_shop || "Abhira & Aura",
// //       c_collection: product.c_collection || "",
// //       c_price: Number(product.c_price || 0),
// //       c_mrp: Number(product.c_mrp || originalPrice),
// //       c_discount: `${discountPercent}% off`,
// //       c_img: product.c_img || "",
// //       c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //       c_deliveryDays: Number(deliveryDays || 5),
// //       c_deliveryCharge: Number(deliveryCharge || 0),
// //       c_returnDays: Number(product.c_returnDays || 10),
// //       c_rating: Number(product.c_rating || 4.5),
// //       c_reviews: Number(product.c_reviews || 120),
// //       qty: 1,
// //     };

// //     navigate("/checkout", {
// //       state: {
// //         buyNowItem,
// //         returnTo: location.pathname,
// //       },
// //     });
// //   };

// //   // WISHLIST
// //   // =========================================================

// //   const handleWishlist = async () => {
// //     if (!product) {
// //       return;
// //     }

// //     if (!user) {
// //       toast.error("Please login to use wishlist");
// //       navigate("/login", {
// //         state: { returnTo: location.pathname },
// //       });
// //       return;
// //     }

// //     try {
// //       const response = await API.get("/saveLater");
// //       const saved = Array.isArray(response.data) ? response.data : [];

// //       const userId = String(user.id || user.email || user.username || "");
// //       const productId = String(product.productId || product.id);

// //       // Only records explicitly marked as wishlist belong here.
// //       const wishlistItem = saved.find(
// //         (item) =>
// //           item.type === "wishlist" &&
// //           String(item.productId) === productId &&
// //           String(item.userId || "") === userId,
// //       );

// //       if (wishlistItem) {
// //         await API.delete(`/saveLater/${wishlistItem.id}`);

// //         setWishlist(false);
// //         window.dispatchEvent(new Event("wishlistUpdated"));
// //         toast.success("Removed from wishlist");
// //         return;
// //       }

// //       // Migrate an older record that was incorrectly stored in
// //       // saveLater without a type. This keeps it out of Saved for Later.
// //       const oldRecord = saved.find(
// //         (item) =>
// //           !item.type &&
// //           String(item.productId) === productId &&
// //           (!item.userId || String(item.userId) === userId),
// //       );

// //       if (oldRecord) {
// //         await API.patch(`/saveLater/${oldRecord.id}`, {
// //           type: "wishlist",
// //           userId,
// //           createdAt: oldRecord.createdAt || new Date().toISOString(),
// //         });
// //       } else {
// //         await API.post("/saveLater", {
// //           id: Date.now().toString(),
// //           type: "wishlist",
// //           userId,
// //           productId,
// //           c_name: product.c_name,
// //           c_shop: product.c_shop || "Abhira & Aura",
// //           c_collection: product.c_collection || "",
// //           c_price: Number(product.c_price || 0),
// //           c_mrp: Number(product.c_mrp || product.c_price || 0),
// //           c_discount: product.c_discount || "",
// //           c_img: product.c_img || "",
// //           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //           qty: 1,
// //           createdAt: new Date().toISOString(),
// //         });
// //       }

// //       setWishlist(true);
// //       window.dispatchEvent(new Event("wishlistUpdated"));
// //       window.dispatchEvent(new Event("cartUpdated"));
// //       toast.success("Added to wishlist ❤️");
// //     } catch (error) {
// //       console.log("Wishlist error:", error);
// //       toast.error("Unable to update wishlist");
// //     }
// //   };

// //   // =========================================================
// //   // CHECK WISHLIST
// //   // =========================================================

// //   useEffect(() => {
// //     const checkWishlist = async () => {
// //       if (!product || !user) {
// //         setWishlist(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/saveLater");
// //         const items = Array.isArray(response.data) ? response.data : [];

// //         const userId = String(user.id || user.email || user.username || "");
// //         const productId = String(product.productId || product.id);

// //         const exists = items.some(
// //           (item) =>
// //             item.type === "wishlist" &&
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setWishlist(exists);
// //       } catch (error) {
// //         console.log("Wishlist check error:", error);
// //         setWishlist(false);
// //       }
// //     };

// //     checkWishlist();
// //   }, [product, user]);

// //   // =========================================================
// //   // SHARE
// //   // =========================================================

// //   const handleShare = async () => {
// //     try {
// //       if (navigator.share) {
// //         await navigator.share({
// //           title: product.c_name,

// //           text: `Check out ${product.c_name} on Abhira & Aura`,

// //           url: window.location.href,
// //         });
// //       } else {
// //         await navigator.clipboard.writeText(window.location.href);

// //         toast.success("Product link copied");
// //       }
// //     } catch (error) {
// //       console.log("Share cancelled");
// //     }
// //   }; // =========================================================
// //   // CHANGE ADDRESS
// //   // =========================================================

// //   const handleChangeAddress = () => {
// //     navigate("/saved-address", {
// //       state: {
// //         returnTo: location.pathname,
// //       },
// //     });
// //   }; // =========================================================
// //   // CHECK WHETHER PRODUCT IS ALREADY IN CART
// //   // =========================================================

// //   useEffect(() => {
// //     const checkCartStatus = async () => {
// //       if (!product || !user) {
// //         setAddedToCart(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/cart");
// //         const cart = Array.isArray(response.data) ? response.data : [];

// //         const productId = String(product.productId || product.id);
// //         const userId = String(user.id || user.email || user.username || "");

// //         const exists = cart.some(
// //           (item) =>
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setAddedToCart(exists);
// //       } catch (error) {
// //         console.log("Cart status error:", error);
// //         setAddedToCart(false);
// //       }
// //     };

// //     checkCartStatus();
// //   }, [product, user]);

// //   useEffect(() => {
// //     const handleCartUpdated = () => {
// //       const checkCart = async () => {
// //         if (!product || !user) {
// //           setAddedToCart(false);
// //           return;
// //         }

// //         try {
// //           const response = await API.get("/cart");
// //           const cart = Array.isArray(response.data) ? response.data : [];

// //           const productId = String(product.productId || product.id);
// //           const userId = String(user.id || user.email || user.username || "");

// //           setAddedToCart(
// //             cart.some(
// //               (item) =>
// //                 String(item.productId) === productId &&
// //                 String(item.userId || "") === userId,
// //             ),
// //           );
// //         } catch (error) {
// //           console.log("Cart status update error:", error);
// //           setAddedToCart(false);
// //         }
// //       };

// //       checkCart();
// //     };

// //     window.addEventListener("cartUpdated", handleCartUpdated);

// //     return () => {
// //       window.removeEventListener("cartUpdated", handleCartUpdated);
// //     };
// //   }, [product, user]);

// //   // LOADING
// //   // =========================================================
// //   // =========================================================
// //   // LOADING / PAGE
// //   // =========================================================

// //   if (loading && !product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center">
// //                                {" "}
// //         <div className="text-center">
// //                                        {" "}
// //           <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
// //                                        {" "}
// //           <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
// //                                     Loading product...                    {" "}
// //           </p>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   if (!product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center px-4">
// //                                {" "}
// //         <div className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] p-8 text-center shadow-sm max-w-md w-full">
// //                              {" "}
// //           <p className="text-lg font-semibold">Product not found</p>
// //                            {" "}
// //           <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
// //                                     The product you are looking for is not
// //             available.                                {" "}
// //           </p>
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => navigate(-1)}
// //             className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
// //           >
// //                                     Go Back                    {" "}
// //           </button>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-[#fff8f7] dark:bg-[#0f172a] text-gray-900 dark:text-white">
// //                        {" "}
// //       <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-3 sm:py-5">
// //                                {" "}
// //         <div className="mb-3">
// //           <Link
// //             to="/designs"
// //             className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
// //           >
// //             ← Back to designs
// //           </Link>
// //         </div>
// //         <nav
// //           aria-label="Breadcrumb"
// //           className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm mb-4 text-gray-500 dark:text-gray-400"
// //         >
// //           <Link
// //             to="/"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Home
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to="/designs"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Designs
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to={`/designs?category=${encodeURIComponent(
// //               product.c_category || "Artificial Jewellery",
// //             )}`}
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             {product.c_category || "Artificial Jewellery"}
// //           </Link>
// //           <span>/</span>
// //           <span className="font-semibold text-gray-700 dark:text-gray-200 truncate max-w-[260px]">
// //             {product.c_name}
// //           </span>
// //         </nav>
// //                                {" "}
// //         {/* =====================================================

// //             PRODUCT TOP SECTION

// //             ===================================================== */}
// //                                {" "}
// //         <div className="bg-white/95 dark:bg-[#172033] border border-[#f0e2e2] dark:border-[#33476b] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(180,120,120,0.08)]">
// //                                        {" "}
// //           <div className="grid grid-cols-1 lg:grid-cols-[54%_46%]">
// //                                                {" "}
// //             {/* =================================================
// //               IMAGE SECTION
// //               - Large active image
// //               - Clicking a thumbnail changes the large image
// //               - Clicking the large image opens full-screen viewer
// //               - Left / Right keyboard keys change photos
// //               ================================================= */}
// //             <div className="p-3 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#f0e2e2] dark:border-[#33476b]">
// //               <div className="lg:flex lg:gap-4">
// //                 {/* Vertical thumbnails on desktop */}
// //                 {productImages.length > 1 && (
// //                   <div className="hidden lg:flex w-[72px] shrink-0 flex-col items-center gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === 0 ? productImages.length - 1 : prev - 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Previous product image"
// //                     >
// //                       <FaChevronUp className="mx-auto text-xs" />
// //                     </button>

// //                     <div className="w-full flex flex-col gap-2">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-desktop-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`relative w-full h-[62px] rounded-xl overflow-hidden bg-white dark:bg-[#111827] border-2 transition-all ${
// //                             activeImage === index
// //                               ? "border-[#ef3156] ring-2 ring-[#ef3156]/20"
// //                               : "border-gray-200 dark:border-[#33476b] hover:border-[#f39aaa]"
// //                           }`}
// //                           aria-label={`View product image ${index + 1}`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                             draggable="false"
// //                             onError={(event) => {
// //                               event.currentTarget.onerror = null;
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/300x300/f8f8f8/6b7280?text=No+Image";
// //                             }}
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>

// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === productImages.length - 1 ? 0 : prev + 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Next product image"
// //                     >
// //                       <FaChevronDown className="mx-auto text-xs" />
// //                     </button>
// //                   </div>
// //                 )}

// //                 <div className="relative flex-1 min-w-0">
// //                   {/* Image actions */}
// //                   <div className="absolute top-3 right-3 z-20 flex gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={handleWishlist}
// //                       title={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       aria-label={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       className={`w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center hover:scale-105 transition ${
// //                         wishlist
// //                           ? "text-[#ef3156]"
// //                           : "text-gray-700 dark:text-gray-200 hover:text-[#ef3156]"
// //                       }`}
// //                     >
// //                       <FaHeart className={wishlist ? "fill-current" : ""} />
// //                     </button>

// //                     <button
// //                       type="button"
// //                       onClick={handleShare}
// //                       title="Share product"
// //                       aria-label="Share product"
// //                       className="w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-blue-600 transition hover:scale-105"
// //                     >
// //                       <FaShareAlt />
// //                     </button>
// //                   </div>

// //                   {/* Discount badge */}
// //                   {discountPercent > 0 && (
// //                     <span className="absolute left-3 top-3 z-10 rounded-lg bg-[#ef3156] px-3 py-1.5 text-xs sm:text-sm font-extrabold text-white shadow-md">
// //                       {discountPercent}% OFF
// //                     </span>
// //                   )}

// //                   {/* Main image */}
// //                   <button
// //                     type="button"
// //                     onClick={() => {
// //                       setGalleryImageIndex(activeImage);
// //                       setShowImageModal(true);
// //                     }}
// //                     className="group relative w-full h-[330px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#f8efed] dark:bg-[#17233a] border border-[#eadbdb] dark:border-[#33476b] overflow-hidden flex items-center justify-center cursor-zoom-in shadow-sm"
// //                   >
// //                     <img
// //                       src={productImages[activeImage] || productImages[0]}
// //                       alt={`${product.c_name} - image ${activeImage + 1}`}
// //                       className="w-full h-full object-cover object-center"
// //                       draggable="false"
// //                       onError={(event) => {
// //                         event.currentTarget.onerror = null;
// //                         event.currentTarget.src =
// //                           "https://placehold.co/1000x1000/f8f8f8/6b7280?text=No+Image";
// //                       }}
// //                     />

// //                     <span className="absolute bottom-4 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
// //                       {activeImage + 1} / {productImages.length}
// //                     </span>

// //                     {productImages.length > 1 && (
// //                       <>
// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === 0 ? productImages.length - 1 : prev - 1,
// //                             );
// //                           }}
// //                           className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ‹
// //                         </span>

// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === productImages.length - 1 ? 0 : prev + 1,
// //                             );
// //                           }}
// //                           className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ›
// //                         </span>
// //                       </>
// //                     )}
// //                   </button>

// //                   {/* Mobile thumbnails */}
// //                   {productImages.length > 1 && (
// //                     <div className="mt-3 flex lg:hidden gap-2 overflow-x-auto pb-1">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-mobile-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`w-16 h-16 shrink-0 rounded-lg overflow-hidden border-2 ${
// //                             activeImage === index
// //                               ? "border-[#ef3156]"
// //                               : "border-gray-200 dark:border-[#33476b]"
// //                           }`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //             {/* =================================================

// //                 PRODUCT INFORMATION

// //                 ================================================= */}
// //                                                {" "}
// //             <div className="relative p-4 sm:p-6 lg:p-6">
// //                                                        {" "}
// //               <div className="pr-24 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
// //                                                 {product.c_shop || "Abhira & Aura"}
// //                                                 <span className="mx-2">•</span>
// //                                              {" "}
// //                 <span className="text-emerald-600 font-semibold">
// //                                                       Verified Seller
// //                                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <h1 className="mt-2 text-lg sm:text-xl font-semibold leading-6">
// //                                                 {product.c_name}
// //                            {" "}
// //               </h1>
// //                                                        {" "}
// //               <div className="mt-3 flex items-center gap-2">
// //                                                                {" "}
// //                 <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-2 py-1 text-sm font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                    {" "}
// //                   <FaStar className="text-[11px]" />
// //                                        {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-sm text-gray-500 dark:text-gray-400">
// //                                                       {product.c_reviews || 120}{" "}
// //                   Ratings & Reviews
// //                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="mt-5">
// //                 <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
// //                   <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
// //                     ₹{currentPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="text-base sm:text-lg text-gray-500 dark:text-gray-400 line-through">
// //                     ₹{originalPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-bold">
// //                     {discountPercent}% OFF
// //                   </span>
// //                 </div>

// //                 <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 font-bold text-emerald-600 dark:text-emerald-400">
// //                     <FaCheckCircle />
// //                     Price checked
// //                   </span>
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1.5 font-bold text-blue-600 dark:text-blue-400">
// //                     <FaClock />
// //                     Delivery estimate shown below
// //                   </span>
// //                 </div>

// //                 <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
// //                   Inclusive of all applicable taxes
// //                 </p>
// //               </div>
// //               {/* =================================================

// //                   DELIVERY

// //                   ================================================= */}
// //                                                        {" "}
// //               <div className="mt-6">
// //                                                                {" "}
// //                 <h2 className="text-lg font-semibold mb-3">Delivery details</h2>
// //                                                                {" "}
// //                 {selectedAddress ? (
// //                   <div className="rounded-xl overflow-hidden border border-[#eadcdc] dark:border-[#33476b] shadow-sm bg-white dark:bg-[#111827]">
// //                                                                                {" "}
// //                     <div className="flex items-center gap-3 px-3 py-3 bg-blue-50/80 dark:bg-blue-500/10">
// //
// //                              {" "}
// //                       <FaMapMarkerAlt className="text-blue-600 shrink-0" />
// //
// //                        {" "}
// //                       <p className="text-sm flex-1 min-w-0 truncate">
// //
// //                                        {" "}
// //                         {selectedAddress.fullAddress ||
// //                           [
// //                             selectedAddress.houseNo,

// //                             selectedAddress.area,

// //                             selectedAddress.street,

// //                             selectedAddress.city,

// //                             selectedAddress.state,

// //                             selectedAddress.pincode,
// //                           ]

// //                             .filter(Boolean)

// //                             .join(", ")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                              {" "}
// //                       <button
// //                         type="button"
// //                         onClick={handleChangeAddress}
// //                         className="text-blue-600 dark:text-blue-400 font-bold text-sm whitespace-nowrap hover:underline"
// //                       >
// //                                                                         Change
// //
// //                                  {" "}
// //                       </button>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div
// //                       className={`flex items-center justify-between gap-3 px-3 py-2.5 border-t ${
// //                         isProductAvailable
// //                           ? "bg-emerald-50/70 dark:bg-emerald-500/10"
// //                           : "bg-red-50/70 dark:bg-red-500/10"
// //                       }`}
// //                     >
// //                       <div className="flex items-center gap-2 min-w-0">
// //                         <span
// //                           className={`h-2.5 w-2.5 rounded-full shrink-0 ${
// //                             isProductAvailable ? "bg-emerald-500" : "bg-red-500"
// //                           }`}
// //                         />
// //                         <span
// //                           className={`text-sm font-bold ${
// //                             isProductAvailable
// //                               ? "text-emerald-700 dark:text-emerald-400"
// //                               : "text-red-700 dark:text-red-400"
// //                           }`}
// //                         >
// //                           Product{" "}
// //                           {isProductAvailable ? "available" : "unavailable"}
// //                         </span>
// //                       </div>
// //                       <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
// //                         {stockLabel}
// //                       </span>
// //                     </div>
// //                     {deliveryLoading ? (
// //                       <div className="px-3 py-3 text-sm text-gray-500">
// //                                                                         Checking
// //                         delivery                         availability...
// //                                                            {" "}
// //                       </div>
// //                     ) : deliveryAvailable ? (
// //                       <>
// //
// //                                        {" "}
// //                         <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaTruck className="text-gray-600" />
// //
// //                                {" "}
// //                           <strong className="text-sm">
// //
// //                                 Delivery by                            {" "}
// //                             {getDeliveryDate()}
// //                                              {" "}
// //                           </strong>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                        {" "}
// //                         <div className="flex items-start gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaStore className="text-gray-600 mt-1" />
// //
// //                                      {" "}
// //                           <div>
// //
// //                                                            {" "}
// //                             <p className="text-sm font-medium">
// //
// //                                         Fulfilled by
// //                                 {product.c_shop || "Abhira & Aura"}
// //
// //                                                  {" "}
// //                             </p>
// //
// //                                                            {" "}
// //                             <p className="text-xs text-gray-500 mt-0.5">
// //
// //                                         Secure packaging and
// //                                         delivery
// //                                                      {" "}
// //                             </p>
// //
// //                                                        {" "}
// //                           </div>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                    {" "}
// //                       </>
// //                     ) : (
// //                       <div className="px-3 py-3 border-t border-red-200 bg-red-50 dark:bg-red-500/10">
// //
// //                                        {" "}
// //                         <p className="text-sm font-semibold text-red-600">
// //
// //                           Delivery not available
// //                                                                    {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <p className="text-xs text-red-500 mt-1">
// //                                                                              {" "}
// //                           {deliveryMessage}
// //                                                              {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <button
// //                           type="button"
// //                           onClick={handleChangeAddress}
// //                           className="mt-2 text-blue-600 font-semibold text-sm"
// //                         >
// //
// //                           Change Address
// //                                                            {" "}
// //                         </button>
// //
// //                                    {" "}
// //                       </div>
// //                     )}
// //                                                                            {" "}
// //                   </div>
// //                 ) : (
// //                   <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-500/10 p-3">
// //                                                                                {" "}
// //                     <p className="text-sm font-semibold text-red-600">
// //                                                                   No delivery
// //                       address
// //                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <button
// //                       type="button"
// //                       onClick={handleChangeAddress}
// //                       className="mt-2 text-blue-600 font-semibold text-sm"
// //                     >
// //                                                                   Add address
// //                                                            {" "}
// //                     </button>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               {/* =================================================

// //                   CART / BUY BUTTONS

// //                   ================================================= */}
// //                                                        {" "}
// //               {!isAdmin && (
// //                 <div className="grid grid-cols-2 gap-2 mt-5">
// //                   <button
// //                     type="button"
// //                     onClick={
// //                       addedToCart && user
// //                         ? () => navigate("/cart")
// //                         : handleAddToCart
// //                     }
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? addedToCart && user
// //                           ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
// //                           : "border-gray-300 dark:border-[#4a5f82] bg-white dark:bg-[#263653] hover:bg-gray-50 dark:hover:bg-[#30415f]"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200"
// //                     }`}
// //                   >
// //                     <FaShoppingCart />
// //                     {!isProductAvailable
// //                       ? "Out of Stock"
// //                       : user && addedToCart
// //                         ? "Go to cart"
// //                         : "Add to Cart"}
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={handleBuyNow}
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed"
// //                     }`}
// //                   >
// //                     <FaBolt />
// //                     {isProductAvailable
// //                       ? `Buy at ₹ ${currentPrice.toLocaleString("en-IN")}`
// //                       : "Currently unavailable"}
// //                   </button>
// //                 </div>
// //               )}
// //                                                    {" "}
// //             </div>
// //                                            {" "}
// //           </div>
// //                                    {" "}
// //         </div>
// //                                 {/* Mobile quick-buy bar */}
// //         {/* =====================================================

// //             HIGHLIGHTS

// //             ===================================================== */}
// //                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden transition-colors duration-200">
// //                    {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowHighlights(!showHighlights)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition-colors"
// //           >
// //                        {" "}
// //             <div>
// //                            {" "}
// //               <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
// //                                 Highlights              {" "}
// //               </h2>
// //                            {" "}
// //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //                                 Important product information              {" "}
// //               </p>
// //                          {" "}
// //             </div>
// //                        {" "}
// //             <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-gray-700 dark:text-gray-200">
// //                            {" "}
// //               {showHighlights ? <FaChevronUp /> : <FaChevronDown />}
// //                {" "}
// //             </span>
// //                      {" "}
// //           </button>
// //                    {" "}
// //           {showHighlights && (
// //             <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-blue-50 dark:bg-[#172b4d] border border-blue-100 dark:border-blue-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaTruck className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Fast Delivery                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Delivery based on your pincode.
// //                      {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-green-50 dark:bg-[#143326] border border-green-100 dark:border-green-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaUndo className="text-green-600 dark:text-green-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Easy Returns                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     {product.c_returnDays || 10}-day return
// //                   option.                {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-red-50 dark:bg-[#3a2026] border border-red-100 dark:border-red-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaHeart className="text-red-500 dark:text-red-400 text-lg" />
// //                              {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Wishlist                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Save this design for later.
// //                    {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-gray-100 dark:bg-[#202b3d] border border-gray-200 dark:border-gray-700 transition-colors duration-200">
// //                                {" "}
// //                 <FaShieldAlt className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Secure Shopping                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Safe and simple shopping experience.
// //                          {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                          {" "}
// //             </div>
// //           )}
// //                  {" "}
// //         </div>
// //                {" "}
// //         {/* =====================================================

// //             ALL DETAILS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowAllDetails(!showAllDetails)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-lg font-semibold">All details</h2>
// //                                        {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                                        {" "}
// //               {showAllDetails ? <FaChevronUp /> : <FaChevronDown />}
// //                                        {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showAllDetails && (
// //             <div className="px-5 pb-5">
// //                                                        {" "}
// //               <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-[#33476b] pb-3">
// //                                                                {" "}
// //                 {["Specifications", "Description", "Manufacturer info"].map(
// //                   (tab) => (
// //                     <button
// //                       key={tab}
// //                       type="button"
// //                       onClick={() => setActiveDetailTab(tab)}
// //                       className={`px-3 py-2 rounded-lg text-sm border transition ${
// //                         activeDetailTab === tab
// //                           ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white font-semibold"
// //                           : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-[#1f2e45] dark:text-gray-300 dark:border-[#33476b]"
// //                       }`}
// //                     >
// //                                                                   {tab}
// //                                                    {" "}
// //                     </button>
// //                   ),
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="pt-5">
// //                                                                {" "}
// //                 {activeDetailTab === "Specifications" && (
// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Product Name</p>
// //
// //                         <p className="mt-1 font-semibold">{product.c_name}</p>
// //
// //                        {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Shop</p>
// //
// //                        {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_shop || "Abhira & Aura"}
// //                                                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Collection</p>
// //                                                                                {" "}
// //                       <p className="mt-1 font-semibold">
// //
// //                                         {product.c_collection || "recently"}
// //
// //                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Price</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                         ₹
// //                                           {currentPrice.toLocaleString("en-IN")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Rating</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_rating || 4.5} ★
// //                                                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Reviews</p>
// //
// //                            {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_reviews || 120}
// //                                                              {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Description" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
// //
// //                              {" "}
// //                       {product.c_description ||
// //                         product.description ||
// //                         "This product is available from the selected seller. Product details and specifications are shown above."}
// //
// //                          {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Manufacturer info" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-xs text-gray-500">
// //                                                                   Manufacturer /
// //                       Seller
// //                                {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-1 font-semibold">
// //
// //                              {" "}
// //                       {product.c_manufacturer ||
// //                         product.manufacturer ||
// //                         product.c_shop ||
// //                         "Abhira & Aura"}
// //
// //                          {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-3 text-sm text-gray-500">
// //                                                                   Seller
// //                       information provided by the                       product
// //                       database.                                        {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================

// //             RATINGS & REVIEWS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 mb-28 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowReviews(!showReviews)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-xl sm:text-2xl font-bold">
// //                                                 Ratings and reviews
// //                                {" "}
// //               </h2>
// //                                                    {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                          {" "}
// //               {showReviews ? <FaChevronUp /> : <FaChevronDown />}
// //                                    {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showReviews && (
// //             <div className="px-5 pb-6">
// //                                           {/* Rating summary */}
// //                          {" "}
// //               <div className="flex flex-wrap items-center gap-3">
// //                                                                {" "}
// //                 <span className="text-2xl sm:text-3xl font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-green-600 text-xl">★</span>               {" "}
// //                                {" "}
// //                 <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-medium">
// //                                                       Very Good                {" "}
// //                                  {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
// //                                                 based on{" "}
// //                 {product.c_reviews || 120} ratings by ✓                 Verified
// //                 Buyers                            {" "}
// //               </p>
// //                                           {/* Rating tags */}
// //                      {" "}
// //               <div className="flex flex-wrap gap-2 mt-5">
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Design&nbsp;
// //                       <strong>{product.c_rating || 4.4} ★</strong>
// //                                                      {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Value for Money&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.2} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Material Quality&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.4} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Durability&nbsp;
// //                           <strong>{product.c_rating || 4.4} ★</strong>
// //                                                          {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                          {" "}
// //               {/* Review cards - horizontally scrollable */}
// //                                    {" "}
// //               <div className="relative mt-5">
// //                                                                {" "}
// //                 <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin snap-x snap-mandatory">
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               3
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Nice</strong>
// //                                                        {" "}
// //                       </div>
// //
// //                              {" "}
// //                       <span className="text-sm text-gray-500">
// //                                                                         4 months
// //                         ago
// //                                        {" "}
// //                       </span>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Chen Long</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Customer
// //                       review for this product.
// //                                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               5
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Simply awesome</strong>
// //                                                                  {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   First time
// //                       using this product and                       happy with
// //                       the design.                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               4
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Good quality</strong>
// //                                                                {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Good product
// //                       quality and attractive                       finish.
// //                                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                    {" "}
// //                 </div>
// //                                                                {" "}
// //                 <div className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#263653] shadow-lg border border-gray-200 dark:border-[#33476b] items-center justify-center text-2xl">
// //                                                       ›
// //                          {" "}
// //                 </div>
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================

// //             QUESTIONS & ANSWERS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mb-10 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-xl sm:text-2xl font-bold">
// //                                                 Questions and Answers
// //                                  {" "}
// //               </h2>
// //                                                        {" "}
// //               <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
// //                                                 No questions and answers
// //                 available                                            {" "}
// //               </p>
// //                                                    {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                           <FaChevronDown />
// //                {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //
// //       {/* =================================================
// //           FULL-SCREEN IMAGE GALLERY
// //           - Image uses the whole available viewport
// //           - No small centered gallery card
// //           - Left / Right keyboard arrows change photos
// //           - Escape closes the gallery
// //           ================================================= */}
// //       {showImageModal && productImages.length > 0 && (
// //         <div
// //           className="fixed inset-0 z-[999] bg-black flex flex-col overflow-hidden"
// //           role="dialog"
// //           aria-modal="true"
// //           aria-label="Product image gallery"
// //           onClick={() => setShowImageModal(false)}
// //         >
// //           {/* Top bar */}
// //           <div
// //             className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-gradient-to-b from-black/75 to-transparent"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <div className="min-w-0 text-white drop-shadow-lg">
// //               <h3 className="text-base sm:text-lg font-bold truncate">
// //                 {product.c_name}
// //               </h3>
// //               <p className="text-xs sm:text-sm text-white/75">
// //                 Photo {galleryImageIndex + 1} of {productImages.length}
// //                 <span className="hidden sm:inline"> · Use ← → to change</span>
// //               </p>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={() => setShowImageModal(false)}
// //               className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center text-3xl leading-none shadow-xl transition-transform hover:scale-105"
// //               aria-label="Close image gallery"
// //             >
// //               ×
// //             </button>
// //           </div>

// //           {/* Main full-screen photo */}
// //           <div
// //             className="flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-10 lg:px-16 pt-16 pb-28"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <img
// //               src={productImages[galleryImageIndex] || productImages[0]}
// //               alt={`${product.c_name} - image ${galleryImageIndex + 1}`}
// //               className="block max-w-[88vw] sm:max-w-[78vw] lg:max-w-[70vw] max-h-[62vh] sm:max-h-[68vh] lg:max-h-[70vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
// //               draggable="false"
// //               onError={(event) => {
// //                 event.currentTarget.onerror = null;
// //                 event.currentTarget.src =
// //                   "https://placehold.co/1600x1200/111827/ffffff?text=No+Image";
// //               }}
// //             />

// //             {/* Previous */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === 0 ? productImages.length - 1 : current - 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Previous photo"
// //               >
// //                 ‹
// //               </button>
// //             )}

// //             {/* Next */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === productImages.length - 1 ? 0 : current + 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Next photo"
// //               >
// //                 ›
// //               </button>
// //             )}
// //           </div>

// //           {/* Bottom thumbnails */}
// //           {productImages.length > 1 && (
// //             <div
// //               className="absolute bottom-0 left-0 right-0 z-20 px-3 sm:px-6 pb-4 sm:pb-5 pt-12 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
// //               onClick={(event) => event.stopPropagation()}
// //             >
// //               <div className="flex justify-center gap-2 sm:gap-3 overflow-x-auto max-w-full pb-1 scrollbar-thin">
// //                 {productImages.map((image, index) => (
// //                   <button
// //                     key={`${image}-fullscreen-${index}`}
// //                     type="button"
// //                     onClick={() => {
// //                       setGalleryImageIndex(index);
// //                       setActiveImage(index);
// //                     }}
// //                     className={`relative flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg overflow-hidden bg-gray-900 border-2 transition-all ${
// //                       galleryImageIndex === index
// //                         ? "border-white ring-2 ring-blue-500 scale-105"
// //                         : "border-white/30 hover:border-white/80"
// //                     }`}
// //                     aria-label={`Open photo ${index + 1}`}
// //                   >
// //                     <img
// //                       src={image}
// //                       alt={`${product.c_name} thumbnail ${index + 1}`}
// //                       className="w-full h-full object-cover"
// //                       draggable="false"
// //                       onError={(event) => {
// //                         event.currentTarget.onerror = null;
// //                         event.currentTarget.src =
// //                           "https://placehold.co/200x200/111827/ffffff?text=No+Image";
// //                       }}
// //                     />
// //                     <span className="absolute bottom-0.5 right-0.5 min-w-5 px-1 rounded bg-black/70 text-white text-[10px] leading-5">
// //                       {index + 1}
// //                     </span>
// //                   </button>
// //                 ))}
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       )}
// //       {!isAdmin && (
// //         <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#f0d7db] dark:border-[#33476b] bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.10)]">
// //           <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-2.5">
// //             <div className="flex items-center gap-2 sm:gap-4">
// //               <div className="hidden sm:flex items-center gap-3 min-w-0 flex-1">
// //                 <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-200 dark:border-[#33476b] shrink-0">
// //                   <img
// //                     src={productImages[0]}
// //                     alt={product.c_name}
// //                     className="w-full h-full object-cover"
// //                   />
// //                 </div>
// //                 <div className="min-w-0">
// //                   <p className="font-bold text-sm truncate">{product.c_name}</p>
// //                   <div className="flex items-center gap-2">
// //                     <span className="text-lg font-extrabold text-gray-900 dark:text-white">
// //                       ₹{currentPrice.toLocaleString("en-IN")}
// //                     </span>
// //                     {originalPrice > currentPrice && (
// //                       <span className="text-xs text-gray-400 line-through">
// //                         ₹{originalPrice.toLocaleString("en-IN")}
// //                       </span>
// //                     )}
// //                     {discountPercent > 0 && (
// //                       <span className="rounded-md bg-[#ffe0e6] text-[#d92349] px-2 py-1 text-[10px] font-extrabold">
// //                         {discountPercent}% OFF
// //                       </span>
// //                     )}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="hidden sm:flex items-center border border-gray-200 dark:border-[#33476b] rounded-lg overflow-hidden">
// //                 <button
// //                   type="button"
// //                   onClick={() => setQuantity((q) => Math.max(1, q - 1))}
// //                   className="w-10 h-11 hover:bg-gray-50 dark:hover:bg-[#1b2940]"
// //                 >
// //                   −
// //                 </button>
// //                 <span className="w-10 h-11 flex items-center justify-center border-x border-gray-200 dark:border-[#33476b] font-semibold">
// //                   {quantity}
// //                 </span>
// //                 <button
// //                   type="button"
// //                   onClick={() => setQuantity((q) => q + 1)}
// //                   className="w-10 h-11 hover:bg-gray-50 dark:hover:bg-[#1b2940]"
// //                 >
// //                   +
// //                 </button>
// //               </div>

// //               <button
// //                 type="button"
// //                 onClick={
// //                   addedToCart && user
// //                     ? () => navigate("/cart")
// //                     : handleAddToCart
// //                 }
// //                 disabled={Boolean(
// //                   (user && !deliveryAvailable) || !isProductAvailable,
// //                 )}
// //                 className="h-12 flex-1 sm:flex-none sm:w-[230px] rounded-lg bg-[#ffe4e8] text-[#d92349] font-extrabold flex items-center justify-center gap-2 hover:bg-[#ffd5dc] transition disabled:opacity-50 disabled:cursor-not-allowed"
// //               >
// //                 <FaShoppingCart />
// //                 <span>
// //                   {addedToCart && user ? "Go to Cart" : "Add to Cart"}
// //                 </span>
// //               </button>

// //               <button
// //                 type="button"
// //                 onClick={handleBuyNow}
// //                 disabled={Boolean(
// //                   (user && !deliveryAvailable) || !isProductAvailable,
// //                 )}
// //                 className="h-12 flex-1 sm:flex-none sm:w-[230px] rounded-lg bg-[#d92349] text-white font-extrabold flex items-center justify-center gap-2 hover:bg-[#bd1e3e] transition disabled:opacity-50 disabled:cursor-not-allowed"
// //               >
// //                 <FaBolt />
// //                 <span>Buy Now</span>
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ProductDetails;

// // import React, {
// //   useContext,
// //   useEffect,
// //   useLayoutEffect,
// //   useMemo,
// //   useState,
// // } from "react";

// // import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

// // import toast from "react-hot-toast";

// // import {
// //   FaHeart,
// //   FaShareAlt,
// //   FaMapMarkerAlt,
// //   FaTruck,
// //   FaStore,
// //   FaShoppingCart,
// //   FaShieldAlt,
// //   FaUndo,
// //   FaStar,
// //   FaChevronDown,
// //   FaChevronUp,
// //   FaBolt,
// //   FaCheckCircle,
// //   FaClock,
// //   FaTag,
// //   FaGift,
// // } from "react-icons/fa";

// // import { API } from "../api";
// // import { Auth } from "../context/AuthContext";
// // import { CartContext } from "../context/CartContext";

// // const ProductDetails = () => {
// //   const { user } = useContext(Auth);
// //   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

// //   const { addToCart } = useContext(CartContext);
// //   const { id } = useParams();

// //   const location = useLocation();

// //   const navigate = useNavigate();

// //   const [product, setProduct] = useState(location.state?.product || null);

// //   const [loading, setLoading] = useState(false);

// //   const [selectedAddress, setSelectedAddress] = useState(null);

// //   const [deliveryAvailable, setDeliveryAvailable] = useState(false);

// //   const [deliveryDays, setDeliveryDays] = useState(5);

// //   const [deliveryCharge, setDeliveryCharge] = useState(0);

// //   const [deliveryMessage, setDeliveryMessage] = useState("");

// //   const [deliveryLoading, setDeliveryLoading] = useState(true);

// //   const [wishlist, setWishlist] = useState(false);

// //   const [activeImage, setActiveImage] = useState(0);
// //   const [showImageModal, setShowImageModal] = useState(false);
// //   const [galleryImageIndex, setGalleryImageIndex] = useState(0);

// //   const [showHighlights, setShowHighlights] = useState(true);

// //   const [showAllDetails, setShowAllDetails] = useState(false);

// //   const [showReviews, setShowReviews] = useState(true);

// //   const [addedToCart, setAddedToCart] = useState(false);

// //   const [quantity, setQuantity] = useState(1);

// //   const [activeDetailTab, setActiveDetailTab] = useState("Specifications");

// //   // Always open Product Details at the top.
// //   useLayoutEffect(() => {
// //     window.scrollTo(0, 0);
// //     document.documentElement.scrollTop = 0;
// //     document.body.scrollTop = 0;
// //   }, [id]);

// //   // =========================================================
// //   // LOAD PRODUCT
// //   // =========================================================

// //   useEffect(() => {
// //     let active = true;

// //     const loadProduct = async () => {
// //       setLoading(true);

// //       const sameId = (a, b) => String(a ?? "") === String(b ?? "");

// //       try {
// //         // Product clicked from Design page.
// //         if (location.state?.product) {
// //           if (active) setProduct(location.state.product);
// //           return;
// //         }

// //         // Try JSON Server directly.
// //         try {
// //           const response = await API.get(`/course/${encodeURIComponent(id)}`);

// //           if (response.data && sameId(response.data.id, id)) {
// //             if (active) setProduct(response.data);
// //             return;
// //           }
// //         } catch (error) {
// //           console.log("Direct course lookup failed:", error);
// //         }

// //         // Products in the Design page can also come from the 500-product file.
// //         try {
// //           const response = await fetch("/All_Products_500.json", {
// //             cache: "no-store",
// //           });

// //           if (response.ok) {
// //             const json = await response.json();
// //             const products = Array.isArray(json) ? json : [];
// //             const found = products.find((item) => sameId(item?.id, id));

// //             if (found) {
// //               if (active) setProduct(found);
// //               return;
// //             }
// //           }
// //         } catch (error) {
// //           console.log("All_Products_500.json lookup failed:", error);
// //         }

// //         // Final database fallback: fetch all and match the ID.
// //         try {
// //           const response = await API.get("/course");
// //           const products = Array.isArray(response.data) ? response.data : [];

// //           const found = products.find((item) => sameId(item?.id, id));

// //           if (found) {
// //             if (active) setProduct(found);
// //             return;
// //           }
// //         } catch (error) {
// //           console.log("Course list fallback failed:", error);
// //         }

// //         if (active) {
// //           setProduct(null);
// //           toast.error("Product not found");
// //         }
// //       } finally {
// //         if (active) setLoading(false);
// //       }
// //     };

// //     loadProduct();

// //     return () => {
// //       active = false;
// //     };
// //   }, [id, location.state]);

// //   // =========================================================
// //   // LOAD ADDRESS + DELIVERY
// //   // =========================================================

// //   const loadSelectedAddress = async () => {
// //     try {
// //       setDeliveryLoading(true);

// //       const response = await API.get("/address");

// //       const addresses = Array.isArray(response.data) ? response.data : [];

// //       if (addresses.length === 0) {
// //         setSelectedAddress(null);

// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Please add a delivery address.");

// //         return;
// //       } // ONE GLOBAL SELECTED ADDRESS for the whole website.

// //       const savedAddressId = localStorage.getItem("selectedAddressId");

// //       let selected = null;

// //       if (savedAddressId) {
// //         selected = addresses.find(
// //           (address) => String(address.id) === String(savedAddressId),
// //         );
// //       }

// //       if (!selected) {
// //         selected = addresses.find((address) => address.selected === true);
// //       }

// //       if (!selected) {
// //         selected = addresses[0];
// //       }

// //       localStorage.setItem("selectedAddressId", String(selected.id));

// //       setSelectedAddress(selected);

// //       const userPincode = String(selected?.pincode || "")
// //         .trim()

// //         .replace(/\s/g, "");

// //       if (!userPincode) {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Pincode is missing from this address.");

// //         return;
// //       } // Check the selected address pincode against db.json
// //       // through the /deliverySettings endpoint.

// //       const deliveryResponse = await API.get("/deliverySettings");

// //       const settings = deliveryResponse.data;

// //       let rawPincodes = "";

// //       let matchedZone = null;

// //       if (Array.isArray(settings)) {
// //         rawPincodes = settings.flatMap(
// //           (item) =>
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [],
// //         );

// //         matchedZone = settings.find((item) => {
// //           const zonePincodes =
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [];

// //           const zoneList = (
// //             Array.isArray(zonePincodes)
// //               ? zonePincodes
// //               : String(zonePincodes).split(",")
// //           )

// //             .flatMap((value) => String(value).split(","))

// //             .map((pin) => pin.trim().replace(/\s/g, ""))

// //             .filter(Boolean);

// //           return zoneList.includes(userPincode);
// //         });
// //       } else if (typeof settings === "string") {
// //         rawPincodes = settings;
// //       } else {
// //         rawPincodes =
// //           settings?.deliveryPincodes ||
// //           settings?.pincodes ||
// //           settings?.allowedPincodes ||
// //           settings?.pincode ||
// //           [];
// //       }

// //       const allowedPincodes = (
// //         Array.isArray(rawPincodes)
// //           ? rawPincodes
// //           : String(rawPincodes).split(",")
// //       )

// //         .flatMap((value) => String(value).split(","))

// //         .map((pin) => pin.trim().replace(/\s/g, ""))

// //         .filter(Boolean);

// //       const matched = allowedPincodes.includes(userPincode);

// //       if (matched) {
// //         const days = Number(
// //           matchedZone?.deliveryDays ?? settings?.deliveryDays ?? 5,
// //         );

// //         const charge = Number(
// //           matchedZone?.deliveryCharge ?? settings?.deliveryCharge ?? 0,
// //         );

// //         setDeliveryAvailable(true);

// //         setDeliveryDays(days);

// //         setDeliveryCharge(charge);

// //         setDeliveryMessage("Delivery available");
// //       } else {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage(
// //           `Delivery is currently not available to pincode ${userPincode}.`,
// //         );
// //       }
// //     } catch (error) {
// //       console.log("Address/delivery error:", error);

// //       setDeliveryAvailable(false);

// //       setDeliveryDays(0);

// //       setDeliveryCharge(0);

// //       setDeliveryMessage(
// //         "Unable to check delivery availability. Please try again.",
// //       );
// //     } finally {
// //       setDeliveryLoading(false);
// //     }
// //   }; // =========================================================
// //   // INITIAL ADDRESS LOAD
// //   // =========================================================

// //   useEffect(() => {
// //     loadSelectedAddress();
// //   }, []); // =========================================================
// //   // RELOAD AFTER ADDRESS CHANGE
// //   // =========================================================

// //   useEffect(() => {
// //     const handleAddressUpdated = () => {
// //       loadSelectedAddress();
// //     };

// //     window.addEventListener("addressUpdated", handleAddressUpdated);

// //     return () => {
// //       window.removeEventListener("addressUpdated", handleAddressUpdated);
// //     };
// //   }, []); // =========================================================
// //   // PRODUCT IMAGES
// //   // =========================================================

// //   const productImages = useMemo(() => {
// //     if (!product) {
// //       return [];
// //     }

// //     let images = [];

// //     if (Array.isArray(product.c_imgs)) {
// //       images.push(...product.c_imgs);
// //     }

// //     if (product.c_img) {
// //       images.unshift(product.c_img);
// //     }

// //     images = images

// //       .filter(Boolean)

// //       .map((image) => String(image).trim())

// //       .filter(Boolean);

// //     images = [...new Set(images)];

// //     if (images.length === 0) {
// //       images.push("https://via.placeholder.com/600x600?text=No+Image");
// //     }

// //     return images;
// //   }, [product]); // =========================================================
// //   // RESET IMAGE
// //   // =========================================================

// //   useEffect(() => {
// //     setActiveImage(0);
// //     setGalleryImageIndex(0);
// //   }, [productImages.length]);

// //   // =========================================================
// //   // IMAGE GALLERY KEYBOARD CONTROLS
// //   // Left / Right = previous / next image
// //   // Escape = close full-screen viewer
// //   // Works for both logged-in and logged-out users
// //   // =========================================================

// //   useEffect(() => {
// //     if (productImages.length === 0) return;

// //     const handleGalleryKeyDown = (event) => {
// //       const tag = event.target?.tagName?.toLowerCase();
// //       if (
// //         tag === "input" ||
// //         tag === "textarea" ||
// //         event.target?.isContentEditable
// //       ) {
// //         return;
// //       }

// //       if (event.key === "ArrowLeft") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === 0 ? productImages.length - 1 : current - 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "ArrowRight") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === productImages.length - 1 ? 0 : current + 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "Escape" && showImageModal) {
// //         event.preventDefault();
// //         setShowImageModal(false);
// //       }
// //     };

// //     window.addEventListener("keydown", handleGalleryKeyDown);
// //     return () => window.removeEventListener("keydown", handleGalleryKeyDown);
// //   }, [productImages.length, showImageModal]);

// //   // =========================================================
// //   //
// //   // =========================================================

// //   const currentPrice = Number(product?.c_price || 0);

// //   const discountPercent = 20;

// //   const originalPrice =
// //     currentPrice > 0
// //       ? Math.round(currentPrice / (1 - discountPercent / 100))
// //       : 0;

// //   const ratingValue = Number(product?.c_rating || 4.5);
// //   const reviewCount = Number(product?.c_reviews || 120);
// //   const isHighlyRated = ratingValue >= 4.5;

// //   // Treat explicit stock/availability fields as authoritative when present.
// //   // If the product has no stock field, the fact that it loaded is used as availability.
// //   const stockValue = product?.c_stock ?? product?.stock ?? product?.quantity;
// //   const explicitAvailability =
// //     product?.c_available ??
// //     product?.available ??
// //     product?.isAvailable ??
// //     product?.inStock ??
// //     product?.c_inStock;

// //   const isProductAvailable =
// //     explicitAvailability !== undefined
// //       ? String(explicitAvailability).toLowerCase() !== "false" &&
// //         String(explicitAvailability).toLowerCase() !== "0" &&
// //         String(explicitAvailability).toLowerCase() !== "no"
// //       : stockValue !== undefined
// //         ? Number(stockValue) > 0
// //         : Boolean(product);

// //   const stockLabel =
// //     stockValue !== undefined && Number(stockValue) > 0
// //       ? `Only ${Number(stockValue).toLocaleString("en-IN")} left`
// //       : isProductAvailable
// //         ? "In stock"
// //         : "Out of stock";
// //   // =========================================================
// //   // DELIVERY DATE
// //   // =========================================================

// //   const getDeliveryDate = () => {
// //     const date = new Date();

// //     date.setDate(date.getDate() + Number(deliveryDays || 5));

// //     return date.toLocaleDateString("en-IN", {
// //       weekday: "short",

// //       day: "2-digit",

// //       month: "short",
// //     });
// //   }; // =========================================================
// //   // ADD TO CART
// //   // =========================================================

// //   const handleAddToCart = async () => {
// //     // Nothing is added when the product page opens.
// //     // Cart changes happen only when this function is called by the
// //     // Add to Cart button.
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return false;
// //     }

// //     if (!product) {
// //       toast.error("Product is not available");
// //       return false;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return false;
// //     }

// //     try {
// //       // Use the single CartContext implementation used by the Cart page.
// //       // This adds the product to /cart only because this button was clicked.
// //       await addToCart(product);

// //       setAddedToCart(true);
// //       window.dispatchEvent(new Event("cartUpdated"));

// //       toast.success("Product added to cart 🛒");
// //       return true;
// //     } catch (error) {
// //       console.error("Add to cart error:", error);

// //       if (error?.message === "LOGIN_REQUIRED") {
// //         toast.error("Please login to your account first");
// //       } else if (error?.response?.status === 404) {
// //         toast.error(
// //           "Cart not found. Please make sure JSON Server is running on port 3000.",
// //         );
// //       } else {
// //         toast.error("Unable to add to cart");
// //       }

// //       return false;
// //     }
// //   };

// //   // BUY NOW
// //   // =========================================================

// //   const handleBuyNow = async () => {
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!product) {
// //       return;
// //     }

// //     if (!selectedAddress) {
// //       toast.error("Please add a delivery address");
// //       navigate("/saved-address", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return;
// //     }

// //     // IMPORTANT:
// //     // Buy Now is a separate checkout flow.
// //     // It does NOT add/increase this product in the normal cart.
// //     const buyNowItem = {
// //       id: `buy-now-${String(product.id || product.productId)}`,
// //       userId: String(user.id || user.email || user.username || ""),
// //       productId: String(product.productId || product.id),
// //       c_name: product.c_name,
// //       c_shop: product.c_shop || "Abhira & Aura",
// //       c_collection: product.c_collection || "",
// //       c_price: Number(product.c_price || 0),
// //       c_mrp: Number(product.c_mrp || originalPrice),
// //       c_discount: `${discountPercent}% off`,
// //       c_img: product.c_img || "",
// //       c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //       c_deliveryDays: Number(deliveryDays || 5),
// //       c_deliveryCharge: Number(deliveryCharge || 0),
// //       c_returnDays: Number(product.c_returnDays || 10),
// //       c_rating: Number(product.c_rating || 4.5),
// //       c_reviews: Number(product.c_reviews || 120),
// //       qty: 1,
// //     };

// //     navigate("/checkout", {
// //       state: {
// //         buyNowItem,
// //         returnTo: location.pathname,
// //       },
// //     });
// //   };

// //   // WISHLIST
// //   // =========================================================

// //   const handleWishlist = async () => {
// //     if (!product) {
// //       return;
// //     }

// //     if (!user) {
// //       toast.error("Please login to use wishlist");
// //       navigate("/login", {
// //         state: { returnTo: location.pathname },
// //       });
// //       return;
// //     }

// //     try {
// //       const response = await API.get("/saveLater");
// //       const saved = Array.isArray(response.data) ? response.data : [];

// //       const userId = String(user.id || user.email || user.username || "");
// //       const productId = String(product.productId || product.id);

// //       // Only records explicitly marked as wishlist belong here.
// //       const wishlistItem = saved.find(
// //         (item) =>
// //           item.type === "wishlist" &&
// //           String(item.productId) === productId &&
// //           String(item.userId || "") === userId,
// //       );

// //       if (wishlistItem) {
// //         await API.delete(`/saveLater/${wishlistItem.id}`);

// //         setWishlist(false);
// //         window.dispatchEvent(new Event("wishlistUpdated"));
// //         toast.success("Removed from wishlist");
// //         return;
// //       }

// //       // Migrate an older record that was incorrectly stored in
// //       // saveLater without a type. This keeps it out of Saved for Later.
// //       const oldRecord = saved.find(
// //         (item) =>
// //           !item.type &&
// //           String(item.productId) === productId &&
// //           (!item.userId || String(item.userId) === userId),
// //       );

// //       if (oldRecord) {
// //         await API.patch(`/saveLater/${oldRecord.id}`, {
// //           type: "wishlist",
// //           userId,
// //           createdAt: oldRecord.createdAt || new Date().toISOString(),
// //         });
// //       } else {
// //         await API.post("/saveLater", {
// //           id: Date.now().toString(),
// //           type: "wishlist",
// //           userId,
// //           productId,
// //           c_name: product.c_name,
// //           c_shop: product.c_shop || "Abhira & Aura",
// //           c_collection: product.c_collection || "",
// //           c_price: Number(product.c_price || 0),
// //           c_mrp: Number(product.c_mrp || product.c_price || 0),
// //           c_discount: product.c_discount || "",
// //           c_img: product.c_img || "",
// //           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //           qty: 1,
// //           createdAt: new Date().toISOString(),
// //         });
// //       }

// //       setWishlist(true);
// //       window.dispatchEvent(new Event("wishlistUpdated"));
// //       window.dispatchEvent(new Event("cartUpdated"));
// //       toast.success("Added to wishlist ❤️");
// //     } catch (error) {
// //       console.log("Wishlist error:", error);
// //       toast.error("Unable to update wishlist");
// //     }
// //   };

// //   // =========================================================
// //   // CHECK WISHLIST
// //   // =========================================================

// //   useEffect(() => {
// //     const checkWishlist = async () => {
// //       if (!product || !user) {
// //         setWishlist(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/saveLater");
// //         const items = Array.isArray(response.data) ? response.data : [];

// //         const userId = String(user.id || user.email || user.username || "");
// //         const productId = String(product.productId || product.id);

// //         const exists = items.some(
// //           (item) =>
// //             item.type === "wishlist" &&
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setWishlist(exists);
// //       } catch (error) {
// //         console.log("Wishlist check error:", error);
// //         setWishlist(false);
// //       }
// //     };

// //     checkWishlist();
// //   }, [product, user]);

// //   // =========================================================
// //   // SHARE
// //   // =========================================================

// //   const handleShare = async () => {
// //     try {
// //       if (navigator.share) {
// //         await navigator.share({
// //           title: product.c_name,

// //           text: `Check out ${product.c_name} on Abhira & Aura`,

// //           url: window.location.href,
// //         });
// //       } else {
// //         await navigator.clipboard.writeText(window.location.href);

// //         toast.success("Product link copied");
// //       }
// //     } catch (error) {
// //       console.log("Share cancelled");
// //     }
// //   }; // =========================================================
// //   // CHANGE ADDRESS
// //   // =========================================================

// //   const handleChangeAddress = () => {
// //     navigate("/saved-address", {
// //       state: {
// //         returnTo: location.pathname,
// //       },
// //     });
// //   }; // =========================================================
// //   // CHECK WHETHER PRODUCT IS ALREADY IN CART
// //   // =========================================================

// //   useEffect(() => {
// //     const checkCartStatus = async () => {
// //       if (!product || !user) {
// //         setAddedToCart(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/cart");
// //         const cart = Array.isArray(response.data) ? response.data : [];

// //         const productId = String(product.productId || product.id);
// //         const userId = String(user.id || user.email || user.username || "");

// //         const exists = cart.some(
// //           (item) =>
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setAddedToCart(exists);
// //       } catch (error) {
// //         console.log("Cart status error:", error);
// //         setAddedToCart(false);
// //       }
// //     };

// //     checkCartStatus();
// //   }, [product, user]);

// //   useEffect(() => {
// //     const handleCartUpdated = () => {
// //       const checkCart = async () => {
// //         if (!product || !user) {
// //           setAddedToCart(false);
// //           return;
// //         }

// //         try {
// //           const response = await API.get("/cart");
// //           const cart = Array.isArray(response.data) ? response.data : [];

// //           const productId = String(product.productId || product.id);
// //           const userId = String(user.id || user.email || user.username || "");

// //           setAddedToCart(
// //             cart.some(
// //               (item) =>
// //                 String(item.productId) === productId &&
// //                 String(item.userId || "") === userId,
// //             ),
// //           );
// //         } catch (error) {
// //           console.log("Cart status update error:", error);
// //           setAddedToCart(false);
// //         }
// //       };

// //       checkCart();
// //     };

// //     window.addEventListener("cartUpdated", handleCartUpdated);

// //     return () => {
// //       window.removeEventListener("cartUpdated", handleCartUpdated);
// //     };
// //   }, [product, user]);

// //   // LOADING
// //   // =========================================================
// //   // =========================================================
// //   // LOADING / PAGE
// //   // =========================================================

// //   if (loading && !product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center">
// //                                {" "}
// //         <div className="text-center">
// //                                        {" "}
// //           <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
// //                                        {" "}
// //           <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
// //                                     Loading product...                    {" "}
// //           </p>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   if (!product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center px-4">
// //                                {" "}
// //         <div className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] p-8 text-center shadow-sm max-w-md w-full">
// //                              {" "}
// //           <p className="text-lg font-semibold">Product not found</p>
// //                            {" "}
// //           <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
// //                                     The product you are looking for is not
// //             available.                                {" "}
// //           </p>
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => navigate("/designs")}
// //             className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
// //           >
// //                                     Go Back                    {" "}
// //           </button>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-[#fff8f7] dark:bg-[#0f172a] text-gray-900 dark:text-white">
// //                        {" "}
// //       <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-3 sm:py-5">
// //                                {" "}
// //         <div className="mb-3">
// //           <Link
// //             to="/designs"
// //             className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
// //           >
// //             ← Back to designs
// //           </Link>
// //         </div>
// //         <nav
// //           aria-label="Breadcrumb"
// //           className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm mb-4 text-gray-500 dark:text-gray-400"
// //         >
// //           <Link
// //             to="/"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Home
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to="/designs"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Designs
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to={`/designs?category=${encodeURIComponent(
// //               product.c_category || "Artificial Jewellery",
// //             )}`}
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             {product.c_category || "Artificial Jewellery"}
// //           </Link>
// //           <span>/</span>
// //           <span className="font-semibold text-gray-700 dark:text-gray-200 truncate max-w-[260px]">
// //             {product.c_name}
// //           </span>
// //         </nav>
// //                                {" "}
// //         {/* =====================================================

// //             PRODUCT TOP SECTION

// //             ===================================================== */}
// //                                {" "}
// //         <div className="bg-white/95 dark:bg-[#172033] border border-[#f0e2e2] dark:border-[#33476b] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(180,120,120,0.08)]">
// //                                        {" "}
// //           <div className="grid grid-cols-1 lg:grid-cols-[54%_46%]">
// //                                                {" "}
// //             {/* =================================================
// //               IMAGE SECTION
// //               - Large active image
// //               - Clicking a thumbnail changes the large image
// //               - Clicking the large image opens full-screen viewer
// //               - Left / Right keyboard keys change photos
// //               ================================================= */}
// //             <div className="p-3 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#f0e2e2] dark:border-[#33476b]">
// //               <div className="lg:flex lg:gap-4">
// //                 {/* Vertical thumbnails on desktop */}
// //                 {productImages.length > 1 && (
// //                   <div className="hidden lg:flex w-[72px] shrink-0 flex-col items-center gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === 0 ? productImages.length - 1 : prev - 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Previous product image"
// //                     >
// //                       <FaChevronUp className="mx-auto text-xs" />
// //                     </button>

// //                     <div className="w-full flex flex-col gap-2">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-desktop-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`relative w-full h-[62px] rounded-xl overflow-hidden bg-white dark:bg-[#111827] border-2 transition-all ${
// //                             activeImage === index
// //                               ? "border-[#ef3156] ring-2 ring-[#ef3156]/20"
// //                               : "border-gray-200 dark:border-[#33476b] hover:border-[#f39aaa]"
// //                           }`}
// //                           aria-label={`View product image ${index + 1}`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                             draggable="false"
// //                             onError={(event) => {
// //                               event.currentTarget.onerror = null;
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/300x300/f8f8f8/6b7280?text=No+Image";
// //                             }}
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>

// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === productImages.length - 1 ? 0 : prev + 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Next product image"
// //                     >
// //                       <FaChevronDown className="mx-auto text-xs" />
// //                     </button>
// //                   </div>
// //                 )}

// //                 <div className="relative flex-1 min-w-0">
// //                   {/* Image actions */}
// //                   <div className="absolute top-3 right-3 z-20 flex gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={handleWishlist}
// //                       title={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       aria-label={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       className={`w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center hover:scale-105 transition ${
// //                         wishlist
// //                           ? "text-[#ef3156]"
// //                           : "text-gray-700 dark:text-gray-200 hover:text-[#ef3156]"
// //                       }`}
// //                     >
// //                       <FaHeart className={wishlist ? "fill-current" : ""} />
// //                     </button>

// //                     <button
// //                       type="button"
// //                       onClick={handleShare}
// //                       title="Share product"
// //                       aria-label="Share product"
// //                       className="w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-blue-600 transition hover:scale-105"
// //                     >
// //                       <FaShareAlt />
// //                     </button>
// //                   </div>

// //                   {/* Discount badge */}
// //                   {discountPercent > 0 && (
// //                     <span className="absolute left-3 top-3 z-10 rounded-lg bg-[#ef3156] px-3 py-1.5 text-xs sm:text-sm font-extrabold text-white shadow-md">
// //                       {discountPercent}% OFF
// //                     </span>
// //                   )}

// //                   {/* Main image */}
// //                   <button
// //                     type="button"
// //                     onClick={() => {
// //                       setGalleryImageIndex(activeImage);
// //                       setShowImageModal(true);
// //                     }}
// //                     className="group relative w-full h-[330px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#f8efed] dark:bg-[#17233a] border border-[#eadbdb] dark:border-[#33476b] overflow-hidden flex items-center justify-center cursor-zoom-in shadow-sm"
// //                   >
// //                     <img
// //                       src={productImages[activeImage] || productImages[0]}
// //                       alt={`${product.c_name} - image ${activeImage + 1}`}
// //                       className="w-full h-full object-cover object-center"
// //                       draggable="false"
// //                       onError={(event) => {
// //                         event.currentTarget.onerror = null;
// //                         event.currentTarget.src =
// //                           "https://placehold.co/1000x1000/f8f8f8/6b7280?text=No+Image";
// //                       }}
// //                     />

// //                     <span className="absolute bottom-4 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
// //                       {activeImage + 1} / {productImages.length}
// //                     </span>

// //                     {productImages.length > 1 && (
// //                       <>
// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === 0 ? productImages.length - 1 : prev - 1,
// //                             );
// //                           }}
// //                           className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ‹
// //                         </span>

// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === productImages.length - 1 ? 0 : prev + 1,
// //                             );
// //                           }}
// //                           className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ›
// //                         </span>
// //                       </>
// //                     )}
// //                   </button>

// //                   {/* Mobile thumbnails */}
// //                   {productImages.length > 1 && (
// //                     <div className="mt-3 flex lg:hidden gap-2 overflow-x-auto pb-1">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-mobile-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`w-16 h-16 shrink-0 rounded-lg overflow-hidden border-2 ${
// //                             activeImage === index
// //                               ? "border-[#ef3156]"
// //                               : "border-gray-200 dark:border-[#33476b]"
// //                           }`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //             {/* =================================================

// //                 PRODUCT INFORMATION

// //                 ================================================= */}
// //                                                {" "}
// //             <div className="relative p-4 sm:p-6 lg:p-6">
// //                                                        {" "}
// //               <div className="pr-24 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
// //                                                 {product.c_shop || "Abhira & Aura"}
// //                                                 <span className="mx-2">•</span>
// //                                              {" "}
// //                 <span className="text-emerald-600 font-semibold">
// //                                                       Verified Seller
// //                                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <h1 className="mt-2 text-lg sm:text-xl font-semibold leading-6">
// //                                                 {product.c_name}
// //                            {" "}
// //               </h1>
// //                                                        {" "}
// //               <div className="mt-3 flex items-center gap-2">
// //                                                                {" "}
// //                 <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-2 py-1 text-sm font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                    {" "}
// //                   <FaStar className="text-[11px]" />
// //                                        {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-sm text-gray-500 dark:text-gray-400">
// //                                                       {product.c_reviews || 120}{" "}
// //                   Ratings & Reviews
// //                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="mt-5">
// //                 <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
// //                   <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
// //                     ₹{currentPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="text-base sm:text-lg text-gray-500 dark:text-gray-400 line-through">
// //                     ₹{originalPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-bold">
// //                     {discountPercent}% OFF
// //                   </span>
// //                 </div>

// //                 <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 font-bold text-emerald-600 dark:text-emerald-400">
// //                     <FaCheckCircle />
// //                     Price checked
// //                   </span>
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1.5 font-bold text-blue-600 dark:text-blue-400">
// //                     <FaClock />
// //                     Delivery estimate shown below
// //                   </span>
// //                 </div>

// //                 <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
// //                   Inclusive of all applicable taxes
// //                 </p>
// //               </div>
// //               {/* =================================================

// //                   DELIVERY

// //                   ================================================= */}
// //                                                        {" "}
// //               <div className="mt-6">
// //                                                                {" "}
// //                 <h2 className="text-lg font-semibold mb-3">Delivery details</h2>
// //                                                                {" "}
// //                 {selectedAddress ? (
// //                   <div className="rounded-xl overflow-hidden border border-[#eadcdc] dark:border-[#33476b] shadow-sm bg-white dark:bg-[#111827]">
// //                                                                                {" "}
// //                     <div className="flex items-center gap-3 px-3 py-3 bg-blue-50/80 dark:bg-blue-500/10">
// //
// //                              {" "}
// //                       <FaMapMarkerAlt className="text-blue-600 shrink-0" />
// //
// //                        {" "}
// //                       <p className="text-sm flex-1 min-w-0 truncate">
// //
// //                                        {" "}
// //                         {selectedAddress.fullAddress ||
// //                           [
// //                             selectedAddress.houseNo,

// //                             selectedAddress.area,

// //                             selectedAddress.street,

// //                             selectedAddress.city,

// //                             selectedAddress.state,

// //                             selectedAddress.pincode,
// //                           ]

// //                             .filter(Boolean)

// //                             .join(", ")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                              {" "}
// //                       <button
// //                         type="button"
// //                         onClick={handleChangeAddress}
// //                         className="text-blue-600 dark:text-blue-400 font-bold text-sm whitespace-nowrap hover:underline"
// //                       >
// //                                                                         Change
// //
// //                                  {" "}
// //                       </button>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div
// //                       className={`flex items-center justify-between gap-3 px-3 py-2.5 border-t ${
// //                         isProductAvailable
// //                           ? "bg-emerald-50/70 dark:bg-emerald-500/10"
// //                           : "bg-red-50/70 dark:bg-red-500/10"
// //                       }`}
// //                     >
// //                       <div className="flex items-center gap-2 min-w-0">
// //                         <span
// //                           className={`h-2.5 w-2.5 rounded-full shrink-0 ${
// //                             isProductAvailable ? "bg-emerald-500" : "bg-red-500"
// //                           }`}
// //                         />
// //                         <span
// //                           className={`text-sm font-bold ${
// //                             isProductAvailable
// //                               ? "text-emerald-700 dark:text-emerald-400"
// //                               : "text-red-700 dark:text-red-400"
// //                           }`}
// //                         >
// //                           Product{" "}
// //                           {isProductAvailable ? "available" : "unavailable"}
// //                         </span>
// //                       </div>
// //                       <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
// //                         {stockLabel}
// //                       </span>
// //                     </div>
// //                     {deliveryLoading ? (
// //                       <div className="px-3 py-3 text-sm text-gray-500">
// //                                                                         Checking
// //                         delivery                         availability...
// //                                                            {" "}
// //                       </div>
// //                     ) : deliveryAvailable ? (
// //                       <>
// //
// //                                        {" "}
// //                         <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaTruck className="text-gray-600" />
// //
// //                                {" "}
// //                           <strong className="text-sm">
// //
// //                                 Delivery by                            {" "}
// //                             {getDeliveryDate()}
// //                                              {" "}
// //                           </strong>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                        {" "}
// //                         <div className="flex items-start gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaStore className="text-gray-600 mt-1" />
// //
// //                                      {" "}
// //                           <div>
// //
// //                                                            {" "}
// //                             <p className="text-sm font-medium">
// //
// //                                         Fulfilled by
// //                                 {product.c_shop || "Abhira & Aura"}
// //
// //                                                  {" "}
// //                             </p>
// //
// //                                                            {" "}
// //                             <p className="text-xs text-gray-500 mt-0.5">
// //
// //                                         Secure packaging and
// //                                         delivery
// //                                                      {" "}
// //                             </p>
// //
// //                                                        {" "}
// //                           </div>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                    {" "}
// //                       </>
// //                     ) : (
// //                       <div className="px-3 py-3 border-t border-red-200 bg-red-50 dark:bg-red-500/10">
// //
// //                                        {" "}
// //                         <p className="text-sm font-semibold text-red-600">
// //
// //                           Delivery not available
// //                                                                    {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <p className="text-xs text-red-500 mt-1">
// //                                                                              {" "}
// //                           {deliveryMessage}
// //                                                              {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <button
// //                           type="button"
// //                           onClick={handleChangeAddress}
// //                           className="mt-2 text-blue-600 font-semibold text-sm"
// //                         >
// //
// //                           Change Address
// //                                                            {" "}
// //                         </button>
// //
// //                                    {" "}
// //                       </div>
// //                     )}
// //                                                                            {" "}
// //                   </div>
// //                 ) : (
// //                   <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-500/10 p-3">
// //                                                                                {" "}
// //                     <p className="text-sm font-semibold text-red-600">
// //                                                                   No delivery
// //                       address
// //                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <button
// //                       type="button"
// //                       onClick={handleChangeAddress}
// //                       className="mt-2 text-blue-600 font-semibold text-sm"
// //                     >
// //                                                                   Add address
// //                                                            {" "}
// //                     </button>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               {/* =================================================

// //                   CART / BUY BUTTONS

// //                   ================================================= */}
// //                                                        {" "}
// //               {!isAdmin && (
// //                 <div className="grid grid-cols-2 gap-2 mt-5">
// //                   <button
// //                     type="button"
// //                     onClick={
// //                       addedToCart && user
// //                         ? () => navigate("/cart")
// //                         : handleAddToCart
// //                     }
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? addedToCart && user
// //                           ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
// //                           : "border-gray-300 dark:border-[#4a5f82] bg-white dark:bg-[#263653] hover:bg-gray-50 dark:hover:bg-[#30415f]"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200"
// //                     }`}
// //                   >
// //                     <FaShoppingCart />
// //                     {!isProductAvailable
// //                       ? "Out of Stock"
// //                       : user && addedToCart
// //                         ? "Go to cart"
// //                         : "Add to Cart"}
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={handleBuyNow}
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed"
// //                     }`}
// //                   >
// //                     <FaBolt />
// //                     {isProductAvailable
// //                       ? `Buy at ₹ ${currentPrice.toLocaleString("en-IN")}`
// //                       : "Currently unavailable"}
// //                   </button>
// //                 </div>
// //               )}
// //                                                    {" "}
// //             </div>
// //                                            {" "}
// //           </div>
// //                                    {" "}
// //         </div>
// //                                 {/* Mobile quick-buy bar */}
// //         {/* =====================================================

// //             HIGHLIGHTS

// //             ===================================================== */}
// //                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden transition-colors duration-200">
// //                    {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowHighlights(!showHighlights)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition-colors"
// //           >
// //                        {" "}
// //             <div>
// //                            {" "}
// //               <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
// //                                 Highlights              {" "}
// //               </h2>
// //                            {" "}
// //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //                                 Important product information              {" "}
// //               </p>
// //                          {" "}
// //             </div>
// //                        {" "}
// //             <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-gray-700 dark:text-gray-200">
// //                            {" "}
// //               {showHighlights ? <FaChevronUp /> : <FaChevronDown />}
// //                {" "}
// //             </span>
// //                      {" "}
// //           </button>
// //                    {" "}
// //           {showHighlights && (
// //             <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-blue-50 dark:bg-[#172b4d] border border-blue-100 dark:border-blue-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaTruck className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Fast Delivery                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Delivery based on your pincode.
// //                      {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-green-50 dark:bg-[#143326] border border-green-100 dark:border-green-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaUndo className="text-green-600 dark:text-green-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Easy Returns                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     {product.c_returnDays || 10}-day return
// //                   option.                {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-red-50 dark:bg-[#3a2026] border border-red-100 dark:border-red-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaHeart className="text-red-500 dark:text-red-400 text-lg" />
// //                              {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Wishlist                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Save this design for later.
// //                    {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-gray-100 dark:bg-[#202b3d] border border-gray-200 dark:border-gray-700 transition-colors duration-200">
// //                                {" "}
// //                 <FaShieldAlt className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Secure Shopping                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Safe and simple shopping experience.
// //                          {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                          {" "}
// //             </div>
// //           )}
// //                  {" "}
// //         </div>
// //                {" "}
// //         {/* =====================================================

// //             ALL DETAILS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowAllDetails(!showAllDetails)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-lg font-semibold">All details</h2>
// //                                        {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                                        {" "}
// //               {showAllDetails ? <FaChevronUp /> : <FaChevronDown />}
// //                                        {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showAllDetails && (
// //             <div className="px-5 pb-5">
// //                                                        {" "}
// //               <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-[#33476b] pb-3">
// //                                                                {" "}
// //                 {["Specifications", "Description", "Manufacturer info"].map(
// //                   (tab) => (
// //                     <button
// //                       key={tab}
// //                       type="button"
// //                       onClick={() => setActiveDetailTab(tab)}
// //                       className={`px-3 py-2 rounded-lg text-sm border transition ${
// //                         activeDetailTab === tab
// //                           ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white font-semibold"
// //                           : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-[#1f2e45] dark:text-gray-300 dark:border-[#33476b]"
// //                       }`}
// //                     >
// //                                                                   {tab}
// //                                                    {" "}
// //                     </button>
// //                   ),
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="pt-5">
// //                                                                {" "}
// //                 {activeDetailTab === "Specifications" && (
// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Product Name</p>
// //
// //                         <p className="mt-1 font-semibold">{product.c_name}</p>
// //
// //                        {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Shop</p>
// //
// //                        {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_shop || "Abhira & Aura"}
// //                                                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Collection</p>
// //                                                                                {" "}
// //                       <p className="mt-1 font-semibold">
// //
// //                                         {product.c_collection || "recently"}
// //
// //                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Price</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                         ₹
// //                                           {currentPrice.toLocaleString("en-IN")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Rating</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_rating || 4.5} ★
// //                                                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Reviews</p>
// //
// //                            {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_reviews || 120}
// //                                                              {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Description" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
// //
// //                              {" "}
// //                       {product.c_description ||
// //                         product.description ||
// //                         "This product is available from the selected seller. Product details and specifications are shown above."}
// //
// //                          {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Manufacturer info" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-xs text-gray-500">
// //                                                                   Manufacturer /
// //                       Seller
// //                                {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-1 font-semibold">
// //
// //                              {" "}
// //                       {product.c_manufacturer ||
// //                         product.manufacturer ||
// //                         product.c_shop ||
// //                         "Abhira & Aura"}
// //
// //                          {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-3 text-sm text-gray-500">
// //                                                                   Seller
// //                       information provided by the                       product
// //                       database.                                        {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================

// //             RATINGS & REVIEWS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 mb-28 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowReviews(!showReviews)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-xl sm:text-2xl font-bold">
// //                                                 Ratings and reviews
// //                                {" "}
// //               </h2>
// //                                                    {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                          {" "}
// //               {showReviews ? <FaChevronUp /> : <FaChevronDown />}
// //                                    {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showReviews && (
// //             <div className="px-5 pb-6">
// //                                           {/* Rating summary */}
// //                          {" "}
// //               <div className="flex flex-wrap items-center gap-3">
// //                                                                {" "}
// //                 <span className="text-2xl sm:text-3xl font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-green-600 text-xl">★</span>               {" "}
// //                                {" "}
// //                 <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-medium">
// //                                                       Very Good                {" "}
// //                                  {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
// //                                                 based on{" "}
// //                 {product.c_reviews || 120} ratings by ✓                 Verified
// //                 Buyers                            {" "}
// //               </p>
// //                                           {/* Rating tags */}
// //                      {" "}
// //               <div className="flex flex-wrap gap-2 mt-5">
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Design&nbsp;
// //                       <strong>{product.c_rating || 4.4} ★</strong>
// //                                                      {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Value for Money&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.2} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Material Quality&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.4} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Durability&nbsp;
// //                           <strong>{product.c_rating || 4.4} ★</strong>
// //                                                          {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                          {" "}
// //               {/* Review cards - horizontally scrollable */}
// //                                    {" "}
// //               <div className="relative mt-5">
// //                                                                {" "}
// //                 <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin snap-x snap-mandatory">
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               3
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Nice</strong>
// //                                                        {" "}
// //                       </div>
// //
// //                              {" "}
// //                       <span className="text-sm text-gray-500">
// //                                                                         4 months
// //                         ago
// //                                        {" "}
// //                       </span>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Chen Long</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Customer
// //                       review for this product.
// //                                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               5
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Simply awesome</strong>
// //                                                                  {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   First time
// //                       using this product and                       happy with
// //                       the design.                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               4
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Good quality</strong>
// //                                                                {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Good product
// //                       quality and attractive                       finish.
// //                                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                    {" "}
// //                 </div>
// //                                                                {" "}
// //                 <div className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#263653] shadow-lg border border-gray-200 dark:border-[#33476b] items-center justify-center text-2xl">
// //                                                       ›
// //                          {" "}
// //                 </div>
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================

// //             QUESTIONS & ANSWERS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mb-10 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-xl sm:text-2xl font-bold">
// //                                                 Questions and Answers
// //                                  {" "}
// //               </h2>
// //                                                        {" "}
// //               <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
// //                                                 No questions and answers
// //                 available                                            {" "}
// //               </p>
// //                                                    {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                           <FaChevronDown />
// //                {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //
// //       {/* =================================================
// //           FULL-SCREEN IMAGE GALLERY
// //           - Image uses the whole available viewport
// //           - No small centered gallery card
// //           - Left / Right keyboard arrows change photos
// //           - Escape closes the gallery
// //           ================================================= */}
// //       {showImageModal && productImages.length > 0 && (
// //         <div
// //           className="fixed inset-0 z-[999] bg-black flex flex-col overflow-hidden"
// //           role="dialog"
// //           aria-modal="true"
// //           aria-label="Product image gallery"
// //           onClick={() => setShowImageModal(false)}
// //         >
// //           {/* Top bar */}
// //           <div
// //             className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-gradient-to-b from-black/75 to-transparent"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <div className="min-w-0 text-white drop-shadow-lg">
// //               <h3 className="text-base sm:text-lg font-bold truncate">
// //                 {product.c_name}
// //               </h3>
// //               <p className="text-xs sm:text-sm text-white/75">
// //                 Photo {galleryImageIndex + 1} of {productImages.length}
// //                 <span className="hidden sm:inline"> · Use ← → to change</span>
// //               </p>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={() => setShowImageModal(false)}
// //               className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center text-3xl leading-none shadow-xl transition-transform hover:scale-105"
// //               aria-label="Close image gallery"
// //             >
// //               ×
// //             </button>
// //           </div>

// //           {/* Main full-screen photo */}
// //           <div
// //             className="flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-10 lg:px-16 pt-16 pb-28"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <img
// //               src={productImages[galleryImageIndex] || productImages[0]}
// //               alt={`${product.c_name} - image ${galleryImageIndex + 1}`}
// //               className="block max-w-[88vw] sm:max-w-[78vw] lg:max-w-[70vw] max-h-[62vh] sm:max-h-[68vh] lg:max-h-[70vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
// //               draggable="false"
// //               onError={(event) => {
// //                 event.currentTarget.onerror = null;
// //                 event.currentTarget.src =
// //                   "https://placehold.co/1600x1200/111827/ffffff?text=No+Image";
// //               }}
// //             />

// //             {/* Previous */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === 0 ? productImages.length - 1 : current - 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Previous photo"
// //               >
// //                 ‹
// //               </button>
// //             )}

// //             {/* Next */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === productImages.length - 1 ? 0 : current + 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Next photo"
// //               >
// //                 ›
// //               </button>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //       {!isAdmin && (
// //         <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#f0d7db] dark:border-[#33476b] bg-white/95 dark:bg-[#111827]/95 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.10)]">
// //           <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-2.5">
// //             <div className="flex items-center gap-2 sm:gap-4">
// //               <div className="hidden sm:flex items-center gap-3 min-w-0 flex-1">
// //                 <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-200 dark:border-[#33476b] shrink-0">
// //                   <img
// //                     src={productImages[0]}
// //                     alt={product.c_name}
// //                     className="w-full h-full object-cover"
// //                   />
// //                 </div>
// //                 <div className="min-w-0">
// //                   <p className="font-bold text-sm truncate">{product.c_name}</p>
// //                   <div className="flex items-center gap-2">
// //                     <span className="text-lg font-extrabold text-gray-900 dark:text-white">
// //                       ₹{currentPrice.toLocaleString("en-IN")}
// //                     </span>
// //                     {originalPrice > currentPrice && (
// //                       <span className="text-xs text-gray-400 line-through">
// //                         ₹{originalPrice.toLocaleString("en-IN")}
// //                       </span>
// //                     )}
// //                     {discountPercent > 0 && (
// //                       <span className="rounded-md bg-[#ffe0e6] text-[#d92349] px-2 py-1 text-[10px] font-extrabold">
// //                         {discountPercent}% OFF
// //                       </span>
// //                     )}
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="hidden sm:flex items-center border border-gray-200 dark:border-[#33476b] rounded-lg overflow-hidden"></div>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ProductDetails;

// // import React, {
// //   useContext,
// //   useEffect,
// //   useLayoutEffect,
// //   useMemo,
// //   useState,
// // } from "react";

// // import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

// // import toast from "react-hot-toast";

// // import {
// //   FaHeart,
// //   FaShareAlt,
// //   FaMapMarkerAlt,
// //   FaTruck,
// //   FaStore,
// //   FaShoppingCart,
// //   FaShieldAlt,
// //   FaUndo,
// //   FaStar,
// //   FaChevronDown,
// //   FaChevronUp,
// //   FaBolt,
// //   FaCheckCircle,
// //   FaClock,
// //   FaTag,
// //   FaGift,
// // } from "react-icons/fa";

// // import { API } from "../api";
// // import { Auth } from "../context/AuthContext";
// // import { CartContext } from "../context/CartContext";

// // const ProductDetails = () => {
// //   const { user } = useContext(Auth);
// //   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

// //   const { addToCart } = useContext(CartContext);
// //   const { id } = useParams();

// //   const location = useLocation();

// //   const navigate = useNavigate();

// //   const [product, setProduct] = useState(location.state?.product || null);
// //   const [allProducts, setAllProducts] = useState([]);
// //   const [openFaq, setOpenFaq] = useState(null);

// //   const [loading, setLoading] = useState(false);

// //   const [selectedAddress, setSelectedAddress] = useState(null);

// //   const [deliveryAvailable, setDeliveryAvailable] = useState(false);

// //   const [deliveryDays, setDeliveryDays] = useState(5);

// //   const [deliveryCharge, setDeliveryCharge] = useState(0);

// //   const [deliveryMessage, setDeliveryMessage] = useState("");

// //   const [deliveryLoading, setDeliveryLoading] = useState(true);

// //   const [wishlist, setWishlist] = useState(false);

// //   const [activeImage, setActiveImage] = useState(0);
// //   const [showImageModal, setShowImageModal] = useState(false);
// //   const [galleryImageIndex, setGalleryImageIndex] = useState(0);

// //   const [showHighlights, setShowHighlights] = useState(true);

// //   const [showAllDetails, setShowAllDetails] = useState(false);

// //   const [showReviews, setShowReviews] = useState(true);

// //   const [addedToCart, setAddedToCart] = useState(false);

// //   const [quantity, setQuantity] = useState(1);

// //   const [activeDetailTab, setActiveDetailTab] = useState("Specifications");

// //   // Always open Product Details at the top.
// //   useLayoutEffect(() => {
// //     window.scrollTo(0, 0);
// //     document.documentElement.scrollTop = 0;
// //     document.body.scrollTop = 0;
// //   }, [id]);

// //   // =========================================================
// //   // LOAD PRODUCT
// //   // =========================================================

// //   useEffect(() => {
// //     let active = true;

// //     const loadProduct = async () => {
// //       setLoading(true);

// //       const sameId = (a, b) => String(a ?? "") === String(b ?? "");

// //       try {
// //         // Product clicked from Design page.
// //         if (location.state?.product) {
// //           if (active) setProduct(location.state.product);
// //           return;
// //         }

// //         // Try JSON Server directly.
// //         try {
// //           const response = await API.get(`/course/${encodeURIComponent(id)}`);

// //           if (response.data && sameId(response.data.id, id)) {
// //             if (active) setProduct(response.data);
// //             return;
// //           }
// //         } catch (error) {
// //           console.log("Direct course lookup failed:", error);
// //         }

// //         // Products in the Design page can also come from the 500-product file.
// //         try {
// //           const response = await fetch("/All_Products_500.json", {
// //             cache: "no-store",
// //           });

// //           if (response.ok) {
// //             const json = await response.json();
// //             const products = Array.isArray(json) ? json : [];
// //             const found = products.find((item) => sameId(item?.id, id));

// //             if (found) {
// //               if (active) setProduct(found);
// //               return;
// //             }
// //           }
// //         } catch (error) {
// //           console.log("All_Products_500.json lookup failed:", error);
// //         }

// //         // Final database fallback: fetch all and match the ID.
// //         try {
// //           const response = await API.get("/course");
// //           const products = Array.isArray(response.data) ? response.data : [];

// //           const found = products.find((item) => sameId(item?.id, id));

// //           if (found) {
// //             if (active) setProduct(found);
// //             return;
// //           }
// //         } catch (error) {
// //           console.log("Course list fallback failed:", error);
// //         }

// //         if (active) {
// //           setProduct(null);
// //           toast.error("Product not found");
// //         }
// //       } finally {
// //         if (active) setLoading(false);
// //       }
// //     };

// //     loadProduct();

// //     return () => {
// //       active = false;
// //     };
// //   }, [id, location.state]);

// //   // =========================================================
// //   // LOAD PRODUCTS FOR "YOU MAY ALSO LIKE"
// //   // =========================================================

// //   useEffect(() => {
// //     let active = true;
// //     const loadRelatedProducts = async () => {
// //       try {
// //         const response = await API.get("/course");
// //         const products = Array.isArray(response.data) ? response.data : [];
// //         if (active) setAllProducts(products);
// //       } catch (error) {
// //         console.log("Related products loading error:", error);
// //         try {
// //           const response = await fetch("/All_Products_500.json", {
// //             cache: "no-store",
// //           });
// //           if (!response.ok) return;
// //           const json = await response.json();
// //           if (active) setAllProducts(Array.isArray(json) ? json : []);
// //         } catch (fallbackError) {
// //           console.log("Related products fallback error:", fallbackError);
// //         }
// //       }
// //     };
// //     loadRelatedProducts();
// //     return () => {
// //       active = false;
// //     };
// //   }, []);

// //   const recommendedProducts = useMemo(() => {
// //     if (!product || !Array.isArray(allProducts)) return [];
// //     const currentId = String(product.id ?? product.productId ?? "");
// //     const currentCategory = String(
// //       product.c_category ||
// //         product.category ||
// //         product.c_subCategory ||
// //         product.subCategory ||
// //         "",
// //     ).toLowerCase();
// //     const currentCollection = String(
// //       product.c_collection || product.collection || "",
// //     ).toLowerCase();
// //     return allProducts
// //       .filter((item) => String(item?.id ?? item?.productId ?? "") !== currentId)
// //       .map((item, index) => {
// //         const category = String(
// //           item?.c_category ||
// //             item?.category ||
// //             item?.c_subCategory ||
// //             item?.subCategory ||
// //             "",
// //         ).toLowerCase();
// //         const collection = String(
// //           item?.c_collection || item?.collection || "",
// //         ).toLowerCase();
// //         let score = 0;
// //         if (currentCategory && category && category === currentCategory)
// //           score += 4;
// //         if (currentCollection && collection && collection === currentCollection)
// //           score += 3;
// //         if (Number(item?.c_rating || 0) >= 4.5) score += 1;
// //         return { item, score, index };
// //       })
// //       .sort((a, b) => b.score - a.score || a.index - b.index)
// //       .slice(0, 8)
// //       .map(({ item }) => item);
// //   }, [allProducts, product]);

// //   // =========================================================
// //   // LOAD ADDRESS + DELIVERY
// //   // =========================================================

// //   const loadSelectedAddress = async () => {
// //     try {
// //       setDeliveryLoading(true);

// //       const response = await API.get("/address");

// //       const addresses = Array.isArray(response.data) ? response.data : [];

// //       if (addresses.length === 0) {
// //         setSelectedAddress(null);

// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Please add a delivery address.");

// //         return;
// //       } // ONE GLOBAL SELECTED ADDRESS for the whole website.

// //       const savedAddressId = localStorage.getItem("selectedAddressId");

// //       let selected = null;

// //       if (savedAddressId) {
// //         selected = addresses.find(
// //           (address) => String(address.id) === String(savedAddressId),
// //         );
// //       }

// //       if (!selected) {
// //         selected = addresses.find((address) => address.selected === true);
// //       }

// //       if (!selected) {
// //         selected = addresses[0];
// //       }

// //       localStorage.setItem("selectedAddressId", String(selected.id));

// //       setSelectedAddress(selected);

// //       const userPincode = String(selected?.pincode || "")
// //         .trim()

// //         .replace(/\s/g, "");

// //       if (!userPincode) {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Pincode is missing from this address.");

// //         return;
// //       } // Check the selected address pincode against db.json
// //       // through the /deliverySettings endpoint.

// //       const deliveryResponse = await API.get("/deliverySettings");

// //       const settings = deliveryResponse.data;

// //       let rawPincodes = "";

// //       let matchedZone = null;

// //       if (Array.isArray(settings)) {
// //         rawPincodes = settings.flatMap(
// //           (item) =>
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [],
// //         );

// //         matchedZone = settings.find((item) => {
// //           const zonePincodes =
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [];

// //           const zoneList = (
// //             Array.isArray(zonePincodes)
// //               ? zonePincodes
// //               : String(zonePincodes).split(",")
// //           )

// //             .flatMap((value) => String(value).split(","))

// //             .map((pin) => pin.trim().replace(/\s/g, ""))

// //             .filter(Boolean);

// //           return zoneList.includes(userPincode);
// //         });
// //       } else if (typeof settings === "string") {
// //         rawPincodes = settings;
// //       } else {
// //         rawPincodes =
// //           settings?.deliveryPincodes ||
// //           settings?.pincodes ||
// //           settings?.allowedPincodes ||
// //           settings?.pincode ||
// //           [];
// //       }

// //       const allowedPincodes = (
// //         Array.isArray(rawPincodes)
// //           ? rawPincodes
// //           : String(rawPincodes).split(",")
// //       )

// //         .flatMap((value) => String(value).split(","))

// //         .map((pin) => pin.trim().replace(/\s/g, ""))

// //         .filter(Boolean);

// //       const matched = allowedPincodes.includes(userPincode);

// //       if (matched) {
// //         const days = Number(
// //           matchedZone?.deliveryDays ?? settings?.deliveryDays ?? 5,
// //         );

// //         const charge = Number(
// //           matchedZone?.deliveryCharge ?? settings?.deliveryCharge ?? 0,
// //         );

// //         setDeliveryAvailable(true);

// //         setDeliveryDays(days);

// //         setDeliveryCharge(charge);

// //         setDeliveryMessage("Delivery available");
// //       } else {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage(
// //           `Delivery is currently not available to pincode ${userPincode}.`,
// //         );
// //       }
// //     } catch (error) {
// //       console.log("Address/delivery error:", error);

// //       setDeliveryAvailable(false);

// //       setDeliveryDays(0);

// //       setDeliveryCharge(0);

// //       setDeliveryMessage(
// //         "Unable to check delivery availability. Please try again.",
// //       );
// //     } finally {
// //       setDeliveryLoading(false);
// //     }
// //   }; // =========================================================
// //   // INITIAL ADDRESS LOAD
// //   // =========================================================

// //   useEffect(() => {
// //     loadSelectedAddress();
// //   }, []); // =========================================================
// //   // RELOAD AFTER ADDRESS CHANGE
// //   // =========================================================

// //   useEffect(() => {
// //     const handleAddressUpdated = () => {
// //       loadSelectedAddress();
// //     };

// //     window.addEventListener("addressUpdated", handleAddressUpdated);

// //     return () => {
// //       window.removeEventListener("addressUpdated", handleAddressUpdated);
// //     };
// //   }, []); // =========================================================
// //   // PRODUCT IMAGES
// //   // =========================================================

// //   const productImages = useMemo(() => {
// //     if (!product) {
// //       return [];
// //     }

// //     let images = [];

// //     if (Array.isArray(product.c_imgs)) {
// //       images.push(...product.c_imgs);
// //     }

// //     if (product.c_img) {
// //       images.unshift(product.c_img);
// //     }

// //     images = images

// //       .filter(Boolean)

// //       .map((image) => String(image).trim())

// //       .filter(Boolean);

// //     images = [...new Set(images)];

// //     if (images.length === 0) {
// //       images.push("https://via.placeholder.com/600x600?text=No+Image");
// //     }

// //     return images;
// //   }, [product]); // =========================================================
// //   // RESET IMAGE
// //   // =========================================================

// //   useEffect(() => {
// //     setActiveImage(0);
// //     setGalleryImageIndex(0);
// //   }, [productImages.length]);

// //   // =========================================================
// //   // IMAGE GALLERY KEYBOARD CONTROLS
// //   // Left / Right = previous / next image
// //   // Escape = close full-screen viewer
// //   // Works for both logged-in and logged-out users
// //   // =========================================================

// //   useEffect(() => {
// //     if (productImages.length === 0) return;

// //     const handleGalleryKeyDown = (event) => {
// //       const tag = event.target?.tagName?.toLowerCase();
// //       if (
// //         tag === "input" ||
// //         tag === "textarea" ||
// //         event.target?.isContentEditable
// //       ) {
// //         return;
// //       }

// //       if (event.key === "ArrowLeft") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === 0 ? productImages.length - 1 : current - 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "ArrowRight") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === productImages.length - 1 ? 0 : current + 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "Escape" && showImageModal) {
// //         event.preventDefault();
// //         setShowImageModal(false);
// //       }
// //     };

// //     window.addEventListener("keydown", handleGalleryKeyDown);
// //     return () => window.removeEventListener("keydown", handleGalleryKeyDown);
// //   }, [productImages.length, showImageModal]);

// //   // =========================================================
// //   //
// //   // =========================================================

// //   const currentPrice = Number(product?.c_price || 0);

// //   const discountPercent = 20;

// //   const originalPrice =
// //     currentPrice > 0
// //       ? Math.round(currentPrice / (1 - discountPercent / 100))
// //       : 0;

// //   const ratingValue = Number(product?.c_rating || 4.5);
// //   const reviewCount = Number(product?.c_reviews || 120);
// //   const isHighlyRated = ratingValue >= 4.5;

// //   // Treat explicit stock/availability fields as authoritative when present.
// //   // If the product has no stock field, the fact that it loaded is used as availability.
// //   const stockValue = product?.c_stock ?? product?.stock ?? product?.quantity;
// //   const explicitAvailability =
// //     product?.c_available ??
// //     product?.available ??
// //     product?.isAvailable ??
// //     product?.inStock ??
// //     product?.c_inStock;

// //   const isProductAvailable =
// //     explicitAvailability !== undefined
// //       ? String(explicitAvailability).toLowerCase() !== "false" &&
// //         String(explicitAvailability).toLowerCase() !== "0" &&
// //         String(explicitAvailability).toLowerCase() !== "no"
// //       : stockValue !== undefined
// //         ? Number(stockValue) > 0
// //         : Boolean(product);

// //   const stockLabel =
// //     stockValue !== undefined && Number(stockValue) > 0
// //       ? `Only ${Number(stockValue).toLocaleString("en-IN")} left`
// //       : isProductAvailable
// //         ? "In stock"
// //         : "Out of stock";
// //   // =========================================================
// //   // DELIVERY DATE
// //   // =========================================================

// //   const getDeliveryDate = () => {
// //     const date = new Date();

// //     date.setDate(date.getDate() + Number(deliveryDays || 5));

// //     return date.toLocaleDateString("en-IN", {
// //       weekday: "short",

// //       day: "2-digit",

// //       month: "short",
// //     });
// //   }; // =========================================================
// //   // ADD TO CART
// //   // =========================================================

// //   const handleAddToCart = async () => {
// //     // Nothing is added when the product page opens.
// //     // Cart changes happen only when this function is called by the
// //     // Add to Cart button.
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return false;
// //     }

// //     if (!product) {
// //       toast.error("Product is not available");
// //       return false;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return false;
// //     }

// //     try {
// //       // Use the single CartContext implementation used by the Cart page.
// //       // This adds the product to /cart only because this button was clicked.
// //       await addToCart(product);

// //       setAddedToCart(true);
// //       window.dispatchEvent(new Event("cartUpdated"));

// //       toast.success("Product added to cart 🛒");
// //       return true;
// //     } catch (error) {
// //       console.error("Add to cart error:", error);

// //       if (error?.message === "LOGIN_REQUIRED") {
// //         toast.error("Please login to your account first");
// //       } else if (error?.response?.status === 404) {
// //         toast.error(
// //           "Cart not found. Please make sure JSON Server is running on port 3000.",
// //         );
// //       } else {
// //         toast.error("Unable to add to cart");
// //       }

// //       return false;
// //     }
// //   };

// //   // BUY NOW
// //   // =========================================================

// //   const handleBuyNow = async () => {
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!product) {
// //       return;
// //     }

// //     if (!selectedAddress) {
// //       toast.error("Please add a delivery address");
// //       navigate("/saved-address", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return;
// //     }

// //     // IMPORTANT:
// //     // Buy Now is a separate checkout flow.
// //     // It does NOT add/increase this product in the normal cart.
// //     const buyNowItem = {
// //       id: `buy-now-${String(product.id || product.productId)}`,
// //       userId: String(user.id || user.email || user.username || ""),
// //       productId: String(product.productId || product.id),
// //       c_name: product.c_name,
// //       c_shop: product.c_shop || "Abhira & Aura",
// //       c_collection: product.c_collection || "",
// //       c_price: Number(product.c_price || 0),
// //       c_mrp: Number(product.c_mrp || originalPrice),
// //       c_discount: `${discountPercent}% off`,
// //       c_img: product.c_img || "",
// //       c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //       c_deliveryDays: Number(deliveryDays || 5),
// //       c_deliveryCharge: Number(deliveryCharge || 0),
// //       c_returnDays: Number(product.c_returnDays || 10),
// //       c_rating: Number(product.c_rating || 4.5),
// //       c_reviews: Number(product.c_reviews || 120),
// //       qty: 1,
// //     };

// //     navigate("/checkout", {
// //       state: {
// //         buyNowItem,
// //         returnTo: location.pathname,
// //       },
// //     });
// //   };

// //   // WISHLIST
// //   // =========================================================

// //   const handleWishlist = async () => {
// //     if (!product) {
// //       return;
// //     }

// //     if (!user) {
// //       toast.error("Please login to use wishlist");
// //       navigate("/login", {
// //         state: { returnTo: location.pathname },
// //       });
// //       return;
// //     }

// //     try {
// //       const response = await API.get("/saveLater");
// //       const saved = Array.isArray(response.data) ? response.data : [];

// //       const userId = String(user.id || user.email || user.username || "");
// //       const productId = String(product.productId || product.id);

// //       // Only records explicitly marked as wishlist belong here.
// //       const wishlistItem = saved.find(
// //         (item) =>
// //           item.type === "wishlist" &&
// //           String(item.productId) === productId &&
// //           String(item.userId || "") === userId,
// //       );

// //       if (wishlistItem) {
// //         await API.delete(`/saveLater/${wishlistItem.id}`);

// //         setWishlist(false);
// //         window.dispatchEvent(new Event("wishlistUpdated"));
// //         toast.success("Removed from wishlist");
// //         return;
// //       }

// //       // Migrate an older record that was incorrectly stored in
// //       // saveLater without a type. This keeps it out of Saved for Later.
// //       const oldRecord = saved.find(
// //         (item) =>
// //           !item.type &&
// //           String(item.productId) === productId &&
// //           (!item.userId || String(item.userId) === userId),
// //       );

// //       if (oldRecord) {
// //         await API.patch(`/saveLater/${oldRecord.id}`, {
// //           type: "wishlist",
// //           userId,
// //           createdAt: oldRecord.createdAt || new Date().toISOString(),
// //         });
// //       } else {
// //         await API.post("/saveLater", {
// //           id: Date.now().toString(),
// //           type: "wishlist",
// //           userId,
// //           productId,
// //           c_name: product.c_name,
// //           c_shop: product.c_shop || "Abhira & Aura",
// //           c_collection: product.c_collection || "",
// //           c_price: Number(product.c_price || 0),
// //           c_mrp: Number(product.c_mrp || product.c_price || 0),
// //           c_discount: product.c_discount || "",
// //           c_img: product.c_img || "",
// //           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //           qty: 1,
// //           createdAt: new Date().toISOString(),
// //         });
// //       }

// //       setWishlist(true);
// //       window.dispatchEvent(new Event("wishlistUpdated"));
// //       window.dispatchEvent(new Event("cartUpdated"));
// //       toast.success("Added to wishlist ❤️");
// //     } catch (error) {
// //       console.log("Wishlist error:", error);
// //       toast.error("Unable to update wishlist");
// //     }
// //   };

// //   // =========================================================
// //   // CHECK WISHLIST
// //   // =========================================================

// //   useEffect(() => {
// //     const checkWishlist = async () => {
// //       if (!product || !user) {
// //         setWishlist(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/saveLater");
// //         const items = Array.isArray(response.data) ? response.data : [];

// //         const userId = String(user.id || user.email || user.username || "");
// //         const productId = String(product.productId || product.id);

// //         const exists = items.some(
// //           (item) =>
// //             item.type === "wishlist" &&
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setWishlist(exists);
// //       } catch (error) {
// //         console.log("Wishlist check error:", error);
// //         setWishlist(false);
// //       }
// //     };

// //     checkWishlist();
// //   }, [product, user]);

// //   // =========================================================
// //   // SHARE
// //   // =========================================================

// //   const handleShare = async () => {
// //     try {
// //       if (navigator.share) {
// //         await navigator.share({
// //           title: product.c_name,

// //           text: `Check out ${product.c_name} on Abhira & Aura`,

// //           url: window.location.href,
// //         });
// //       } else {
// //         await navigator.clipboard.writeText(window.location.href);

// //         toast.success("Product link copied");
// //       }
// //     } catch (error) {
// //       console.log("Share cancelled");
// //     }
// //   }; // =========================================================
// //   // CHANGE ADDRESS
// //   // =========================================================

// //   const handleChangeAddress = () => {
// //     navigate("/saved-address", {
// //       state: {
// //         returnTo: location.pathname,
// //       },
// //     });
// //   }; // =========================================================
// //   // CHECK WHETHER PRODUCT IS ALREADY IN CART
// //   // =========================================================

// //   useEffect(() => {
// //     const checkCartStatus = async () => {
// //       if (!product || !user) {
// //         setAddedToCart(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/cart");
// //         const cart = Array.isArray(response.data) ? response.data : [];

// //         const productId = String(product.productId || product.id);
// //         const userId = String(user.id || user.email || user.username || "");

// //         const exists = cart.some(
// //           (item) =>
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setAddedToCart(exists);
// //       } catch (error) {
// //         console.log("Cart status error:", error);
// //         setAddedToCart(false);
// //       }
// //     };

// //     checkCartStatus();
// //   }, [product, user]);

// //   useEffect(() => {
// //     const handleCartUpdated = () => {
// //       const checkCart = async () => {
// //         if (!product || !user) {
// //           setAddedToCart(false);
// //           return;
// //         }

// //         try {
// //           const response = await API.get("/cart");
// //           const cart = Array.isArray(response.data) ? response.data : [];

// //           const productId = String(product.productId || product.id);
// //           const userId = String(user.id || user.email || user.username || "");

// //           setAddedToCart(
// //             cart.some(
// //               (item) =>
// //                 String(item.productId) === productId &&
// //                 String(item.userId || "") === userId,
// //             ),
// //           );
// //         } catch (error) {
// //           console.log("Cart status update error:", error);
// //           setAddedToCart(false);
// //         }
// //       };

// //       checkCart();
// //     };

// //     window.addEventListener("cartUpdated", handleCartUpdated);

// //     return () => {
// //       window.removeEventListener("cartUpdated", handleCartUpdated);
// //     };
// //   }, [product, user]);

// //   // LOADING
// //   // =========================================================
// //   // =========================================================
// //   // LOADING / PAGE
// //   // =========================================================

// //   if (loading && !product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center">
// //                                {" "}
// //         <div className="text-center">
// //                                        {" "}
// //           <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
// //                                        {" "}
// //           <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
// //                                     Loading product...                    {" "}
// //           </p>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   if (!product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center px-4">
// //                                {" "}
// //         <div className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] p-8 text-center shadow-sm max-w-md w-full">
// //                              {" "}
// //           <p className="text-lg font-semibold">Product not found</p>
// //                            {" "}
// //           <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
// //                                     The product you are looking for is not
// //             available.                                {" "}
// //           </p>
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => navigate("/designs")}
// //             className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
// //           >
// //                                     Go Back                    {" "}
// //           </button>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-[#fff8f7] dark:bg-[#0f172a] text-gray-900 dark:text-white">
// //                        {" "}
// //       <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-3 sm:py-5">
// //                                {" "}
// //         <div className="mb-3">
// //           <Link
// //             to="/designs"
// //             className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
// //           >
// //             ← Back to designs
// //           </Link>
// //         </div>
// //         <nav
// //           aria-label="Breadcrumb"
// //           className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm mb-4 text-gray-500 dark:text-gray-400"
// //         >
// //           <Link
// //             to="/"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Home
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to="/designs"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Designs
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to={`/designs?category=${encodeURIComponent(
// //               product.c_category || "Artificial Jewellery",
// //             )}`}
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             {product.c_category || "Artificial Jewellery"}
// //           </Link>
// //           <span>/</span>
// //           <span className="font-semibold text-gray-700 dark:text-gray-200 truncate max-w-[260px]">
// //             {product.c_name}
// //           </span>
// //         </nav>
// //                                {" "}
// //         {/* =====================================================

// //             PRODUCT TOP SECTION

// //             ===================================================== */}
// //                                {" "}
// //         <div className="bg-white/95 dark:bg-[#172033] border border-[#f0e2e2] dark:border-[#33476b] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(180,120,120,0.08)]">
// //                                        {" "}
// //           <div className="grid grid-cols-1 lg:grid-cols-[54%_46%]">
// //                                                {" "}
// //             {/* =================================================
// //               IMAGE SECTION
// //               - Large active image
// //               - Clicking a thumbnail changes the large image
// //               - Clicking the large image opens full-screen viewer
// //               - Left / Right keyboard keys change photos
// //               ================================================= */}
// //             <div className="p-3 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#f0e2e2] dark:border-[#33476b]">
// //               <div className="lg:flex lg:gap-4">
// //                 {/* Vertical thumbnails on desktop */}
// //                 {productImages.length > 1 && (
// //                   <div className="hidden lg:flex w-[72px] shrink-0 flex-col items-center gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === 0 ? productImages.length - 1 : prev - 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Previous product image"
// //                     >
// //                       <FaChevronUp className="mx-auto text-xs" />
// //                     </button>

// //                     <div className="w-full flex flex-col gap-2">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-desktop-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`relative w-full h-[62px] rounded-xl overflow-hidden bg-white dark:bg-[#111827] border-2 transition-all ${
// //                             activeImage === index
// //                               ? "border-[#ef3156] ring-2 ring-[#ef3156]/20"
// //                               : "border-gray-200 dark:border-[#33476b] hover:border-[#f39aaa]"
// //                           }`}
// //                           aria-label={`View product image ${index + 1}`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                             draggable="false"
// //                             onError={(event) => {
// //                               event.currentTarget.onerror = null;
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/300x300/f8f8f8/6b7280?text=No+Image";
// //                             }}
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>

// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === productImages.length - 1 ? 0 : prev + 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Next product image"
// //                     >
// //                       <FaChevronDown className="mx-auto text-xs" />
// //                     </button>
// //                   </div>
// //                 )}

// //                 <div className="relative flex-1 min-w-0">
// //                   {/* Image actions */}
// //                   <div className="absolute top-3 right-3 z-20 flex gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={handleWishlist}
// //                       title={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       aria-label={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       className={`w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center hover:scale-105 transition ${
// //                         wishlist
// //                           ? "text-[#ef3156]"
// //                           : "text-gray-700 dark:text-gray-200 hover:text-[#ef3156]"
// //                       }`}
// //                     >
// //                       <FaHeart className={wishlist ? "fill-current" : ""} />
// //                     </button>

// //                     <button
// //                       type="button"
// //                       onClick={handleShare}
// //                       title="Share product"
// //                       aria-label="Share product"
// //                       className="w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-blue-600 transition hover:scale-105"
// //                     >
// //                       <FaShareAlt />
// //                     </button>
// //                   </div>

// //                   {/* Discount badge */}
// //                   {discountPercent > 0 && (
// //                     <span className="absolute left-3 top-3 z-10 rounded-lg bg-[#ef3156] px-3 py-1.5 text-xs sm:text-sm font-extrabold text-white shadow-md">
// //                       {discountPercent}% OFF
// //                     </span>
// //                   )}

// //                   {/* Main image */}
// //                   <button
// //                     type="button"
// //                     onClick={() => {
// //                       setGalleryImageIndex(activeImage);
// //                       setShowImageModal(true);
// //                     }}
// //                     className="group relative w-full h-[330px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#f8efed] dark:bg-[#17233a] border border-[#eadbdb] dark:border-[#33476b] overflow-hidden flex items-center justify-center cursor-zoom-in shadow-sm"
// //                   >
// //                     <img
// //                       src={productImages[activeImage] || productImages[0]}
// //                       alt={`${product.c_name} - image ${activeImage + 1}`}
// //                       className="w-full h-full object-cover object-center"
// //                       draggable="false"
// //                       onError={(event) => {
// //                         event.currentTarget.onerror = null;
// //                         event.currentTarget.src =
// //                           "https://placehold.co/1000x1000/f8f8f8/6b7280?text=No+Image";
// //                       }}
// //                     />

// //                     <span className="absolute bottom-4 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
// //                       {activeImage + 1} / {productImages.length}
// //                     </span>

// //                     {productImages.length > 1 && (
// //                       <>
// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === 0 ? productImages.length - 1 : prev - 1,
// //                             );
// //                           }}
// //                           className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ‹
// //                         </span>

// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === productImages.length - 1 ? 0 : prev + 1,
// //                             );
// //                           }}
// //                           className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ›
// //                         </span>
// //                       </>
// //                     )}
// //                   </button>

// //                   {/* Mobile thumbnails */}
// //                   {productImages.length > 1 && (
// //                     <div className="mt-3 flex lg:hidden gap-2 overflow-x-auto pb-1">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-mobile-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`w-16 h-16 shrink-0 rounded-lg overflow-hidden border-2 ${
// //                             activeImage === index
// //                               ? "border-[#ef3156]"
// //                               : "border-gray-200 dark:border-[#33476b]"
// //                           }`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //             {/* =================================================

// //                 PRODUCT INFORMATION

// //                 ================================================= */}
// //                                                {" "}
// //             <div className="relative p-4 sm:p-6 lg:p-6">
// //                                                        {" "}
// //               <div className="pr-24 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
// //                                                 {product.c_shop || "Abhira & Aura"}
// //                                                 <span className="mx-2">•</span>
// //                                              {" "}
// //                 <span className="text-emerald-600 font-semibold">
// //                                                       Verified Seller
// //                                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <h1 className="mt-2 text-lg sm:text-xl font-semibold leading-6">
// //                                                 {product.c_name}
// //                            {" "}
// //               </h1>
// //                                                        {" "}
// //               <div className="mt-3 flex items-center gap-2">
// //                                                                {" "}
// //                 <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-2 py-1 text-sm font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                    {" "}
// //                   <FaStar className="text-[11px]" />
// //                                        {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-sm text-gray-500 dark:text-gray-400">
// //                                                       {product.c_reviews || 120}{" "}
// //                   Ratings & Reviews
// //                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="mt-5">
// //                 <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
// //                   <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
// //                     ₹{currentPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="text-base sm:text-lg text-gray-500 dark:text-gray-400 line-through">
// //                     ₹{originalPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-bold">
// //                     {discountPercent}% OFF
// //                   </span>
// //                 </div>

// //                 <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 font-bold text-emerald-600 dark:text-emerald-400">
// //                     <FaCheckCircle />
// //                     Price checked
// //                   </span>
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1.5 font-bold text-blue-600 dark:text-blue-400">
// //                     <FaClock />
// //                     Delivery estimate shown below
// //                   </span>
// //                 </div>

// //                 <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
// //                   Inclusive of all applicable taxes
// //                 </p>
// //               </div>
// //               {/* =================================================

// //                   DELIVERY

// //                   ================================================= */}
// //                                                        {" "}
// //               <div className="mt-6">
// //                                                                {" "}
// //                 <h2 className="text-lg font-semibold mb-3">Delivery details</h2>
// //                                                                {" "}
// //                 {selectedAddress ? (
// //                   <div className="rounded-xl overflow-hidden border border-[#eadcdc] dark:border-[#33476b] shadow-sm bg-white dark:bg-[#111827]">
// //                                                                                {" "}
// //                     <div className="flex items-center gap-3 px-3 py-3 bg-blue-50/80 dark:bg-blue-500/10">
// //
// //                              {" "}
// //                       <FaMapMarkerAlt className="text-blue-600 shrink-0" />
// //
// //                        {" "}
// //                       <p className="text-sm flex-1 min-w-0 truncate">
// //
// //                                        {" "}
// //                         {selectedAddress.fullAddress ||
// //                           [
// //                             selectedAddress.houseNo,

// //                             selectedAddress.area,

// //                             selectedAddress.street,

// //                             selectedAddress.city,

// //                             selectedAddress.state,

// //                             selectedAddress.pincode,
// //                           ]

// //                             .filter(Boolean)

// //                             .join(", ")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                              {" "}
// //                       <button
// //                         type="button"
// //                         onClick={handleChangeAddress}
// //                         className="text-blue-600 dark:text-blue-400 font-bold text-sm whitespace-nowrap hover:underline"
// //                       >
// //                                                                         Change
// //
// //                                  {" "}
// //                       </button>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div
// //                       className={`flex items-center justify-between gap-3 px-3 py-2.5 border-t ${
// //                         isProductAvailable
// //                           ? "bg-emerald-50/70 dark:bg-emerald-500/10"
// //                           : "bg-red-50/70 dark:bg-red-500/10"
// //                       }`}
// //                     >
// //                       <div className="flex items-center gap-2 min-w-0">
// //                         <span
// //                           className={`h-2.5 w-2.5 rounded-full shrink-0 ${
// //                             isProductAvailable ? "bg-emerald-500" : "bg-red-500"
// //                           }`}
// //                         />
// //                         <span
// //                           className={`text-sm font-bold ${
// //                             isProductAvailable
// //                               ? "text-emerald-700 dark:text-emerald-400"
// //                               : "text-red-700 dark:text-red-400"
// //                           }`}
// //                         >
// //                           Product{" "}
// //                           {isProductAvailable ? "available" : "unavailable"}
// //                         </span>
// //                       </div>
// //                       <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
// //                         {stockLabel}
// //                       </span>
// //                     </div>
// //                     {deliveryLoading ? (
// //                       <div className="px-3 py-3 text-sm text-gray-500">
// //                                                                         Checking
// //                         delivery                         availability...
// //                                                            {" "}
// //                       </div>
// //                     ) : deliveryAvailable ? (
// //                       <>
// //
// //                                        {" "}
// //                         <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaTruck className="text-gray-600" />
// //
// //                                {" "}
// //                           <strong className="text-sm">
// //
// //                                 Delivery by                            {" "}
// //                             {getDeliveryDate()}
// //                                              {" "}
// //                           </strong>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                        {" "}
// //                         <div className="flex items-start gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaStore className="text-gray-600 mt-1" />
// //
// //                                      {" "}
// //                           <div>
// //
// //                                                            {" "}
// //                             <p className="text-sm font-medium">
// //
// //                                         Fulfilled by
// //                                 {product.c_shop || "Abhira & Aura"}
// //
// //                                                  {" "}
// //                             </p>
// //
// //                                                            {" "}
// //                             <p className="text-xs text-gray-500 mt-0.5">
// //
// //                                         Secure packaging and
// //                                         delivery
// //                                                      {" "}
// //                             </p>
// //
// //                                                        {" "}
// //                           </div>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                    {" "}
// //                       </>
// //                     ) : (
// //                       <div className="px-3 py-3 border-t border-red-200 bg-red-50 dark:bg-red-500/10">
// //
// //                                        {" "}
// //                         <p className="text-sm font-semibold text-red-600">
// //
// //                           Delivery not available
// //                                                                    {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <p className="text-xs text-red-500 mt-1">
// //                                                                              {" "}
// //                           {deliveryMessage}
// //                                                              {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <button
// //                           type="button"
// //                           onClick={handleChangeAddress}
// //                           className="mt-2 text-blue-600 font-semibold text-sm"
// //                         >
// //
// //                           Change Address
// //                                                            {" "}
// //                         </button>
// //
// //                                    {" "}
// //                       </div>
// //                     )}
// //                                                                            {" "}
// //                   </div>
// //                 ) : (
// //                   <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-500/10 p-3">
// //                                                                                {" "}
// //                     <p className="text-sm font-semibold text-red-600">
// //                                                                   No delivery
// //                       address
// //                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <button
// //                       type="button"
// //                       onClick={handleChangeAddress}
// //                       className="mt-2 text-blue-600 font-semibold text-sm"
// //                     >
// //                                                                   Add address
// //                                                            {" "}
// //                     </button>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               {/* =================================================

// //                   CART / BUY BUTTONS

// //                   ================================================= */}
// //                                                        {" "}
// //               {!isAdmin && (
// //                 <div className="grid grid-cols-2 gap-2 mt-5">
// //                   <button
// //                     type="button"
// //                     onClick={
// //                       addedToCart && user
// //                         ? () => navigate("/cart")
// //                         : handleAddToCart
// //                     }
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? addedToCart && user
// //                           ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
// //                           : "border-gray-300 dark:border-[#4a5f82] bg-white dark:bg-[#263653] hover:bg-gray-50 dark:hover:bg-[#30415f]"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200"
// //                     }`}
// //                   >
// //                     <FaShoppingCart />
// //                     {!isProductAvailable
// //                       ? "Out of Stock"
// //                       : user && addedToCart
// //                         ? "Go to cart"
// //                         : "Add to Cart"}
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={handleBuyNow}
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed"
// //                     }`}
// //                   >
// //                     <FaBolt />
// //                     {isProductAvailable
// //                       ? `Buy at ₹ ${currentPrice.toLocaleString("en-IN")}`
// //                       : "Currently unavailable"}
// //                   </button>
// //                 </div>
// //               )}
// //                                                    {" "}
// //             </div>
// //                                            {" "}
// //           </div>
// //                                    {" "}
// //         </div>
// //                                 {/* Mobile quick-buy bar */}
// //         {/* =====================================================

// //             HIGHLIGHTS

// //             ===================================================== */}
// //                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden transition-colors duration-200">
// //                    {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowHighlights(!showHighlights)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition-colors"
// //           >
// //                        {" "}
// //             <div>
// //                            {" "}
// //               <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
// //                                 Highlights              {" "}
// //               </h2>
// //                            {" "}
// //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //                                 Important product information              {" "}
// //               </p>
// //                          {" "}
// //             </div>
// //                        {" "}
// //             <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-gray-700 dark:text-gray-200">
// //                            {" "}
// //               {showHighlights ? <FaChevronUp /> : <FaChevronDown />}
// //                {" "}
// //             </span>
// //                      {" "}
// //           </button>
// //                    {" "}
// //           {showHighlights && (
// //             <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-blue-50 dark:bg-[#172b4d] border border-blue-100 dark:border-blue-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaTruck className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Fast Delivery                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Delivery based on your pincode.
// //                      {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-green-50 dark:bg-[#143326] border border-green-100 dark:border-green-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaUndo className="text-green-600 dark:text-green-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Easy Returns                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     {product.c_returnDays || 10}-day return
// //                   option.                {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-red-50 dark:bg-[#3a2026] border border-red-100 dark:border-red-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaHeart className="text-red-500 dark:text-red-400 text-lg" />
// //                              {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Wishlist                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Save this design for later.
// //                    {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-gray-100 dark:bg-[#202b3d] border border-gray-200 dark:border-gray-700 transition-colors duration-200">
// //                                {" "}
// //                 <FaShieldAlt className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Secure Shopping                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Safe and simple shopping experience.
// //                          {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                          {" "}
// //             </div>
// //           )}
// //                  {" "}
// //         </div>
// //                {" "}
// //         {/* =====================================================

// //             ALL DETAILS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowAllDetails(!showAllDetails)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-lg font-semibold">All details</h2>
// //                                        {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                                        {" "}
// //               {showAllDetails ? <FaChevronUp /> : <FaChevronDown />}
// //                                        {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showAllDetails && (
// //             <div className="px-5 pb-5">
// //                                                        {" "}
// //               <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-[#33476b] pb-3">
// //                                                                {" "}
// //                 {["Specifications", "Description", "Manufacturer info"].map(
// //                   (tab) => (
// //                     <button
// //                       key={tab}
// //                       type="button"
// //                       onClick={() => setActiveDetailTab(tab)}
// //                       className={`px-3 py-2 rounded-lg text-sm border transition ${
// //                         activeDetailTab === tab
// //                           ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white font-semibold"
// //                           : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-[#1f2e45] dark:text-gray-300 dark:border-[#33476b]"
// //                       }`}
// //                     >
// //                                                                   {tab}
// //                                                    {" "}
// //                     </button>
// //                   ),
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="pt-5">
// //                                                                {" "}
// //                 {activeDetailTab === "Specifications" && (
// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Product Name</p>
// //
// //                         <p className="mt-1 font-semibold">{product.c_name}</p>
// //
// //                        {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Shop</p>
// //
// //                        {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_shop || "Abhira & Aura"}
// //                                                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Collection</p>
// //                                                                                {" "}
// //                       <p className="mt-1 font-semibold">
// //
// //                                         {product.c_collection || "recently"}
// //
// //                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Price</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                         ₹
// //                                           {currentPrice.toLocaleString("en-IN")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Rating</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_rating || 4.5} ★
// //                                                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Reviews</p>
// //
// //                            {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_reviews || 120}
// //                                                              {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Description" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
// //
// //                              {" "}
// //                       {product.c_description ||
// //                         product.description ||
// //                         "This product is available from the selected seller. Product details and specifications are shown above."}
// //
// //                          {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Manufacturer info" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-xs text-gray-500">
// //                                                                   Manufacturer /
// //                       Seller
// //                                {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-1 font-semibold">
// //
// //                              {" "}
// //                       {product.c_manufacturer ||
// //                         product.manufacturer ||
// //                         product.c_shop ||
// //                         "Abhira & Aura"}
// //
// //                          {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-3 text-sm text-gray-500">
// //                                                                   Seller
// //                       information provided by the                       product
// //                       database.                                        {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================

// //             RATINGS & REVIEWS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 mb-28 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowReviews(!showReviews)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-xl sm:text-2xl font-bold">
// //                                                 Ratings and reviews
// //                                {" "}
// //               </h2>
// //                                                    {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                          {" "}
// //               {showReviews ? <FaChevronUp /> : <FaChevronDown />}
// //                                    {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showReviews && (
// //             <div className="px-5 pb-6">
// //                                           {/* Rating summary */}
// //                          {" "}
// //               <div className="flex flex-wrap items-center gap-3">
// //                                                                {" "}
// //                 <span className="text-2xl sm:text-3xl font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-green-600 text-xl">★</span>               {" "}
// //                                {" "}
// //                 <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-medium">
// //                                                       Very Good                {" "}
// //                                  {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
// //                                                 based on{" "}
// //                 {product.c_reviews || 120} ratings by ✓                 Verified
// //                 Buyers                            {" "}
// //               </p>
// //                                           {/* Rating tags */}
// //                      {" "}
// //               <div className="flex flex-wrap gap-2 mt-5">
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Design&nbsp;
// //                       <strong>{product.c_rating || 4.4} ★</strong>
// //                                                      {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Value for Money&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.2} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Material Quality&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.4} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Durability&nbsp;
// //                           <strong>{product.c_rating || 4.4} ★</strong>
// //                                                          {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                          {" "}
// //               {/* Review cards - horizontally scrollable */}
// //                                    {" "}
// //               <div className="relative mt-5">
// //                                                                {" "}
// //                 <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin snap-x snap-mandatory">
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               3
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Nice</strong>
// //                                                        {" "}
// //                       </div>
// //
// //                              {" "}
// //                       <span className="text-sm text-gray-500">
// //                                                                         4 months
// //                         ago
// //                                        {" "}
// //                       </span>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Chen Long</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Customer
// //                       review for this product.
// //                                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               5
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Simply awesome</strong>
// //                                                                  {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   First time
// //                       using this product and                       happy with
// //                       the design.                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               4
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Good quality</strong>
// //                                                                {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Good product
// //                       quality and attractive                       finish.
// //                                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                    {" "}
// //                 </div>
// //                                                                {" "}
// //                 <div className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#263653] shadow-lg border border-gray-200 dark:border-[#33476b] items-center justify-center text-2xl">
// //                                                       ›
// //                          {" "}
// //                 </div>
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================
// //             YOU MAY ALSO LIKE
// //             ===================================================== */}
// //         {recommendedProducts.length > 0 && (
// //           <section className="mt-5 bg-white dark:bg-[#172033] rounded-2xl border border-[#f0e3e4] dark:border-[#33476b] shadow-sm overflow-hidden">
// //             <div className="px-4 sm:px-5 pt-4 pb-3 flex items-center justify-between">
// //               <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
// //                 You may also like
// //               </h2>
// //               <button
// //                 type="button"
// //                 onClick={() => navigate("/designs")}
// //                 className="text-sm font-bold text-[#e51f4b] hover:text-[#c9153d]"
// //               >
// //                 View All →
// //               </button>
// //             </div>
// //             <div className="relative px-3 sm:px-4 pb-4">
// //               <div
// //                 id="recommended-products"
// //                 className="flex gap-2.5 sm:gap-3 overflow-x-auto pb-1 scrollbar-thin snap-x snap-mandatory"
// //               >
// //                 {recommendedProducts.map((item) => {
// //                   const itemImage =
// //                     item?.c_img ||
// //                     (Array.isArray(item?.c_imgs) ? item.c_imgs[0] : "") ||
// //                     (Array.isArray(item?.images) ? item.images[0] : "") ||
// //                     "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                   const itemPrice = Number(item?.c_price || 0);
// //                   const itemRating = Number(item?.c_rating || 4.5);
// //                   const itemReviews = Number(item?.c_reviews || 0);
// //                   const itemMrp = Number(
// //                     item?.c_mrp ||
// //                       (itemPrice > 0 ? Math.round(itemPrice / 0.8) : 0),
// //                   );
// //                   const itemDiscount =
// //                     itemMrp > itemPrice && itemPrice > 0
// //                       ? Math.round(((itemMrp - itemPrice) / itemMrp) * 100)
// //                       : 20;
// //                   return (
// //                     <button
// //                       key={String(item?.id ?? item?.productId)}
// //                       type="button"
// //                       onClick={() =>
// //                         navigate(`/details/${item?.id ?? item?.productId}`, {
// //                           state: { product: item },
// //                         })
// //                       }
// //                       className="group min-w-[148px] sm:min-w-[170px] md:min-w-[185px] snap-start text-left rounded-xl border border-[#e8e8e8] dark:border-[#33476b] bg-white dark:bg-[#172033] overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
// //                     >
// //                       <div className="relative aspect-[1/0.92] bg-[#f7eeee] overflow-hidden">
// //                         <img
// //                           src={itemImage}
// //                           alt={item?.c_name || "Recommended product"}
// //                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
// //                           onError={(event) => {
// //                             event.currentTarget.src =
// //                               "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                           }}
// //                         />
// //                         <span className="absolute right-2 top-2 w-7 h-7 rounded-full bg-white/95 flex items-center justify-center text-[#e51f4b] shadow-sm">
// //                           <FaHeart className="text-xs" />
// //                         </span>
// //                       </div>
// //                       <div className="px-2.5 py-2.5">
// //                         <p className="font-semibold text-[12px] sm:text-[13px] text-gray-800 dark:text-white truncate">
// //                           {item?.c_name || "Handmade Product"}
// //                         </p>
// //                         <div className="mt-1 flex items-center gap-1 text-[11px] sm:text-xs">
// //                           <span className="text-[#f59e0b] font-bold">
// //                             ★ {itemRating.toFixed(1)}
// //                           </span>
// //                           {itemReviews > 0 && (
// //                             <span className="text-gray-400">
// //                               ({itemReviews})
// //                             </span>
// //                           )}
// //                         </div>
// //                         <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
// //                           <span className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white">
// //                             ₹{itemPrice.toLocaleString("en-IN")}
// //                           </span>
// //                           {itemMrp > itemPrice && (
// //                             <span className="text-[10px] sm:text-xs text-gray-400 line-through">
// //                               ₹{itemMrp.toLocaleString("en-IN")}
// //                             </span>
// //                           )}
// //                         </div>
// //                         {itemDiscount > 0 && (
// //                           <span className="inline-flex mt-1.5 rounded-md bg-[#ffe1e7] text-[#e51f4b] px-1.5 py-1 text-[9px] sm:text-[10px] font-extrabold">
// //                             {itemDiscount}% OFF
// //                           </span>
// //                         )}
// //                       </div>
// //                     </button>
// //                   );
// //                 })}
// //               </div>
// //               {recommendedProducts.length > 4 && (
// //                 <button
// //                   type="button"
// //                   onClick={() => {
// //                     const scroller = document.getElementById(
// //                       "recommended-products",
// //                     );
// //                     if (scroller)
// //                       scroller.scrollBy({ left: 360, behavior: "smooth" });
// //                   }}
// //                   className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white dark:bg-[#263653] shadow-lg border border-gray-200 dark:border-[#33476b] items-center justify-center text-2xl text-gray-800 dark:text-white"
// //                   aria-label="Next recommended products"
// //                 >
// //                   ›
// //                 </button>
// //               )}
// //             </div>
// //           </section>
// //         )}
// //         {/* =====================================================
// //             FREQUENTLY ASKED QUESTIONS
// //             ===================================================== */}
// //         <section className="mt-5 mb-10 bg-white dark:bg-[#172033] rounded-2xl border border-[#f0e3e4] dark:border-[#33476b] shadow-sm overflow-hidden">
// //           <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between">
// //             <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
// //               Frequently Asked Questions
// //             </h2>
// //             <button
// //               type="button"
// //               onClick={() => setOpenFaq(openFaq === "all" ? null : "all")}
// //               className="text-sm font-bold text-[#e51f4b] hover:text-[#c9153d]"
// //             >
// //               View All →
// //             </button>
// //           </div>
// //           <div className="px-4 sm:px-5 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
// //             {[
// //               [
// //                 "Is this product handmade?",
// //                 "Yes. This product is presented as part of the handmade collection.",
// //               ],
// //               [
// //                 "Can I return this product?",
// //                 "Return eligibility depends on the return policy shown on the product and order.",
// //               ],
// //               [
// //                 "What is the delivery time?",
// //                 `Delivery is generally available in ${deliveryDays || 5} days when your selected address is serviceable.`,
// //               ],
// //               [
// //                 "Is gift wrapping available?",
// //                 "Gift wrapping availability can vary by product and order.",
// //               ],
// //             ].map(([question, answer], index) => {
// //               const isOpen = openFaq === index || openFaq === "all";
// //               return (
// //                 <div
// //                   key={question}
// //                   className="rounded-lg border border-[#ececec] dark:border-[#33476b] overflow-hidden"
// //                 >
// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       setOpenFaq(isOpen && openFaq !== "all" ? null : index)
// //                     }
// //                     className="w-full min-h-[42px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100"
// //                   >
// //                     <span>{question}</span>
// //                     {isOpen ? (
// //                       <FaChevronUp className="shrink-0 text-gray-500" />
// //                     ) : (
// //                       <FaChevronDown className="shrink-0 text-gray-500" />
// //                     )}
// //                   </button>
// //                   {isOpen && (
// //                     <div className="px-3.5 pb-3 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
// //                       {answer}
// //                     </div>
// //                   )}
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </section>
// //       </div>
// //
// //       {/* =================================================
// //           FULL-SCREEN IMAGE GALLERY
// //           - Image uses the whole available viewport
// //           - No small centered gallery card
// //           - Left / Right keyboard arrows change photos
// //           - Escape closes the gallery
// //           ================================================= */}
// //       {showImageModal && productImages.length > 0 && (
// //         <div
// //           className="fixed inset-0 z-[999] bg-black flex flex-col overflow-hidden"
// //           role="dialog"
// //           aria-modal="true"
// //           aria-label="Product image gallery"
// //           onClick={() => setShowImageModal(false)}
// //         >
// //           {/* Top bar */}
// //           <div
// //             className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-gradient-to-b from-black/75 to-transparent"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <div className="min-w-0 text-white drop-shadow-lg">
// //               <h3 className="text-base sm:text-lg font-bold truncate">
// //                 {product.c_name}
// //               </h3>
// //               <p className="text-xs sm:text-sm text-white/75">
// //                 Photo {galleryImageIndex + 1} of {productImages.length}
// //                 <span className="hidden sm:inline"> · Use ← → to change</span>
// //               </p>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={() => setShowImageModal(false)}
// //               className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center text-3xl leading-none shadow-xl transition-transform hover:scale-105"
// //               aria-label="Close image gallery"
// //             >
// //               ×
// //             </button>
// //           </div>

// //           {/* Main full-screen photo */}
// //           <div
// //             className="flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-10 lg:px-16 pt-16 pb-28"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <img
// //               src={productImages[galleryImageIndex] || productImages[0]}
// //               alt={`${product.c_name} - image ${galleryImageIndex + 1}`}
// //               className="block max-w-[88vw] sm:max-w-[78vw] lg:max-w-[70vw] max-h-[62vh] sm:max-h-[68vh] lg:max-h-[70vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
// //               draggable="false"
// //               onError={(event) => {
// //                 event.currentTarget.onerror = null;
// //                 event.currentTarget.src =
// //                   "https://placehold.co/1600x1200/111827/ffffff?text=No+Image";
// //               }}
// //             />

// //             {/* Previous */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === 0 ? productImages.length - 1 : current - 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Previous photo"
// //               >
// //                 ‹
// //               </button>
// //             )}

// //             {/* Next */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === productImages.length - 1 ? 0 : current + 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Next photo"
// //               >
// //                 ›
// //               </button>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ProductDetails;

// // import React, {
// //   useContext,
// //   useEffect,
// //   useLayoutEffect,
// //   useMemo,
// //   useState,
// // } from "react";

// // import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

// // import toast from "react-hot-toast";

// // import {
// //   FaHeart,
// //   FaShareAlt,
// //   FaMapMarkerAlt,
// //   FaTruck,
// //   FaStore,
// //   FaShoppingCart,
// //   FaShieldAlt,
// //   FaUndo,
// //   FaStar,
// //   FaChevronDown,
// //   FaChevronUp,
// //   FaBolt,
// //   FaCheckCircle,
// //   FaClock,
// //   FaTag,
// //   FaGift,
// // } from "react-icons/fa";

// // import { API } from "../api";
// // import { Auth } from "../context/AuthContext";
// // import { CartContext } from "../context/CartContext";

// // const ProductDetails = () => {
// //   const { user } = useContext(Auth);
// //   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

// //   const { addToCart } = useContext(CartContext);
// //   const { id } = useParams();

// //   const location = useLocation();

// //   const navigate = useNavigate();

// //   const [product, setProduct] = useState(location.state?.product || null);
// //   const [allProducts, setAllProducts] = useState([]);
// //   const [openFaq, setOpenFaq] = useState(null);
// //   const [showAllRecommendations, setShowAllRecommendations] = useState(false);

// //   const [loading, setLoading] = useState(false);

// //   const [selectedAddress, setSelectedAddress] = useState(null);

// //   const [deliveryAvailable, setDeliveryAvailable] = useState(false);

// //   const [deliveryDays, setDeliveryDays] = useState(5);

// //   const [deliveryCharge, setDeliveryCharge] = useState(0);

// //   const [deliveryMessage, setDeliveryMessage] = useState("");

// //   const [deliveryLoading, setDeliveryLoading] = useState(true);

// //   const [wishlist, setWishlist] = useState(false);

// //   const [activeImage, setActiveImage] = useState(0);
// //   const [showImageModal, setShowImageModal] = useState(false);
// //   const [galleryImageIndex, setGalleryImageIndex] = useState(0);

// //   const [showHighlights, setShowHighlights] = useState(true);

// //   const [showAllDetails, setShowAllDetails] = useState(false);

// //   const [showReviews, setShowReviews] = useState(true);

// //   const [addedToCart, setAddedToCart] = useState(false);

// //   const [quantity, setQuantity] = useState(1);

// //   const [activeDetailTab, setActiveDetailTab] = useState("Specifications");

// //   // Always open Product Details at the top.
// //   useLayoutEffect(() => {
// //     window.scrollTo(0, 0);
// //     document.documentElement.scrollTop = 0;
// //     document.body.scrollTop = 0;
// //   }, [id]);

// //   // =========================================================
// //   // LOAD PRODUCT
// //   // =========================================================

// //   useEffect(() => {
// //     let active = true;

// //     const loadProduct = async () => {
// //       setLoading(true);

// //       const sameId = (a, b) => String(a ?? "") === String(b ?? "");

// //       try {
// //         // Product clicked from Design page.
// //         if (location.state?.product) {
// //           if (active) setProduct(location.state.product);
// //           return;
// //         }

// //         // Try JSON Server directly.
// //         try {
// //           const response = await API.get(`/course/${encodeURIComponent(id)}`);

// //           if (response.data && sameId(response.data.id, id)) {
// //             if (active) setProduct(response.data);
// //             return;
// //           }
// //         } catch (error) {
// //           console.log("Direct course lookup failed:", error);
// //         }

// //         // Products in the Design page can also come from the 500-product file.
// //         try {
// //           const response = await fetch("/All_Products_500.json", {
// //             cache: "no-store",
// //           });

// //           if (response.ok) {
// //             const json = await response.json();
// //             const products = Array.isArray(json) ? json : [];
// //             const found = products.find((item) => sameId(item?.id, id));

// //             if (found) {
// //               if (active) setProduct(found);
// //               return;
// //             }
// //           }
// //         } catch (error) {
// //           console.log("All_Products_500.json lookup failed:", error);
// //         }

// //         // Final database fallback: fetch all and match the ID.
// //         try {
// //           const response = await API.get("/course");
// //           const products = Array.isArray(response.data) ? response.data : [];

// //           const found = products.find((item) => sameId(item?.id, id));

// //           if (found) {
// //             if (active) setProduct(found);
// //             return;
// //           }
// //         } catch (error) {
// //           console.log("Course list fallback failed:", error);
// //         }

// //         if (active) {
// //           setProduct(null);
// //           toast.error("Product not found");
// //         }
// //       } finally {
// //         if (active) setLoading(false);
// //       }
// //     };

// //     loadProduct();

// //     return () => {
// //       active = false;
// //     };
// //   }, [id, location.state]);

// //   // =========================================================
// //   // LOAD PRODUCTS FOR "YOU MAY ALSO LIKE"
// //   // =========================================================

// //   useEffect(() => {
// //     let active = true;
// //     const loadRelatedProducts = async () => {
// //       try {
// //         const response = await API.get("/course");
// //         const products = Array.isArray(response.data) ? response.data : [];
// //         if (active) setAllProducts(products);
// //       } catch (error) {
// //         console.log("Related products loading error:", error);
// //         try {
// //           const response = await fetch("/All_Products_500.json", {
// //             cache: "no-store",
// //           });
// //           if (!response.ok) return;
// //           const json = await response.json();
// //           if (active) setAllProducts(Array.isArray(json) ? json : []);
// //         } catch (fallbackError) {
// //           console.log("Related products fallback error:", fallbackError);
// //         }
// //       }
// //     };
// //     loadRelatedProducts();
// //     return () => {
// //       active = false;
// //     };
// //   }, []);

// //   const recommendedProducts = useMemo(() => {
// //     if (!product || !Array.isArray(allProducts)) return [];

// //     const clean = (value) =>
// //       String(value ?? "")
// //         .trim()
// //         .toLowerCase();
// //     const list = (value) => {
// //       if (Array.isArray(value)) return value.map(clean).filter(Boolean);
// //       if (!value) return [];
// //       return String(value).split(/[,|]/).map(clean).filter(Boolean);
// //     };

// //     const currentId = String(product.id ?? product.productId ?? "");
// //     const currentCategory = clean(product.c_category || product.category);
// //     const currentSubCategory = clean(
// //       product.c_subCategory || product.subCategory,
// //     );
// //     const currentCollection = clean(product.c_collection || product.collection);
// //     const currentTags = list(
// //       product.c_tags || product.tags || product.keywords,
// //     );

// //     return allProducts
// //       .filter((item) => String(item?.id ?? item?.productId ?? "") !== currentId)
// //       .map((item, index) => {
// //         const category = clean(item?.c_category || item?.category);
// //         const subCategory = clean(item?.c_subCategory || item?.subCategory);
// //         const collection = clean(item?.c_collection || item?.collection);
// //         const tags = list(item?.c_tags || item?.tags || item?.keywords);

// //         let score = 0;
// //         let matchedBy = "Similar style";

// //         // Category is the main filter. This prevents unrelated products
// //         // from appearing just because they have a high rating.
// //         if (currentCategory && category === currentCategory) {
// //           score += 100;
// //           matchedBy = "Same category";
// //         } else if (currentCategory) {
// //           return null;
// //         }

// //         if (
// //           currentSubCategory &&
// //           subCategory &&
// //           subCategory === currentSubCategory
// //         ) {
// //           score += 35;
// //           matchedBy = "Very similar";
// //         }

// //         if (
// //           currentCollection &&
// //           collection &&
// //           collection === currentCollection
// //         ) {
// //           score += 25;
// //           matchedBy = "Same collection";
// //         }

// //         const commonTags = currentTags.filter((tag) => tags.includes(tag));
// //         score += commonTags.length * 8;
// //         if (commonTags.length > 0) matchedBy = "Matching style";

// //         const currentPrice = Number(product?.c_price || 0);
// //         const itemPrice = Number(item?.c_price || 0);
// //         if (currentPrice > 0 && itemPrice > 0) {
// //           const difference = Math.abs(itemPrice - currentPrice) / currentPrice;
// //           if (difference <= 0.25) score += 12;
// //           else if (difference <= 0.5) score += 5;
// //         }

// //         const rating = Number(item?.c_rating || 0);
// //         if (rating >= 4.5) score += 4;

// //         return { item, score, index, matchedBy };
// //       })
// //       .filter(Boolean)
// //       .filter(({ score }) => score >= (currentCategory ? 100 : 25))
// //       .sort((a, b) => b.score - a.score || a.index - b.index)
// //       .map(({ item, matchedBy }) => ({ ...item, __matchLabel: matchedBy }));
// //   }, [allProducts, product]);

// //   // =========================================================
// //   // LOAD ADDRESS + DELIVERY
// //   // =========================================================

// //   const loadSelectedAddress = async () => {
// //     try {
// //       setDeliveryLoading(true);

// //       const response = await API.get("/address");

// //       const addresses = Array.isArray(response.data) ? response.data : [];

// //       if (addresses.length === 0) {
// //         setSelectedAddress(null);

// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Please add a delivery address.");

// //         return;
// //       } // ONE GLOBAL SELECTED ADDRESS for the whole website.

// //       const savedAddressId = localStorage.getItem("selectedAddressId");

// //       let selected = null;

// //       if (savedAddressId) {
// //         selected = addresses.find(
// //           (address) => String(address.id) === String(savedAddressId),
// //         );
// //       }

// //       if (!selected) {
// //         selected = addresses.find((address) => address.selected === true);
// //       }

// //       if (!selected) {
// //         selected = addresses[0];
// //       }

// //       localStorage.setItem("selectedAddressId", String(selected.id));

// //       setSelectedAddress(selected);

// //       const userPincode = String(selected?.pincode || "")
// //         .trim()

// //         .replace(/\s/g, "");

// //       if (!userPincode) {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Pincode is missing from this address.");

// //         return;
// //       } // Check the selected address pincode against db.json
// //       // through the /deliverySettings endpoint.

// //       const deliveryResponse = await API.get("/deliverySettings");

// //       const settings = deliveryResponse.data;

// //       let rawPincodes = "";

// //       let matchedZone = null;

// //       if (Array.isArray(settings)) {
// //         rawPincodes = settings.flatMap(
// //           (item) =>
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [],
// //         );

// //         matchedZone = settings.find((item) => {
// //           const zonePincodes =
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [];

// //           const zoneList = (
// //             Array.isArray(zonePincodes)
// //               ? zonePincodes
// //               : String(zonePincodes).split(",")
// //           )

// //             .flatMap((value) => String(value).split(","))

// //             .map((pin) => pin.trim().replace(/\s/g, ""))

// //             .filter(Boolean);

// //           return zoneList.includes(userPincode);
// //         });
// //       } else if (typeof settings === "string") {
// //         rawPincodes = settings;
// //       } else {
// //         rawPincodes =
// //           settings?.deliveryPincodes ||
// //           settings?.pincodes ||
// //           settings?.allowedPincodes ||
// //           settings?.pincode ||
// //           [];
// //       }

// //       const allowedPincodes = (
// //         Array.isArray(rawPincodes)
// //           ? rawPincodes
// //           : String(rawPincodes).split(",")
// //       )

// //         .flatMap((value) => String(value).split(","))

// //         .map((pin) => pin.trim().replace(/\s/g, ""))

// //         .filter(Boolean);

// //       const matched = allowedPincodes.includes(userPincode);

// //       if (matched) {
// //         const days = Number(
// //           matchedZone?.deliveryDays ?? settings?.deliveryDays ?? 5,
// //         );

// //         const charge = Number(
// //           matchedZone?.deliveryCharge ?? settings?.deliveryCharge ?? 0,
// //         );

// //         setDeliveryAvailable(true);

// //         setDeliveryDays(days);

// //         setDeliveryCharge(charge);

// //         setDeliveryMessage("Delivery available");
// //       } else {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage(
// //           `Delivery is currently not available to pincode ${userPincode}.`,
// //         );
// //       }
// //     } catch (error) {
// //       console.log("Address/delivery error:", error);

// //       setDeliveryAvailable(false);

// //       setDeliveryDays(0);

// //       setDeliveryCharge(0);

// //       setDeliveryMessage(
// //         "Unable to check delivery availability. Please try again.",
// //       );
// //     } finally {
// //       setDeliveryLoading(false);
// //     }
// //   }; // =========================================================
// //   // INITIAL ADDRESS LOAD
// //   // =========================================================

// //   useEffect(() => {
// //     loadSelectedAddress();
// //   }, []); // =========================================================
// //   // RELOAD AFTER ADDRESS CHANGE
// //   // =========================================================

// //   useEffect(() => {
// //     const handleAddressUpdated = () => {
// //       loadSelectedAddress();
// //     };

// //     window.addEventListener("addressUpdated", handleAddressUpdated);

// //     return () => {
// //       window.removeEventListener("addressUpdated", handleAddressUpdated);
// //     };
// //   }, []); // =========================================================
// //   // PRODUCT IMAGES
// //   // =========================================================

// //   const productImages = useMemo(() => {
// //     if (!product) {
// //       return [];
// //     }

// //     let images = [];

// //     if (Array.isArray(product.c_imgs)) {
// //       images.push(...product.c_imgs);
// //     }

// //     if (product.c_img) {
// //       images.unshift(product.c_img);
// //     }

// //     images = images

// //       .filter(Boolean)

// //       .map((image) => String(image).trim())

// //       .filter(Boolean);

// //     images = [...new Set(images)];

// //     if (images.length === 0) {
// //       images.push("https://via.placeholder.com/600x600?text=No+Image");
// //     }

// //     return images;
// //   }, [product]); // =========================================================
// //   // RESET IMAGE
// //   // =========================================================

// //   useEffect(() => {
// //     setActiveImage(0);
// //     setGalleryImageIndex(0);
// //   }, [productImages.length]);

// //   // =========================================================
// //   // IMAGE GALLERY KEYBOARD CONTROLS
// //   // Left / Right = previous / next image
// //   // Escape = close full-screen viewer
// //   // Works for both logged-in and logged-out users
// //   // =========================================================

// //   useEffect(() => {
// //     if (productImages.length === 0) return;

// //     const handleGalleryKeyDown = (event) => {
// //       const tag = event.target?.tagName?.toLowerCase();
// //       if (
// //         tag === "input" ||
// //         tag === "textarea" ||
// //         event.target?.isContentEditable
// //       ) {
// //         return;
// //       }

// //       if (event.key === "ArrowLeft") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === 0 ? productImages.length - 1 : current - 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "ArrowRight") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === productImages.length - 1 ? 0 : current + 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "Escape" && showImageModal) {
// //         event.preventDefault();
// //         setShowImageModal(false);
// //       }
// //     };

// //     window.addEventListener("keydown", handleGalleryKeyDown);
// //     return () => window.removeEventListener("keydown", handleGalleryKeyDown);
// //   }, [productImages.length, showImageModal]);

// //   // =========================================================
// //   //
// //   // =========================================================

// //   const currentPrice = Number(product?.c_price || 0);

// //   const discountPercent = 20;

// //   const originalPrice =
// //     currentPrice > 0
// //       ? Math.round(currentPrice / (1 - discountPercent / 100))
// //       : 0;

// //   const ratingValue = Number(product?.c_rating || 4.5);
// //   const reviewCount = Number(product?.c_reviews || 120);
// //   const isHighlyRated = ratingValue >= 4.5;

// //   // Treat explicit stock/availability fields as authoritative when present.
// //   // If the product has no stock field, the fact that it loaded is used as availability.
// //   const stockValue = product?.c_stock ?? product?.stock ?? product?.quantity;
// //   const explicitAvailability =
// //     product?.c_available ??
// //     product?.available ??
// //     product?.isAvailable ??
// //     product?.inStock ??
// //     product?.c_inStock;

// //   const isProductAvailable =
// //     explicitAvailability !== undefined
// //       ? String(explicitAvailability).toLowerCase() !== "false" &&
// //         String(explicitAvailability).toLowerCase() !== "0" &&
// //         String(explicitAvailability).toLowerCase() !== "no"
// //       : stockValue !== undefined
// //         ? Number(stockValue) > 0
// //         : Boolean(product);

// //   const stockLabel =
// //     stockValue !== undefined && Number(stockValue) > 0
// //       ? `Only ${Number(stockValue).toLocaleString("en-IN")} left`
// //       : isProductAvailable
// //         ? "In stock"
// //         : "Out of stock";
// //   // =========================================================
// //   // DELIVERY DATE
// //   // =========================================================

// //   const getDeliveryDate = () => {
// //     const date = new Date();

// //     date.setDate(date.getDate() + Number(deliveryDays || 5));

// //     return date.toLocaleDateString("en-IN", {
// //       weekday: "short",

// //       day: "2-digit",

// //       month: "short",
// //     });
// //   }; // =========================================================
// //   // ADD TO CART
// //   // =========================================================

// //   const handleAddToCart = async () => {
// //     // Nothing is added when the product page opens.
// //     // Cart changes happen only when this function is called by the
// //     // Add to Cart button.
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return false;
// //     }

// //     if (!product) {
// //       toast.error("Product is not available");
// //       return false;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return false;
// //     }

// //     try {
// //       // Use the single CartContext implementation used by the Cart page.
// //       // This adds the product to /cart only because this button was clicked.
// //       await addToCart(product);

// //       setAddedToCart(true);
// //       window.dispatchEvent(new Event("cartUpdated"));

// //       toast.success("Product added to cart 🛒");
// //       return true;
// //     } catch (error) {
// //       console.error("Add to cart error:", error);

// //       if (error?.message === "LOGIN_REQUIRED") {
// //         toast.error("Please login to your account first");
// //       } else if (error?.response?.status === 404) {
// //         toast.error(
// //           "Cart not found. Please make sure JSON Server is running on port 3000.",
// //         );
// //       } else {
// //         toast.error("Unable to add to cart");
// //       }

// //       return false;
// //     }
// //   };

// //   // BUY NOW
// //   // =========================================================

// //   const handleBuyNow = async () => {
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!product) {
// //       return;
// //     }

// //     if (!selectedAddress) {
// //       toast.error("Please add a delivery address");
// //       navigate("/saved-address", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return;
// //     }

// //     // IMPORTANT:
// //     // Buy Now is a separate checkout flow.
// //     // It does NOT add/increase this product in the normal cart.
// //     const buyNowItem = {
// //       id: `buy-now-${String(product.id || product.productId)}`,
// //       userId: String(user.id || user.email || user.username || ""),
// //       productId: String(product.productId || product.id),
// //       c_name: product.c_name,
// //       c_shop: product.c_shop || "Abhira & Aura",
// //       c_collection: product.c_collection || "",
// //       c_price: Number(product.c_price || 0),
// //       c_mrp: Number(product.c_mrp || originalPrice),
// //       c_discount: `${discountPercent}% off`,
// //       c_img: product.c_img || "",
// //       c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //       c_deliveryDays: Number(deliveryDays || 5),
// //       c_deliveryCharge: Number(deliveryCharge || 0),
// //       c_returnDays: Number(product.c_returnDays || 10),
// //       c_rating: Number(product.c_rating || 4.5),
// //       c_reviews: Number(product.c_reviews || 120),
// //       qty: 1,
// //     };

// //     navigate("/checkout", {
// //       state: {
// //         buyNowItem,
// //         returnTo: location.pathname,
// //       },
// //     });
// //   };

// //   // WISHLIST
// //   // =========================================================

// //   const handleWishlist = async () => {
// //     if (!product) {
// //       return;
// //     }

// //     if (!user) {
// //       toast.error("Please login to use wishlist");
// //       navigate("/login", {
// //         state: { returnTo: location.pathname },
// //       });
// //       return;
// //     }

// //     try {
// //       const response = await API.get("/saveLater");
// //       const saved = Array.isArray(response.data) ? response.data : [];

// //       const userId = String(user.id || user.email || user.username || "");
// //       const productId = String(product.productId || product.id);

// //       // Only records explicitly marked as wishlist belong here.
// //       const wishlistItem = saved.find(
// //         (item) =>
// //           item.type === "wishlist" &&
// //           String(item.productId) === productId &&
// //           String(item.userId || "") === userId,
// //       );

// //       if (wishlistItem) {
// //         await API.delete(`/saveLater/${wishlistItem.id}`);

// //         setWishlist(false);
// //         window.dispatchEvent(new Event("wishlistUpdated"));
// //         toast.success("Removed from wishlist");
// //         return;
// //       }

// //       // Migrate an older record that was incorrectly stored in
// //       // saveLater without a type. This keeps it out of Saved for Later.
// //       const oldRecord = saved.find(
// //         (item) =>
// //           !item.type &&
// //           String(item.productId) === productId &&
// //           (!item.userId || String(item.userId) === userId),
// //       );

// //       if (oldRecord) {
// //         await API.patch(`/saveLater/${oldRecord.id}`, {
// //           type: "wishlist",
// //           userId,
// //           createdAt: oldRecord.createdAt || new Date().toISOString(),
// //         });
// //       } else {
// //         await API.post("/saveLater", {
// //           id: Date.now().toString(),
// //           type: "wishlist",
// //           userId,
// //           productId,
// //           c_name: product.c_name,
// //           c_shop: product.c_shop || "Abhira & Aura",
// //           c_collection: product.c_collection || "",
// //           c_price: Number(product.c_price || 0),
// //           c_mrp: Number(product.c_mrp || product.c_price || 0),
// //           c_discount: product.c_discount || "",
// //           c_img: product.c_img || "",
// //           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //           qty: 1,
// //           createdAt: new Date().toISOString(),
// //         });
// //       }

// //       setWishlist(true);
// //       window.dispatchEvent(new Event("wishlistUpdated"));
// //       window.dispatchEvent(new Event("cartUpdated"));
// //       toast.success("Added to wishlist ❤️");
// //     } catch (error) {
// //       console.log("Wishlist error:", error);
// //       toast.error("Unable to update wishlist");
// //     }
// //   };

// //   // =========================================================
// //   // CHECK WISHLIST
// //   // =========================================================

// //   useEffect(() => {
// //     const checkWishlist = async () => {
// //       if (!product || !user) {
// //         setWishlist(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/saveLater");
// //         const items = Array.isArray(response.data) ? response.data : [];

// //         const userId = String(user.id || user.email || user.username || "");
// //         const productId = String(product.productId || product.id);

// //         const exists = items.some(
// //           (item) =>
// //             item.type === "wishlist" &&
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setWishlist(exists);
// //       } catch (error) {
// //         console.log("Wishlist check error:", error);
// //         setWishlist(false);
// //       }
// //     };

// //     checkWishlist();
// //   }, [product, user]);

// //   // =========================================================
// //   // SHARE
// //   // =========================================================

// //   const handleShare = async () => {
// //     try {
// //       if (navigator.share) {
// //         await navigator.share({
// //           title: product.c_name,

// //           text: `Check out ${product.c_name} on Abhira & Aura`,

// //           url: window.location.href,
// //         });
// //       } else {
// //         await navigator.clipboard.writeText(window.location.href);

// //         toast.success("Product link copied");
// //       }
// //     } catch (error) {
// //       console.log("Share cancelled");
// //     }
// //   }; // =========================================================
// //   // CHANGE ADDRESS
// //   // =========================================================

// //   const handleChangeAddress = () => {
// //     navigate("/saved-address", {
// //       state: {
// //         returnTo: location.pathname,
// //       },
// //     });
// //   }; // =========================================================
// //   // CHECK WHETHER PRODUCT IS ALREADY IN CART
// //   // =========================================================

// //   useEffect(() => {
// //     const checkCartStatus = async () => {
// //       if (!product || !user) {
// //         setAddedToCart(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/cart");
// //         const cart = Array.isArray(response.data) ? response.data : [];

// //         const productId = String(product.productId || product.id);
// //         const userId = String(user.id || user.email || user.username || "");

// //         const exists = cart.some(
// //           (item) =>
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setAddedToCart(exists);
// //       } catch (error) {
// //         console.log("Cart status error:", error);
// //         setAddedToCart(false);
// //       }
// //     };

// //     checkCartStatus();
// //   }, [product, user]);

// //   useEffect(() => {
// //     const handleCartUpdated = () => {
// //       const checkCart = async () => {
// //         if (!product || !user) {
// //           setAddedToCart(false);
// //           return;
// //         }

// //         try {
// //           const response = await API.get("/cart");
// //           const cart = Array.isArray(response.data) ? response.data : [];

// //           const productId = String(product.productId || product.id);
// //           const userId = String(user.id || user.email || user.username || "");

// //           setAddedToCart(
// //             cart.some(
// //               (item) =>
// //                 String(item.productId) === productId &&
// //                 String(item.userId || "") === userId,
// //             ),
// //           );
// //         } catch (error) {
// //           console.log("Cart status update error:", error);
// //           setAddedToCart(false);
// //         }
// //       };

// //       checkCart();
// //     };

// //     window.addEventListener("cartUpdated", handleCartUpdated);

// //     return () => {
// //       window.removeEventListener("cartUpdated", handleCartUpdated);
// //     };
// //   }, [product, user]);

// //   // LOADING
// //   // =========================================================
// //   // =========================================================
// //   // LOADING / PAGE
// //   // =========================================================

// //   if (loading && !product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center">
// //                                {" "}
// //         <div className="text-center">
// //                                        {" "}
// //           <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
// //                                        {" "}
// //           <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
// //                                     Loading product...                    {" "}
// //           </p>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   if (!product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center px-4">
// //                                {" "}
// //         <div className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] p-8 text-center shadow-sm max-w-md w-full">
// //                              {" "}
// //           <p className="text-lg font-semibold">Product not found</p>
// //                            {" "}
// //           <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
// //                                     The product you are looking for is not
// //             available.                                {" "}
// //           </p>
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => navigate("/designs")}
// //             className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
// //           >
// //                                     Go Back                    {" "}
// //           </button>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-[#fff8f7] dark:bg-[#0f172a] text-gray-900 dark:text-white">
// //                        {" "}
// //       <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-3 sm:py-5">
// //                                {" "}
// //         <div className="mb-3">
// //           <Link
// //             to="/designs"
// //             className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
// //           >
// //             ← Back to designs
// //           </Link>
// //         </div>
// //         <nav
// //           aria-label="Breadcrumb"
// //           className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm mb-4 text-gray-500 dark:text-gray-400"
// //         >
// //           <Link
// //             to="/"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Home
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to="/designs"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Designs
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to={`/designs?category=${encodeURIComponent(
// //               product.c_category || "Artificial Jewellery",
// //             )}`}
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             {product.c_category || "Artificial Jewellery"}
// //           </Link>
// //           <span>/</span>
// //           <span className="font-semibold text-gray-700 dark:text-gray-200 truncate max-w-[260px]">
// //             {product.c_name}
// //           </span>
// //         </nav>
// //                                {" "}
// //         {/* =====================================================

// //             PRODUCT TOP SECTION

// //             ===================================================== */}
// //                                {" "}
// //         <div className="bg-white/95 dark:bg-[#172033] border border-[#f0e2e2] dark:border-[#33476b] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(180,120,120,0.08)]">
// //                                        {" "}
// //           <div className="grid grid-cols-1 lg:grid-cols-[54%_46%]">
// //                                                {" "}
// //             {/* =================================================
// //               IMAGE SECTION
// //               - Large active image
// //               - Clicking a thumbnail changes the large image
// //               - Clicking the large image opens full-screen viewer
// //               - Left / Right keyboard keys change photos
// //               ================================================= */}
// //             <div className="p-3 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#f0e2e2] dark:border-[#33476b]">
// //               <div className="lg:flex lg:gap-4">
// //                 {/* Vertical thumbnails on desktop */}
// //                 {productImages.length > 1 && (
// //                   <div className="hidden lg:flex w-[72px] shrink-0 flex-col items-center gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === 0 ? productImages.length - 1 : prev - 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Previous product image"
// //                     >
// //                       <FaChevronUp className="mx-auto text-xs" />
// //                     </button>

// //                     <div className="w-full flex flex-col gap-2">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-desktop-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`relative w-full h-[62px] rounded-xl overflow-hidden bg-white dark:bg-[#111827] border-2 transition-all ${
// //                             activeImage === index
// //                               ? "border-[#ef3156] ring-2 ring-[#ef3156]/20"
// //                               : "border-gray-200 dark:border-[#33476b] hover:border-[#f39aaa]"
// //                           }`}
// //                           aria-label={`View product image ${index + 1}`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                             draggable="false"
// //                             onError={(event) => {
// //                               event.currentTarget.onerror = null;
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/300x300/f8f8f8/6b7280?text=No+Image";
// //                             }}
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>

// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === productImages.length - 1 ? 0 : prev + 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Next product image"
// //                     >
// //                       <FaChevronDown className="mx-auto text-xs" />
// //                     </button>
// //                   </div>
// //                 )}

// //                 <div className="relative flex-1 min-w-0">
// //                   {/* Image actions */}
// //                   <div className="absolute top-3 right-3 z-20 flex gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={handleWishlist}
// //                       title={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       aria-label={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       className={`w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center hover:scale-105 transition ${
// //                         wishlist
// //                           ? "text-[#ef3156]"
// //                           : "text-gray-700 dark:text-gray-200 hover:text-[#ef3156]"
// //                       }`}
// //                     >
// //                       <FaHeart className={wishlist ? "fill-current" : ""} />
// //                     </button>

// //                     <button
// //                       type="button"
// //                       onClick={handleShare}
// //                       title="Share product"
// //                       aria-label="Share product"
// //                       className="w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-blue-600 transition hover:scale-105"
// //                     >
// //                       <FaShareAlt />
// //                     </button>
// //                   </div>

// //                   {/* Discount badge */}
// //                   {discountPercent > 0 && (
// //                     <span className="absolute left-3 top-3 z-10 rounded-lg bg-[#ef3156] px-3 py-1.5 text-xs sm:text-sm font-extrabold text-white shadow-md">
// //                       {discountPercent}% OFF
// //                     </span>
// //                   )}

// //                   {/* Main image */}
// //                   <button
// //                     type="button"
// //                     onClick={() => {
// //                       setGalleryImageIndex(activeImage);
// //                       setShowImageModal(true);
// //                     }}
// //                     className="group relative w-full h-[330px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#f8efed] dark:bg-[#17233a] border border-[#eadbdb] dark:border-[#33476b] overflow-hidden flex items-center justify-center cursor-zoom-in shadow-sm"
// //                   >
// //                     <img
// //                       src={productImages[activeImage] || productImages[0]}
// //                       alt={`${product.c_name} - image ${activeImage + 1}`}
// //                       className="w-full h-full object-cover object-center"
// //                       draggable="false"
// //                       onError={(event) => {
// //                         event.currentTarget.onerror = null;
// //                         event.currentTarget.src =
// //                           "https://placehold.co/1000x1000/f8f8f8/6b7280?text=No+Image";
// //                       }}
// //                     />

// //                     <span className="absolute bottom-4 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
// //                       {activeImage + 1} / {productImages.length}
// //                     </span>

// //                     {productImages.length > 1 && (
// //                       <>
// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === 0 ? productImages.length - 1 : prev - 1,
// //                             );
// //                           }}
// //                           className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ‹
// //                         </span>

// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === productImages.length - 1 ? 0 : prev + 1,
// //                             );
// //                           }}
// //                           className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ›
// //                         </span>
// //                       </>
// //                     )}
// //                   </button>

// //                   {/* Mobile thumbnails */}
// //                   {productImages.length > 1 && (
// //                     <div className="mt-3 flex lg:hidden gap-2 overflow-x-auto pb-1">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-mobile-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`w-16 h-16 shrink-0 rounded-lg overflow-hidden border-2 ${
// //                             activeImage === index
// //                               ? "border-[#ef3156]"
// //                               : "border-gray-200 dark:border-[#33476b]"
// //                           }`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //             {/* =================================================

// //                 PRODUCT INFORMATION

// //                 ================================================= */}
// //                                                {" "}
// //             <div className="relative p-4 sm:p-6 lg:p-6">
// //                                                        {" "}
// //               <div className="pr-24 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
// //                                                 {product.c_shop || "Abhira & Aura"}
// //                                                 <span className="mx-2">•</span>
// //                                              {" "}
// //                 <span className="text-emerald-600 font-semibold">
// //                                                       Verified Seller
// //                                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <h1 className="mt-2 text-lg sm:text-xl font-semibold leading-6">
// //                                                 {product.c_name}
// //                            {" "}
// //               </h1>
// //                                                        {" "}
// //               <div className="mt-3 flex items-center gap-2">
// //                                                                {" "}
// //                 <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-2 py-1 text-sm font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                    {" "}
// //                   <FaStar className="text-[11px]" />
// //                                        {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-sm text-gray-500 dark:text-gray-400">
// //                                                       {product.c_reviews || 120}{" "}
// //                   Ratings & Reviews
// //                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="mt-5">
// //                 <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
// //                   <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
// //                     ₹{currentPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="text-base sm:text-lg text-gray-500 dark:text-gray-400 line-through">
// //                     ₹{originalPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-bold">
// //                     {discountPercent}% OFF
// //                   </span>
// //                 </div>

// //                 <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 font-bold text-emerald-600 dark:text-emerald-400">
// //                     <FaCheckCircle />
// //                     Price checked
// //                   </span>
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1.5 font-bold text-blue-600 dark:text-blue-400">
// //                     <FaClock />
// //                     Delivery estimate shown below
// //                   </span>
// //                 </div>

// //                 <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
// //                   Inclusive of all applicable taxes
// //                 </p>
// //               </div>
// //               {/* =================================================

// //                   DELIVERY

// //                   ================================================= */}
// //                                                        {" "}
// //               <div className="mt-6">
// //                                                                {" "}
// //                 <h2 className="text-lg font-semibold mb-3">Delivery details</h2>
// //                                                                {" "}
// //                 {selectedAddress ? (
// //                   <div className="rounded-xl overflow-hidden border border-[#eadcdc] dark:border-[#33476b] shadow-sm bg-white dark:bg-[#111827]">
// //                                                                                {" "}
// //                     <div className="flex items-center gap-3 px-3 py-3 bg-blue-50/80 dark:bg-blue-500/10">
// //
// //                              {" "}
// //                       <FaMapMarkerAlt className="text-blue-600 shrink-0" />
// //
// //                        {" "}
// //                       <p className="text-sm flex-1 min-w-0 truncate">
// //
// //                                        {" "}
// //                         {selectedAddress.fullAddress ||
// //                           [
// //                             selectedAddress.houseNo,

// //                             selectedAddress.area,

// //                             selectedAddress.street,

// //                             selectedAddress.city,

// //                             selectedAddress.state,

// //                             selectedAddress.pincode,
// //                           ]

// //                             .filter(Boolean)

// //                             .join(", ")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                              {" "}
// //                       <button
// //                         type="button"
// //                         onClick={handleChangeAddress}
// //                         className="text-blue-600 dark:text-blue-400 font-bold text-sm whitespace-nowrap hover:underline"
// //                       >
// //                                                                         Change
// //
// //                                  {" "}
// //                       </button>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div
// //                       className={`flex items-center justify-between gap-3 px-3 py-2.5 border-t ${
// //                         isProductAvailable
// //                           ? "bg-emerald-50/70 dark:bg-emerald-500/10"
// //                           : "bg-red-50/70 dark:bg-red-500/10"
// //                       }`}
// //                     >
// //                       <div className="flex items-center gap-2 min-w-0">
// //                         <span
// //                           className={`h-2.5 w-2.5 rounded-full shrink-0 ${
// //                             isProductAvailable ? "bg-emerald-500" : "bg-red-500"
// //                           }`}
// //                         />
// //                         <span
// //                           className={`text-sm font-bold ${
// //                             isProductAvailable
// //                               ? "text-emerald-700 dark:text-emerald-400"
// //                               : "text-red-700 dark:text-red-400"
// //                           }`}
// //                         >
// //                           Product{" "}
// //                           {isProductAvailable ? "available" : "unavailable"}
// //                         </span>
// //                       </div>
// //                       <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
// //                         {stockLabel}
// //                       </span>
// //                     </div>
// //                     {deliveryLoading ? (
// //                       <div className="px-3 py-3 text-sm text-gray-500">
// //                                                                         Checking
// //                         delivery                         availability...
// //                                                            {" "}
// //                       </div>
// //                     ) : deliveryAvailable ? (
// //                       <>
// //
// //                                        {" "}
// //                         <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaTruck className="text-gray-600" />
// //
// //                                {" "}
// //                           <strong className="text-sm">
// //
// //                                 Delivery by                            {" "}
// //                             {getDeliveryDate()}
// //                                              {" "}
// //                           </strong>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                        {" "}
// //                         <div className="flex items-start gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaStore className="text-gray-600 mt-1" />
// //
// //                                      {" "}
// //                           <div>
// //
// //                                                            {" "}
// //                             <p className="text-sm font-medium">
// //
// //                                         Fulfilled by
// //                                 {product.c_shop || "Abhira & Aura"}
// //
// //                                                  {" "}
// //                             </p>
// //
// //                                                            {" "}
// //                             <p className="text-xs text-gray-500 mt-0.5">
// //
// //                                         Secure packaging and
// //                                         delivery
// //                                                      {" "}
// //                             </p>
// //
// //                                                        {" "}
// //                           </div>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                    {" "}
// //                       </>
// //                     ) : (
// //                       <div className="px-3 py-3 border-t border-red-200 bg-red-50 dark:bg-red-500/10">
// //
// //                                        {" "}
// //                         <p className="text-sm font-semibold text-red-600">
// //
// //                           Delivery not available
// //                                                                    {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <p className="text-xs text-red-500 mt-1">
// //                                                                              {" "}
// //                           {deliveryMessage}
// //                                                              {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <button
// //                           type="button"
// //                           onClick={handleChangeAddress}
// //                           className="mt-2 text-blue-600 font-semibold text-sm"
// //                         >
// //
// //                           Change Address
// //                                                            {" "}
// //                         </button>
// //
// //                                    {" "}
// //                       </div>
// //                     )}
// //                                                                            {" "}
// //                   </div>
// //                 ) : (
// //                   <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-500/10 p-3">
// //                                                                                {" "}
// //                     <p className="text-sm font-semibold text-red-600">
// //                                                                   No delivery
// //                       address
// //                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <button
// //                       type="button"
// //                       onClick={handleChangeAddress}
// //                       className="mt-2 text-blue-600 font-semibold text-sm"
// //                     >
// //                                                                   Add address
// //                                                            {" "}
// //                     </button>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               {/* =================================================

// //                   CART / BUY BUTTONS

// //                   ================================================= */}
// //                                                        {" "}
// //               {!isAdmin && (
// //                 <div className="grid grid-cols-2 gap-2 mt-5">
// //                   <button
// //                     type="button"
// //                     onClick={
// //                       addedToCart && user
// //                         ? () => navigate("/cart")
// //                         : handleAddToCart
// //                     }
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? addedToCart && user
// //                           ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
// //                           : "border-gray-300 dark:border-[#4a5f82] bg-white dark:bg-[#263653] hover:bg-gray-50 dark:hover:bg-[#30415f]"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200"
// //                     }`}
// //                   >
// //                     <FaShoppingCart />
// //                     {!isProductAvailable
// //                       ? "Out of Stock"
// //                       : user && addedToCart
// //                         ? "Go to cart"
// //                         : "Add to Cart"}
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={handleBuyNow}
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed"
// //                     }`}
// //                   >
// //                     <FaBolt />
// //                     {isProductAvailable
// //                       ? `Buy at ₹ ${currentPrice.toLocaleString("en-IN")}`
// //                       : "Currently unavailable"}
// //                   </button>
// //                 </div>
// //               )}
// //                                                    {" "}
// //             </div>
// //                                            {" "}
// //           </div>
// //                                    {" "}
// //         </div>
// //                                 {/* Mobile quick-buy bar */}
// //         {/* =====================================================

// //             HIGHLIGHTS

// //             ===================================================== */}
// //                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden transition-colors duration-200">
// //                    {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowHighlights(!showHighlights)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition-colors"
// //           >
// //                        {" "}
// //             <div>
// //                            {" "}
// //               <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
// //                                 Highlights              {" "}
// //               </h2>
// //                            {" "}
// //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //                                 Important product information              {" "}
// //               </p>
// //                          {" "}
// //             </div>
// //                        {" "}
// //             <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-gray-700 dark:text-gray-200">
// //                            {" "}
// //               {showHighlights ? <FaChevronUp /> : <FaChevronDown />}
// //                {" "}
// //             </span>
// //                      {" "}
// //           </button>
// //                    {" "}
// //           {showHighlights && (
// //             <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-blue-50 dark:bg-[#172b4d] border border-blue-100 dark:border-blue-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaTruck className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Fast Delivery                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Delivery based on your pincode.
// //                      {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-green-50 dark:bg-[#143326] border border-green-100 dark:border-green-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaUndo className="text-green-600 dark:text-green-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Easy Returns                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     {product.c_returnDays || 10}-day return
// //                   option.                {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-red-50 dark:bg-[#3a2026] border border-red-100 dark:border-red-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaHeart className="text-red-500 dark:text-red-400 text-lg" />
// //                              {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Wishlist                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Save this design for later.
// //                    {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-gray-100 dark:bg-[#202b3d] border border-gray-200 dark:border-gray-700 transition-colors duration-200">
// //                                {" "}
// //                 <FaShieldAlt className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Secure Shopping                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Safe and simple shopping experience.
// //                          {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                          {" "}
// //             </div>
// //           )}
// //                  {" "}
// //         </div>
// //                {" "}
// //         {/* =====================================================

// //             ALL DETAILS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowAllDetails(!showAllDetails)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-lg font-semibold">All details</h2>
// //                                        {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                                        {" "}
// //               {showAllDetails ? <FaChevronUp /> : <FaChevronDown />}
// //                                        {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showAllDetails && (
// //             <div className="px-5 pb-5">
// //                                                        {" "}
// //               <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-[#33476b] pb-3">
// //                                                                {" "}
// //                 {["Specifications", "Description", "Manufacturer info"].map(
// //                   (tab) => (
// //                     <button
// //                       key={tab}
// //                       type="button"
// //                       onClick={() => setActiveDetailTab(tab)}
// //                       className={`px-3 py-2 rounded-lg text-sm border transition ${
// //                         activeDetailTab === tab
// //                           ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white font-semibold"
// //                           : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-[#1f2e45] dark:text-gray-300 dark:border-[#33476b]"
// //                       }`}
// //                     >
// //                                                                   {tab}
// //                                                    {" "}
// //                     </button>
// //                   ),
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="pt-5">
// //                                                                {" "}
// //                 {activeDetailTab === "Specifications" && (
// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Product Name</p>
// //
// //                         <p className="mt-1 font-semibold">{product.c_name}</p>
// //
// //                        {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Shop</p>
// //
// //                        {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_shop || "Abhira & Aura"}
// //                                                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Collection</p>
// //                                                                                {" "}
// //                       <p className="mt-1 font-semibold">
// //
// //                                         {product.c_collection || "recently"}
// //
// //                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Price</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                         ₹
// //                                           {currentPrice.toLocaleString("en-IN")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Rating</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_rating || 4.5} ★
// //                                                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Reviews</p>
// //
// //                            {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_reviews || 120}
// //                                                              {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Description" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
// //
// //                              {" "}
// //                       {product.c_description ||
// //                         product.description ||
// //                         "This product is available from the selected seller. Product details and specifications are shown above."}
// //
// //                          {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Manufacturer info" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-xs text-gray-500">
// //                                                                   Manufacturer /
// //                       Seller
// //                                {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-1 font-semibold">
// //
// //                              {" "}
// //                       {product.c_manufacturer ||
// //                         product.manufacturer ||
// //                         product.c_shop ||
// //                         "Abhira & Aura"}
// //
// //                          {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-3 text-sm text-gray-500">
// //                                                                   Seller
// //                       information provided by the                       product
// //                       database.                                        {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================

// //             RATINGS & REVIEWS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 mb-28 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowReviews(!showReviews)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-xl sm:text-2xl font-bold">
// //                                                 Ratings and reviews
// //                                {" "}
// //               </h2>
// //                                                    {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                          {" "}
// //               {showReviews ? <FaChevronUp /> : <FaChevronDown />}
// //                                    {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showReviews && (
// //             <div className="px-5 pb-6">
// //                                           {/* Rating summary */}
// //                          {" "}
// //               <div className="flex flex-wrap items-center gap-3">
// //                                                                {" "}
// //                 <span className="text-2xl sm:text-3xl font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-green-600 text-xl">★</span>               {" "}
// //                                {" "}
// //                 <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-medium">
// //                                                       Very Good                {" "}
// //                                  {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
// //                                                 based on{" "}
// //                 {product.c_reviews || 120} ratings by ✓                 Verified
// //                 Buyers                            {" "}
// //               </p>
// //                                           {/* Rating tags */}
// //                      {" "}
// //               <div className="flex flex-wrap gap-2 mt-5">
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Design&nbsp;
// //                       <strong>{product.c_rating || 4.4} ★</strong>
// //                                                      {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Value for Money&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.2} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Material Quality&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.4} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Durability&nbsp;
// //                           <strong>{product.c_rating || 4.4} ★</strong>
// //                                                          {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                          {" "}
// //               {/* Review cards - horizontally scrollable */}
// //                                    {" "}
// //               <div className="relative mt-5">
// //                                                                {" "}
// //                 <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin snap-x snap-mandatory">
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               3
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Nice</strong>
// //                                                        {" "}
// //                       </div>
// //
// //                              {" "}
// //                       <span className="text-sm text-gray-500">
// //                                                                         4 months
// //                         ago
// //                                        {" "}
// //                       </span>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Chen Long</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Customer
// //                       review for this product.
// //                                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               5
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Simply awesome</strong>
// //                                                                  {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   First time
// //                       using this product and                       happy with
// //                       the design.                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               4
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Good quality</strong>
// //                                                                {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Good product
// //                       quality and attractive                       finish.
// //                                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                    {" "}
// //                 </div>
// //                                                                {" "}
// //                 <div className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#263653] shadow-lg border border-gray-200 dark:border-[#33476b] items-center justify-center text-2xl">
// //                                                       ›
// //                          {" "}
// //                 </div>
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================
// //             YOU MAY ALSO LIKE — ONLY SIMILAR PRODUCTS
// //             ===================================================== */}
// //         {recommendedProducts.length > 0 && (
// //           <section className="mt-6 bg-white dark:bg-[#172033] rounded-2xl border border-[#eadfe1] dark:border-[#33476b] shadow-sm overflow-hidden">
// //             <div className="px-4 sm:px-6 pt-5 pb-4 border-b border-[#f1e7e8] dark:border-[#33476b]">
// //               <div className="flex items-end justify-between gap-4">
// //                 <div>
// //                   <div className="flex items-center gap-2 mb-1.5">
// //                     <span className="inline-flex items-center rounded-full bg-[#fff0f3] dark:bg-[#e51f4b]/10 text-[#e51f4b] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
// //                       <FaGift className="mr-1.5 text-[9px]" /> Similar products
// //                     </span>
// //                     <span className="text-[11px] text-gray-400 font-medium">
// //                       {recommendedProducts.length} matching styles
// //                     </span>
// //                   </div>
// //                   <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white">
// //                     You may also like
// //                   </h2>
// //                   <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
// //                     Only products similar to the one you are viewing.
// //                   </p>
// //                 </div>
// //                 {recommendedProducts.length > 6 && (
// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       setShowAllRecommendations((current) => !current)
// //                     }
// //                     className="shrink-0 text-xs sm:text-sm font-extrabold text-[#e51f4b] hover:bg-[#fff0f3] dark:hover:bg-[#e51f4b]/10 rounded-full px-3 py-2 transition-colors"
// //                   >
// //                     {showAllRecommendations
// //                       ? "Show Less ↑"
// //                       : `View All (${recommendedProducts.length}) →`}
// //                   </button>
// //                 )}
// //               </div>
// //             </div>

// //             {!showAllRecommendations ? (
// //               <div className="px-4 sm:px-6 py-5 overflow-hidden">
// //                 <div className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory scrollbar-thin">
// //                   {recommendedProducts.slice(0, 6).map((item, index) => {
// //                     const itemImage =
// //                       item?.c_img ||
// //                       (Array.isArray(item?.c_imgs) ? item.c_imgs[0] : "") ||
// //                       (Array.isArray(item?.images) ? item.images[0] : "") ||
// //                       "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                     const itemPrice = Number(item?.c_price || 0);
// //                     const itemRating = Number(item?.c_rating || 4.5);
// //                     const itemReviews = Number(item?.c_reviews || 0);
// //                     const itemMrp = Number(
// //                       item?.c_mrp ||
// //                         (itemPrice > 0 ? Math.round(itemPrice / 0.8) : 0),
// //                     );
// //                     const itemDiscount =
// //                       itemMrp > itemPrice && itemPrice > 0
// //                         ? Math.round(((itemMrp - itemPrice) / itemMrp) * 100)
// //                         : 20;
// //                     return (
// //                       <button
// //                         key={String(item?.id ?? item?.productId)}
// //                         type="button"
// //                         onClick={() => {
// //                           setShowAllRecommendations(false);
// //                           navigate(`/details/${item?.id ?? item?.productId}`, {
// //                             state: { product: item },
// //                           });
// //                         }}
// //                         className="group flex-none w-[175px] sm:w-[190px] lg:w-[205px] snap-start text-left rounded-xl border border-[#e9e1e2] dark:border-[#33476b] bg-white dark:bg-[#172033] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
// //                       >
// //                         <div className="relative aspect-square bg-[#faf2f2] overflow-hidden">
// //                           <img
// //                             src={itemImage}
// //                             alt={item?.c_name || "Similar product"}
// //                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
// //                             onError={(event) => {
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                             }}
// //                           />
// //                           {index === 0 && (
// //                             <span className="absolute left-2 top-2 rounded-md bg-white/95 px-2 py-1 text-[9px] font-extrabold text-[#e51f4b] shadow-sm">
// //                               BEST MATCH
// //                             </span>
// //                           )}
// //                           <span className="absolute right-2 top-2 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#e51f4b] shadow-sm">
// //                             <FaHeart className="text-xs" />
// //                           </span>
// //                         </div>
// //                         <div className="p-3">
// //                           <p className="font-bold text-[13px] text-gray-800 dark:text-white truncate">
// //                             {item?.c_name || "Handmade Product"}
// //                           </p>
// //                           <p className="mt-0.5 text-[10px] text-gray-400 truncate">
// //                             {item?.__matchLabel || "Similar style"}
// //                           </p>
// //                           <div className="mt-1.5 flex items-center gap-1.5 text-xs">
// //                             <span className="text-[#f59e0b] font-extrabold">
// //                               ★ {itemRating.toFixed(1)}
// //                             </span>
// //                             {itemReviews > 0 && (
// //                               <span className="text-gray-400">
// //                                 ({itemReviews})
// //                               </span>
// //                             )}
// //                           </div>
// //                           <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
// //                             <span className="font-extrabold text-base text-gray-900 dark:text-white">
// //                               ₹{itemPrice.toLocaleString("en-IN")}
// //                             </span>
// //                             {itemMrp > itemPrice && (
// //                               <span className="text-[11px] text-gray-400 line-through">
// //                                 ₹{itemMrp.toLocaleString("en-IN")}
// //                               </span>
// //                             )}
// //                           </div>
// //                           <span className="inline-flex mt-2 rounded-md bg-[#ffe1e7] text-[#e51f4b] px-1.5 py-1 text-[9px] font-extrabold">
// //                             {itemDiscount}% OFF
// //                           </span>
// //                         </div>
// //                       </button>
// //                     );
// //                   })}
// //                 </div>
// //                 {recommendedProducts.length > 6 && (
// //                   <p className="mt-3 text-center text-[10px] text-gray-400">
// //                     Swipe horizontally to see more similar products
// //                   </p>
// //                 )}
// //               </div>
// //             ) : (
// //               <div className="px-4 sm:px-6 py-5">
// //                 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
// //                   {recommendedProducts.map((item, index) => {
// //                     const itemImage =
// //                       item?.c_img ||
// //                       (Array.isArray(item?.c_imgs) ? item.c_imgs[0] : "") ||
// //                       (Array.isArray(item?.images) ? item.images[0] : "") ||
// //                       "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                     const itemPrice = Number(item?.c_price || 0);
// //                     const itemRating = Number(item?.c_rating || 4.5);
// //                     const itemReviews = Number(item?.c_reviews || 0);
// //                     const itemMrp = Number(
// //                       item?.c_mrp ||
// //                         (itemPrice > 0 ? Math.round(itemPrice / 0.8) : 0),
// //                     );
// //                     const itemDiscount =
// //                       itemMrp > itemPrice && itemPrice > 0
// //                         ? Math.round(((itemMrp - itemPrice) / itemMrp) * 100)
// //                         : 20;
// //                     return (
// //                       <button
// //                         key={String(item?.id ?? item?.productId)}
// //                         type="button"
// //                         onClick={() =>
// //                           navigate(`/details/${item?.id ?? item?.productId}`, {
// //                             state: { product: item },
// //                           })
// //                         }
// //                         className="group text-left rounded-xl border border-[#e9e1e2] dark:border-[#33476b] bg-white dark:bg-[#172033] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
// //                       >
// //                         <div className="relative aspect-square bg-[#faf2f2] overflow-hidden">
// //                           <img
// //                             src={itemImage}
// //                             alt={item?.c_name || "Similar product"}
// //                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
// //                             onError={(event) => {
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                             }}
// //                           />
// //                           <span className="absolute right-2 top-2 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#e51f4b] shadow-sm">
// //                             <FaHeart className="text-xs" />
// //                           </span>
// //                         </div>
// //                         <div className="p-3">
// //                           <p className="font-bold text-[13px] text-gray-800 dark:text-white truncate">
// //                             {item?.c_name || "Handmade Product"}
// //                           </p>
// //                           <p className="mt-0.5 text-[10px] text-gray-400 truncate">
// //                             {item?.__matchLabel || "Similar style"}
// //                           </p>
// //                           <div className="mt-1.5 flex items-center gap-1.5 text-xs">
// //                             <span className="text-[#f59e0b] font-extrabold">
// //                               ★ {itemRating.toFixed(1)}
// //                             </span>
// //                             {itemReviews > 0 && (
// //                               <span className="text-gray-400">
// //                                 ({itemReviews})
// //                               </span>
// //                             )}
// //                           </div>
// //                           <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
// //                             <span className="font-extrabold text-base text-gray-900 dark:text-white">
// //                               ₹{itemPrice.toLocaleString("en-IN")}
// //                             </span>
// //                             {itemMrp > itemPrice && (
// //                               <span className="text-[11px] text-gray-400 line-through">
// //                                 ₹{itemMrp.toLocaleString("en-IN")}
// //                               </span>
// //                             )}
// //                           </div>
// //                           <span className="inline-flex mt-2 rounded-md bg-[#ffe1e7] text-[#e51f4b] px-1.5 py-1 text-[9px] font-extrabold">
// //                             {itemDiscount}% OFF
// //                           </span>
// //                         </div>
// //                       </button>
// //                     );
// //                   })}
// //                 </div>
// //               </div>
// //             )}
// //           </section>
// //         )}
// //         {/* =====================================================
// //             FREQUENTLY ASKED QUESTIONS
// //             ===================================================== */}
// //         <section className="mt-5 mb-10 bg-white dark:bg-[#172033] rounded-2xl border border-[#f0e3e4] dark:border-[#33476b] shadow-sm overflow-hidden">
// //           <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between">
// //             <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
// //               Frequently Asked Questions
// //             </h2>
// //             <button
// //               type="button"
// //               onClick={() => setOpenFaq(openFaq === "all" ? null : "all")}
// //               className="text-sm font-bold text-[#e51f4b] hover:text-[#c9153d]"
// //             >
// //               View All →
// //             </button>
// //           </div>
// //           <div className="px-4 sm:px-5 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
// //             {[
// //               [
// //                 "Is this product handmade?",
// //                 "Yes. This product is presented as part of the handmade collection.",
// //               ],
// //               [
// //                 "Can I return this product?",
// //                 "Return eligibility depends on the return policy shown on the product and order.",
// //               ],
// //               [
// //                 "What is the delivery time?",
// //                 `Delivery is generally available in ${deliveryDays || 5} days when your selected address is serviceable.`,
// //               ],
// //               [
// //                 "Is gift wrapping available?",
// //                 "Gift wrapping availability can vary by product and order.",
// //               ],
// //             ].map(([question, answer], index) => {
// //               const isOpen = openFaq === index || openFaq === "all";
// //               return (
// //                 <div
// //                   key={question}
// //                   className="rounded-lg border border-[#ececec] dark:border-[#33476b] overflow-hidden"
// //                 >
// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       setOpenFaq(isOpen && openFaq !== "all" ? null : index)
// //                     }
// //                     className="w-full min-h-[42px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100"
// //                   >
// //                     <span>{question}</span>
// //                     {isOpen ? (
// //                       <FaChevronUp className="shrink-0 text-gray-500" />
// //                     ) : (
// //                       <FaChevronDown className="shrink-0 text-gray-500" />
// //                     )}
// //                   </button>
// //                   {isOpen && (
// //                     <div className="px-3.5 pb-3 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
// //                       {answer}
// //                     </div>
// //                   )}
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </section>
// //       </div>
// //
// //       {/* =================================================
// //           FULL-SCREEN IMAGE GALLERY
// //           - Image uses the whole available viewport
// //           - No small centered gallery card
// //           - Left / Right keyboard arrows change photos
// //           - Escape closes the gallery
// //           ================================================= */}
// //       {showImageModal && productImages.length > 0 && (
// //         <div
// //           className="fixed inset-0 z-[999] bg-black flex flex-col overflow-hidden"
// //           role="dialog"
// //           aria-modal="true"
// //           aria-label="Product image gallery"
// //           onClick={() => setShowImageModal(false)}
// //         >
// //           {/* Top bar */}
// //           <div
// //             className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-gradient-to-b from-black/75 to-transparent"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <div className="min-w-0 text-white drop-shadow-lg">
// //               <h3 className="text-base sm:text-lg font-bold truncate">
// //                 {product.c_name}
// //               </h3>
// //               <p className="text-xs sm:text-sm text-white/75">
// //                 Photo {galleryImageIndex + 1} of {productImages.length}
// //                 <span className="hidden sm:inline"> · Use ← → to change</span>
// //               </p>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={() => setShowImageModal(false)}
// //               className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center text-3xl leading-none shadow-xl transition-transform hover:scale-105"
// //               aria-label="Close image gallery"
// //             >
// //               ×
// //             </button>
// //           </div>

// //           {/* Main full-screen photo */}
// //           <div
// //             className="flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-10 lg:px-16 pt-16 pb-28"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <img
// //               src={productImages[galleryImageIndex] || productImages[0]}
// //               alt={`${product.c_name} - image ${galleryImageIndex + 1}`}
// //               className="block max-w-[88vw] sm:max-w-[78vw] lg:max-w-[70vw] max-h-[62vh] sm:max-h-[68vh] lg:max-h-[70vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
// //               draggable="false"
// //               onError={(event) => {
// //                 event.currentTarget.onerror = null;
// //                 event.currentTarget.src =
// //                   "https://placehold.co/1600x1200/111827/ffffff?text=No+Image";
// //               }}
// //             />

// //             {/* Previous */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === 0 ? productImages.length - 1 : current - 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Previous photo"
// //               >
// //                 ‹
// //               </button>
// //             )}

// //             {/* Next */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === productImages.length - 1 ? 0 : current + 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Next photo"
// //               >
// //                 ›
// //               </button>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ProductDetails;

// // import React, {
// //   useContext,
// //   useEffect,
// //   useLayoutEffect,
// //   useMemo,
// //   useState,
// // } from "react";

// // import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

// // import toast from "react-hot-toast";

// // import {
// //   FaHeart,
// //   FaShareAlt,
// //   FaMapMarkerAlt,
// //   FaTruck,
// //   FaStore,
// //   FaShoppingCart,
// //   FaShieldAlt,
// //   FaUndo,
// //   FaStar,
// //   FaChevronDown,
// //   FaChevronUp,
// //   FaBolt,
// //   FaCheckCircle,
// //   FaClock,
// //   FaTag,
// //   FaGift,
// // } from "react-icons/fa";

// // import { API } from "../api";
// // import { Auth } from "../context/AuthContext";
// // import { CartContext } from "../context/CartContext";

// // const ProductDetails = () => {
// //   const { user } = useContext(Auth);
// //   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

// //   const { addToCart } = useContext(CartContext);
// //   const { id } = useParams();

// //   const location = useLocation();

// //   const navigate = useNavigate();

// //   const [product, setProduct] = useState(location.state?.product || null);
// //   const [allProducts, setAllProducts] = useState([]);
// //   const [openFaq, setOpenFaq] = useState(null);
// //   const [showAllRecommendations, setShowAllRecommendations] = useState(false);

// //   const [loading, setLoading] = useState(false);

// //   const [selectedAddress, setSelectedAddress] = useState(null);

// //   const [deliveryAvailable, setDeliveryAvailable] = useState(false);

// //   const [deliveryDays, setDeliveryDays] = useState(5);

// //   const [deliveryCharge, setDeliveryCharge] = useState(0);

// //   const [deliveryMessage, setDeliveryMessage] = useState("");

// //   const [deliveryLoading, setDeliveryLoading] = useState(true);

// //   const [wishlist, setWishlist] = useState(false);

// //   const [activeImage, setActiveImage] = useState(0);
// //   const [showImageModal, setShowImageModal] = useState(false);
// //   const [galleryImageIndex, setGalleryImageIndex] = useState(0);

// //   const [showHighlights, setShowHighlights] = useState(true);

// //   const [showAllDetails, setShowAllDetails] = useState(false);

// //   const [showReviews, setShowReviews] = useState(true);

// //   const [addedToCart, setAddedToCart] = useState(false);

// //   const [quantity, setQuantity] = useState(1);

// //   const [activeDetailTab, setActiveDetailTab] = useState("Specifications");

// //   // Always open Product Details at the top.
// //   useLayoutEffect(() => {
// //     window.scrollTo(0, 0);
// //     document.documentElement.scrollTop = 0;
// //     document.body.scrollTop = 0;
// //   }, [id]);

// //   // =========================================================
// //   // LOAD PRODUCT
// //   // =========================================================

// //   useEffect(() => {
// //     let active = true;

// //     const loadProduct = async () => {
// //       setLoading(true);

// //       const sameId = (a, b) => String(a ?? "") === String(b ?? "");

// //       try {
// //         // Product clicked from Design page.
// //         if (location.state?.product) {
// //           if (active) setProduct(location.state.product);
// //           return;
// //         }

// //         // Try JSON Server directly.
// //         try {
// //           const response = await API.get(`/course/${encodeURIComponent(id)}`);

// //           if (response.data && sameId(response.data.id, id)) {
// //             if (active) setProduct(response.data);
// //             return;
// //           }
// //         } catch (error) {
// //           console.log("Direct course lookup failed:", error);
// //         }

// //         // Products in the Design page can also come from the 500-product file.
// //         try {
// //           const response = await fetch("/All_Products_500.json", {
// //             cache: "no-store",
// //           });

// //           if (response.ok) {
// //             const json = await response.json();
// //             const products = Array.isArray(json) ? json : [];
// //             const found = products.find((item) => sameId(item?.id, id));

// //             if (found) {
// //               if (active) setProduct(found);
// //               return;
// //             }
// //           }
// //         } catch (error) {
// //           console.log("All_Products_500.json lookup failed:", error);
// //         }

// //         // Final database fallback: fetch all and match the ID.
// //         try {
// //           const response = await API.get("/course");
// //           const products = Array.isArray(response.data) ? response.data : [];

// //           const found = products.find((item) => sameId(item?.id, id));

// //           if (found) {
// //             if (active) setProduct(found);
// //             return;
// //           }
// //         } catch (error) {
// //           console.log("Course list fallback failed:", error);
// //         }

// //         if (active) {
// //           setProduct(null);
// //           toast.error("Product not found");
// //         }
// //       } finally {
// //         if (active) setLoading(false);
// //       }
// //     };

// //     loadProduct();

// //     return () => {
// //       active = false;
// //     };
// //   }, [id, location.state]);

// //   // =========================================================
// //   // LOAD PRODUCTS FOR "YOU MAY ALSO LIKE"
// //   // =========================================================

// //   useEffect(() => {
// //     let active = true;
// //     const loadRelatedProducts = async () => {
// //       try {
// //         const response = await API.get("/course");
// //         const products = Array.isArray(response.data) ? response.data : [];
// //         if (active) setAllProducts(products);
// //       } catch (error) {
// //         console.log("Related products loading error:", error);
// //         try {
// //           const response = await fetch("/All_Products_500.json", {
// //             cache: "no-store",
// //           });
// //           if (!response.ok) return;
// //           const json = await response.json();
// //           if (active) setAllProducts(Array.isArray(json) ? json : []);
// //         } catch (fallbackError) {
// //           console.log("Related products fallback error:", fallbackError);
// //         }
// //       }
// //     };
// //     loadRelatedProducts();
// //     return () => {
// //       active = false;
// //     };
// //   }, []);

// //   const recommendedProducts = useMemo(() => {
// //     if (!product || !Array.isArray(allProducts)) return [];

// //     const clean = (value) =>
// //       String(value ?? "")
// //         .trim()
// //         .toLowerCase();
// //     const list = (value) => {
// //       if (Array.isArray(value)) return value.map(clean).filter(Boolean);
// //       if (!value) return [];
// //       return String(value).split(/[,|]/).map(clean).filter(Boolean);
// //     };

// //     const currentId = String(product.id ?? product.productId ?? "");
// //     const currentCategory = clean(product.c_category || product.category);
// //     const currentSubCategory = clean(
// //       product.c_subCategory || product.subCategory,
// //     );
// //     const currentCollection = clean(product.c_collection || product.collection);
// //     const currentTags = list(
// //       product.c_tags || product.tags || product.keywords,
// //     );

// //     return allProducts
// //       .filter((item) => String(item?.id ?? item?.productId ?? "") !== currentId)
// //       .map((item, index) => {
// //         const category = clean(item?.c_category || item?.category);
// //         const subCategory = clean(item?.c_subCategory || item?.subCategory);
// //         const collection = clean(item?.c_collection || item?.collection);
// //         const tags = list(item?.c_tags || item?.tags || item?.keywords);

// //         let score = 0;
// //         let matchedBy = "Similar style";

// //         // Category is the main filter. This prevents unrelated products
// //         // from appearing just because they have a high rating.
// //         if (currentCategory && category === currentCategory) {
// //           score += 100;
// //           matchedBy = "Same category";
// //         } else if (currentCategory) {
// //           return null;
// //         }

// //         if (
// //           currentSubCategory &&
// //           subCategory &&
// //           subCategory === currentSubCategory
// //         ) {
// //           score += 35;
// //           matchedBy = "Very similar";
// //         }

// //         if (
// //           currentCollection &&
// //           collection &&
// //           collection === currentCollection
// //         ) {
// //           score += 25;
// //           matchedBy = "Same collection";
// //         }

// //         const commonTags = currentTags.filter((tag) => tags.includes(tag));
// //         score += commonTags.length * 8;
// //         if (commonTags.length > 0) matchedBy = "Matching style";

// //         const currentPrice = Number(product?.c_price || 0);
// //         const itemPrice = Number(item?.c_price || 0);
// //         if (currentPrice > 0 && itemPrice > 0) {
// //           const difference = Math.abs(itemPrice - currentPrice) / currentPrice;
// //           if (difference <= 0.25) score += 12;
// //           else if (difference <= 0.5) score += 5;
// //         }

// //         const rating = Number(item?.c_rating || 0);
// //         if (rating >= 4.5) score += 4;

// //         return { item, score, index, matchedBy };
// //       })
// //       .filter(Boolean)
// //       .filter(({ score }) => score >= (currentCategory ? 100 : 25))
// //       .sort((a, b) => b.score - a.score || a.index - b.index)
// //       .map(({ item, matchedBy }) => ({ ...item, __matchLabel: matchedBy }));
// //   }, [allProducts, product]);

// //   // =========================================================
// //   // LOAD ADDRESS + DELIVERY
// //   // =========================================================

// //   const loadSelectedAddress = async () => {
// //     try {
// //       setDeliveryLoading(true);

// //       const response = await API.get("/address");

// //       const addresses = Array.isArray(response.data) ? response.data : [];

// //       if (addresses.length === 0) {
// //         setSelectedAddress(null);

// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Please add a delivery address.");

// //         return;
// //       } // ONE GLOBAL SELECTED ADDRESS for the whole website.

// //       const savedAddressId = localStorage.getItem("selectedAddressId");

// //       let selected = null;

// //       if (savedAddressId) {
// //         selected = addresses.find(
// //           (address) => String(address.id) === String(savedAddressId),
// //         );
// //       }

// //       if (!selected) {
// //         selected = addresses.find((address) => address.selected === true);
// //       }

// //       if (!selected) {
// //         selected = addresses[0];
// //       }

// //       localStorage.setItem("selectedAddressId", String(selected.id));

// //       setSelectedAddress(selected);

// //       const userPincode = String(selected?.pincode || "")
// //         .trim()

// //         .replace(/\s/g, "");

// //       if (!userPincode) {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage("Pincode is missing from this address.");

// //         return;
// //       } // Check the selected address pincode against db.json
// //       // through the /deliverySettings endpoint.

// //       const deliveryResponse = await API.get("/deliverySettings");

// //       const settings = deliveryResponse.data;

// //       let rawPincodes = "";

// //       let matchedZone = null;

// //       if (Array.isArray(settings)) {
// //         rawPincodes = settings.flatMap(
// //           (item) =>
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [],
// //         );

// //         matchedZone = settings.find((item) => {
// //           const zonePincodes =
// //             item?.deliveryPincodes ||
// //             item?.pincodes ||
// //             item?.allowedPincodes ||
// //             item?.pincode ||
// //             [];

// //           const zoneList = (
// //             Array.isArray(zonePincodes)
// //               ? zonePincodes
// //               : String(zonePincodes).split(",")
// //           )

// //             .flatMap((value) => String(value).split(","))

// //             .map((pin) => pin.trim().replace(/\s/g, ""))

// //             .filter(Boolean);

// //           return zoneList.includes(userPincode);
// //         });
// //       } else if (typeof settings === "string") {
// //         rawPincodes = settings;
// //       } else {
// //         rawPincodes =
// //           settings?.deliveryPincodes ||
// //           settings?.pincodes ||
// //           settings?.allowedPincodes ||
// //           settings?.pincode ||
// //           [];
// //       }

// //       const allowedPincodes = (
// //         Array.isArray(rawPincodes)
// //           ? rawPincodes
// //           : String(rawPincodes).split(",")
// //       )

// //         .flatMap((value) => String(value).split(","))

// //         .map((pin) => pin.trim().replace(/\s/g, ""))

// //         .filter(Boolean);

// //       const matched = allowedPincodes.includes(userPincode);

// //       if (matched) {
// //         const days = Number(
// //           matchedZone?.deliveryDays ?? settings?.deliveryDays ?? 5,
// //         );

// //         const charge = Number(
// //           matchedZone?.deliveryCharge ?? settings?.deliveryCharge ?? 0,
// //         );

// //         setDeliveryAvailable(true);

// //         setDeliveryDays(days);

// //         setDeliveryCharge(charge);

// //         setDeliveryMessage("Delivery available");
// //       } else {
// //         setDeliveryAvailable(false);

// //         setDeliveryDays(0);

// //         setDeliveryCharge(0);

// //         setDeliveryMessage(
// //           `Delivery is currently not available to pincode ${userPincode}.`,
// //         );
// //       }
// //     } catch (error) {
// //       console.log("Address/delivery error:", error);

// //       setDeliveryAvailable(false);

// //       setDeliveryDays(0);

// //       setDeliveryCharge(0);

// //       setDeliveryMessage(
// //         "Unable to check delivery availability. Please try again.",
// //       );
// //     } finally {
// //       setDeliveryLoading(false);
// //     }
// //   }; // =========================================================
// //   // INITIAL ADDRESS LOAD
// //   // =========================================================

// //   useEffect(() => {
// //     loadSelectedAddress();
// //   }, []); // =========================================================
// //   // RELOAD AFTER ADDRESS CHANGE
// //   // =========================================================

// //   useEffect(() => {
// //     const handleAddressUpdated = () => {
// //       loadSelectedAddress();
// //     };

// //     window.addEventListener("addressUpdated", handleAddressUpdated);

// //     return () => {
// //       window.removeEventListener("addressUpdated", handleAddressUpdated);
// //     };
// //   }, []); // =========================================================
// //   // PRODUCT IMAGES
// //   // =========================================================

// //   const productImages = useMemo(() => {
// //     if (!product) {
// //       return [];
// //     }

// //     let images = [];

// //     if (Array.isArray(product.c_imgs)) {
// //       images.push(...product.c_imgs);
// //     }

// //     if (product.c_img) {
// //       images.unshift(product.c_img);
// //     }

// //     images = images

// //       .filter(Boolean)

// //       .map((image) => String(image).trim())

// //       .filter(Boolean);

// //     images = [...new Set(images)];

// //     if (images.length === 0) {
// //       images.push("https://via.placeholder.com/600x600?text=No+Image");
// //     }

// //     return images;
// //   }, [product]); // =========================================================
// //   // RESET IMAGE
// //   // =========================================================

// //   useEffect(() => {
// //     setActiveImage(0);
// //     setGalleryImageIndex(0);
// //   }, [productImages.length]);

// //   // =========================================================
// //   // IMAGE GALLERY KEYBOARD CONTROLS
// //   // Left / Right = previous / next image
// //   // Escape = close full-screen viewer
// //   // Works for both logged-in and logged-out users
// //   // =========================================================

// //   useEffect(() => {
// //     if (productImages.length === 0) return;

// //     const handleGalleryKeyDown = (event) => {
// //       const tag = event.target?.tagName?.toLowerCase();
// //       if (
// //         tag === "input" ||
// //         tag === "textarea" ||
// //         event.target?.isContentEditable
// //       ) {
// //         return;
// //       }

// //       if (event.key === "ArrowLeft") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === 0 ? productImages.length - 1 : current - 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "ArrowRight") {
// //         event.preventDefault();
// //         setActiveImage((current) => {
// //           const nextIndex =
// //             current === productImages.length - 1 ? 0 : current + 1;
// //           setGalleryImageIndex(nextIndex);
// //           return nextIndex;
// //         });
// //       }

// //       if (event.key === "Escape" && showImageModal) {
// //         event.preventDefault();
// //         setShowImageModal(false);
// //       }
// //     };

// //     window.addEventListener("keydown", handleGalleryKeyDown);
// //     return () => window.removeEventListener("keydown", handleGalleryKeyDown);
// //   }, [productImages.length, showImageModal]);

// //   // =========================================================
// //   //
// //   // =========================================================

// //   const currentPrice = Number(product?.c_price || 0);

// //   const discountPercent = 20;

// //   const originalPrice =
// //     currentPrice > 0
// //       ? Math.round(currentPrice / (1 - discountPercent / 100))
// //       : 0;

// //   const ratingValue = Number(product?.c_rating || 4.5);
// //   const reviewCount = Number(product?.c_reviews || 120);
// //   const isHighlyRated = ratingValue >= 4.5;

// //   // Treat explicit stock/availability fields as authoritative when present.
// //   // If the product has no stock field, the fact that it loaded is used as availability.
// //   const stockValue = product?.c_stock ?? product?.stock ?? product?.quantity;
// //   const productStatus = String(product?.c_status || "active").toLowerCase();
// //   const isProductActive = productStatus !== "hidden";

// //   const explicitAvailability =
// //     product?.c_available ??
// //     product?.available ??
// //     product?.isAvailable ??
// //     product?.inStock ??
// //     product?.c_inStock;

// //   const isProductAvailable =
// //     isProductActive &&
// //     (explicitAvailability !== undefined
// //       ? String(explicitAvailability).toLowerCase() !== "false" &&
// //         String(explicitAvailability).toLowerCase() !== "0" &&
// //         String(explicitAvailability).toLowerCase() !== "no"
// //       : stockValue !== undefined
// //         ? Number(stockValue) > 0
// //         : Boolean(product));

// //   const numericStock =
// //     stockValue !== undefined ? Math.max(0, Number(stockValue)) : null;
// //   const stockLabel =
// //     !isProductAvailable || numericStock === 0
// //       ? "Out of stock"
// //       : numericStock !== null && numericStock <= 5
// //         ? `Only ${numericStock.toLocaleString("en-IN")} left`
// //         : numericStock !== null && numericStock <= 10
// //           ? `${numericStock.toLocaleString("en-IN")} available`
// //           : "In stock";
// //   // =========================================================
// //   // DELIVERY DATE
// //   // =========================================================

// //   const getDeliveryDate = () => {
// //     const date = new Date();

// //     date.setDate(date.getDate() + Number(deliveryDays || 5));

// //     return date.toLocaleDateString("en-IN", {
// //       weekday: "short",

// //       day: "2-digit",

// //       month: "short",
// //     });
// //   }; // =========================================================
// //   // ADD TO CART
// //   // =========================================================

// //   const handleAddToCart = async () => {
// //     // Nothing is added when the product page opens.
// //     // Cart changes happen only when this function is called by the
// //     // Add to Cart button.
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return false;
// //     }

// //     if (!product || !isProductAvailable) {
// //       toast.error("Product is currently unavailable");
// //       return false;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return false;
// //     }

// //     try {
// //       // Use the single CartContext implementation used by the Cart page.
// //       // This adds the product to /cart only because this button was clicked.
// //       await addToCart(product);

// //       setAddedToCart(true);
// //       window.dispatchEvent(new Event("cartUpdated"));

// //       toast.success("Product added to cart 🛒");
// //       return true;
// //     } catch (error) {
// //       console.error("Add to cart error:", error);

// //       if (error?.message === "LOGIN_REQUIRED") {
// //         toast.error("Please login to your account first");
// //       } else if (error?.response?.status === 404) {
// //         toast.error(
// //           "Cart not found. Please make sure JSON Server is running on port 3000.",
// //         );
// //       } else {
// //         toast.error("Unable to add to cart");
// //       }

// //       return false;
// //     }
// //   };

// //   // BUY NOW
// //   // =========================================================

// //   const handleBuyNow = async () => {
// //     if (!user) {
// //       toast.error("Please login to your account first");
// //       navigate("/login", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!product) {
// //       return;
// //     }

// //     if (!selectedAddress) {
// //       toast.error("Please add a delivery address");
// //       navigate("/saved-address", {
// //         state: {
// //           returnTo: location.pathname,
// //         },
// //       });
// //       return;
// //     }

// //     if (!deliveryAvailable) {
// //       toast.error("Delivery is not available for this pincode");
// //       return;
// //     }

// //     // IMPORTANT:
// //     // Buy Now is a separate checkout flow.
// //     // It does NOT add/increase this product in the normal cart.
// //     const buyNowItem = {
// //       id: `buy-now-${String(product.id || product.productId)}`,
// //       userId: String(user.id || user.email || user.username || ""),
// //       productId: String(product.productId || product.id),
// //       c_name: product.c_name,
// //       c_shop: product.c_shop || "Abhira & Aura",
// //       c_collection: product.c_collection || "",
// //       c_price: Number(product.c_price || 0),
// //       c_mrp: Number(product.c_mrp || originalPrice),
// //       c_discount: `${discountPercent}% off`,
// //       c_img: product.c_img || "",
// //       c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //       c_deliveryDays: Number(deliveryDays || 5),
// //       c_deliveryCharge: Number(deliveryCharge || 0),
// //       c_returnDays: Number(product.c_returnDays || 10),
// //       c_rating: Number(product.c_rating || 4.5),
// //       c_reviews: Number(product.c_reviews || 120),
// //       qty: 1,
// //     };

// //     navigate("/checkout", {
// //       state: {
// //         buyNowItem,
// //         returnTo: location.pathname,
// //       },
// //     });
// //   };

// //   // WISHLIST
// //   // =========================================================

// //   const handleWishlist = async () => {
// //     if (!product) {
// //       return;
// //     }

// //     if (!user) {
// //       toast.error("Please login to use wishlist");
// //       navigate("/login", {
// //         state: { returnTo: location.pathname },
// //       });
// //       return;
// //     }

// //     try {
// //       const response = await API.get("/saveLater");
// //       const saved = Array.isArray(response.data) ? response.data : [];

// //       const userId = String(user.id || user.email || user.username || "");
// //       const productId = String(product.productId || product.id);

// //       // Only records explicitly marked as wishlist belong here.
// //       const wishlistItem = saved.find(
// //         (item) =>
// //           item.type === "wishlist" &&
// //           String(item.productId) === productId &&
// //           String(item.userId || "") === userId,
// //       );

// //       if (wishlistItem) {
// //         await API.delete(`/saveLater/${wishlistItem.id}`);

// //         setWishlist(false);
// //         window.dispatchEvent(new Event("wishlistUpdated"));
// //         toast.success("Removed from wishlist");
// //         return;
// //       }

// //       // Migrate an older record that was incorrectly stored in
// //       // saveLater without a type. This keeps it out of Saved for Later.
// //       const oldRecord = saved.find(
// //         (item) =>
// //           !item.type &&
// //           String(item.productId) === productId &&
// //           (!item.userId || String(item.userId) === userId),
// //       );

// //       if (oldRecord) {
// //         await API.patch(`/saveLater/${oldRecord.id}`, {
// //           type: "wishlist",
// //           userId,
// //           createdAt: oldRecord.createdAt || new Date().toISOString(),
// //         });
// //       } else {
// //         await API.post("/saveLater", {
// //           id: Date.now().toString(),
// //           type: "wishlist",
// //           userId,
// //           productId,
// //           c_name: product.c_name,
// //           c_shop: product.c_shop || "Abhira & Aura",
// //           c_collection: product.c_collection || "",
// //           c_price: Number(product.c_price || 0),
// //           c_mrp: Number(product.c_mrp || product.c_price || 0),
// //           c_discount: product.c_discount || "",
// //           c_img: product.c_img || "",
// //           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
// //           qty: 1,
// //           createdAt: new Date().toISOString(),
// //         });
// //       }

// //       setWishlist(true);
// //       window.dispatchEvent(new Event("wishlistUpdated"));
// //       window.dispatchEvent(new Event("cartUpdated"));
// //       toast.success("Added to wishlist ❤️");
// //     } catch (error) {
// //       console.log("Wishlist error:", error);
// //       toast.error("Unable to update wishlist");
// //     }
// //   };

// //   // =========================================================
// //   // CHECK WISHLIST
// //   // =========================================================

// //   useEffect(() => {
// //     const checkWishlist = async () => {
// //       if (!product || !user) {
// //         setWishlist(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/saveLater");
// //         const items = Array.isArray(response.data) ? response.data : [];

// //         const userId = String(user.id || user.email || user.username || "");
// //         const productId = String(product.productId || product.id);

// //         const exists = items.some(
// //           (item) =>
// //             item.type === "wishlist" &&
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setWishlist(exists);
// //       } catch (error) {
// //         console.log("Wishlist check error:", error);
// //         setWishlist(false);
// //       }
// //     };

// //     checkWishlist();
// //   }, [product, user]);

// //   // =========================================================
// //   // SHARE
// //   // =========================================================

// //   const handleShare = async () => {
// //     try {
// //       if (navigator.share) {
// //         await navigator.share({
// //           title: product.c_name,

// //           text: `Check out ${product.c_name} on Abhira & Aura`,

// //           url: window.location.href,
// //         });
// //       } else {
// //         await navigator.clipboard.writeText(window.location.href);

// //         toast.success("Product link copied");
// //       }
// //     } catch (error) {
// //       console.log("Share cancelled");
// //     }
// //   }; // =========================================================
// //   // CHANGE ADDRESS
// //   // =========================================================

// //   const handleChangeAddress = () => {
// //     navigate("/saved-address", {
// //       state: {
// //         returnTo: location.pathname,
// //       },
// //     });
// //   }; // =========================================================
// //   // CHECK WHETHER PRODUCT IS ALREADY IN CART
// //   // =========================================================

// //   useEffect(() => {
// //     const checkCartStatus = async () => {
// //       if (!product || !user) {
// //         setAddedToCart(false);
// //         return;
// //       }

// //       try {
// //         const response = await API.get("/cart");
// //         const cart = Array.isArray(response.data) ? response.data : [];

// //         const productId = String(product.productId || product.id);
// //         const userId = String(user.id || user.email || user.username || "");

// //         const exists = cart.some(
// //           (item) =>
// //             String(item.productId) === productId &&
// //             String(item.userId || "") === userId,
// //         );

// //         setAddedToCart(exists);
// //       } catch (error) {
// //         console.log("Cart status error:", error);
// //         setAddedToCart(false);
// //       }
// //     };

// //     checkCartStatus();
// //   }, [product, user]);

// //   useEffect(() => {
// //     const handleCartUpdated = () => {
// //       const checkCart = async () => {
// //         if (!product || !user) {
// //           setAddedToCart(false);
// //           return;
// //         }

// //         try {
// //           const response = await API.get("/cart");
// //           const cart = Array.isArray(response.data) ? response.data : [];

// //           const productId = String(product.productId || product.id);
// //           const userId = String(user.id || user.email || user.username || "");

// //           setAddedToCart(
// //             cart.some(
// //               (item) =>
// //                 String(item.productId) === productId &&
// //                 String(item.userId || "") === userId,
// //             ),
// //           );
// //         } catch (error) {
// //           console.log("Cart status update error:", error);
// //           setAddedToCart(false);
// //         }
// //       };

// //       checkCart();
// //     };

// //     window.addEventListener("cartUpdated", handleCartUpdated);

// //     return () => {
// //       window.removeEventListener("cartUpdated", handleCartUpdated);
// //     };
// //   }, [product, user]);

// //   // LOADING
// //   // =========================================================
// //   // =========================================================
// //   // LOADING / PAGE
// //   // =========================================================

// //   if (loading && !product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center">
// //                                {" "}
// //         <div className="text-center">
// //                                        {" "}
// //           <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
// //                                        {" "}
// //           <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
// //                                     Loading product...                    {" "}
// //           </p>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   if (!product) {
// //     return (
// //       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center px-4">
// //                                {" "}
// //         <div className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] p-8 text-center shadow-sm max-w-md w-full">
// //                              {" "}
// //           <p className="text-lg font-semibold">Product not found</p>
// //                            {" "}
// //           <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
// //                                     The product you are looking for is not
// //             available.                                {" "}
// //           </p>
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => navigate("/designs")}
// //             className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
// //           >
// //                                     Go Back                    {" "}
// //           </button>
// //                                    {" "}
// //         </div>
// //                            {" "}
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-[#fff8f7] dark:bg-[#0f172a] text-gray-900 dark:text-white">
// //                        {" "}
// //       <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-3 sm:py-5">
// //                                {" "}
// //         <div className="mb-3">
// //           <Link
// //             to="/designs"
// //             className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
// //           >
// //             ← Back to designs
// //           </Link>
// //         </div>
// //         <nav
// //           aria-label="Breadcrumb"
// //           className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm mb-4 text-gray-500 dark:text-gray-400"
// //         >
// //           <Link
// //             to="/"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Home
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to="/designs"
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             Designs
// //           </Link>
// //           <span>/</span>
// //           <Link
// //             to={`/designs?category=${encodeURIComponent(
// //               product.c_category || "Artificial Jewellery",
// //             )}`}
// //             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
// //           >
// //             {product.c_category || "Artificial Jewellery"}
// //           </Link>
// //           <span>/</span>
// //           <span className="font-semibold text-gray-700 dark:text-gray-200 truncate max-w-[260px]">
// //             {product.c_name}
// //           </span>
// //         </nav>
// //                                {" "}
// //         {/* =====================================================

// //             PRODUCT TOP SECTION

// //             ===================================================== */}
// //                                {" "}
// //         <div className="bg-white/95 dark:bg-[#172033] border border-[#f0e2e2] dark:border-[#33476b] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(180,120,120,0.08)]">
// //                                        {" "}
// //           <div className="grid grid-cols-1 lg:grid-cols-[54%_46%]">
// //                                                {" "}
// //             {/* =================================================
// //               IMAGE SECTION
// //               - Large active image
// //               - Clicking a thumbnail changes the large image
// //               - Clicking the large image opens full-screen viewer
// //               - Left / Right keyboard keys change photos
// //               ================================================= */}
// //             <div className="p-3 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#f0e2e2] dark:border-[#33476b]">
// //               <div className="lg:flex lg:gap-4">
// //                 {/* Vertical thumbnails on desktop */}
// //                 {productImages.length > 1 && (
// //                   <div className="hidden lg:flex w-[72px] shrink-0 flex-col items-center gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === 0 ? productImages.length - 1 : prev - 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Previous product image"
// //                     >
// //                       <FaChevronUp className="mx-auto text-xs" />
// //                     </button>

// //                     <div className="w-full flex flex-col gap-2">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-desktop-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`relative w-full h-[62px] rounded-xl overflow-hidden bg-white dark:bg-[#111827] border-2 transition-all ${
// //                             activeImage === index
// //                               ? "border-[#ef3156] ring-2 ring-[#ef3156]/20"
// //                               : "border-gray-200 dark:border-[#33476b] hover:border-[#f39aaa]"
// //                           }`}
// //                           aria-label={`View product image ${index + 1}`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                             draggable="false"
// //                             onError={(event) => {
// //                               event.currentTarget.onerror = null;
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/300x300/f8f8f8/6b7280?text=No+Image";
// //                             }}
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>

// //                     <button
// //                       type="button"
// //                       onClick={() =>
// //                         setActiveImage((prev) =>
// //                           prev === productImages.length - 1 ? 0 : prev + 1,
// //                         )
// //                       }
// //                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
// //                       aria-label="Next product image"
// //                     >
// //                       <FaChevronDown className="mx-auto text-xs" />
// //                     </button>
// //                   </div>
// //                 )}

// //                 <div className="relative flex-1 min-w-0">
// //                   {/* Image actions */}
// //                   <div className="absolute top-3 right-3 z-20 flex gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={handleWishlist}
// //                       title={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       aria-label={
// //                         wishlist ? "Remove from wishlist" : "Add to wishlist"
// //                       }
// //                       className={`w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center hover:scale-105 transition ${
// //                         wishlist
// //                           ? "text-[#ef3156]"
// //                           : "text-gray-700 dark:text-gray-200 hover:text-[#ef3156]"
// //                       }`}
// //                     >
// //                       <FaHeart className={wishlist ? "fill-current" : ""} />
// //                     </button>

// //                     <button
// //                       type="button"
// //                       onClick={handleShare}
// //                       title="Share product"
// //                       aria-label="Share product"
// //                       className="w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-blue-600 transition hover:scale-105"
// //                     >
// //                       <FaShareAlt />
// //                     </button>
// //                   </div>

// //                   {/* Discount badge */}
// //                   {discountPercent > 0 && (
// //                     <span className="absolute left-3 top-3 z-10 rounded-lg bg-[#ef3156] px-3 py-1.5 text-xs sm:text-sm font-extrabold text-white shadow-md">
// //                       {discountPercent}% OFF
// //                     </span>
// //                   )}

// //                   {/* Main image */}
// //                   <button
// //                     type="button"
// //                     onClick={() => {
// //                       setGalleryImageIndex(activeImage);
// //                       setShowImageModal(true);
// //                     }}
// //                     className="group relative w-full h-[330px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#f8efed] dark:bg-[#17233a] border border-[#eadbdb] dark:border-[#33476b] overflow-hidden flex items-center justify-center cursor-zoom-in shadow-sm"
// //                   >
// //                     <img
// //                       src={productImages[activeImage] || productImages[0]}
// //                       alt={`${product.c_name} - image ${activeImage + 1}`}
// //                       className="w-full h-full object-cover object-center"
// //                       draggable="false"
// //                       onError={(event) => {
// //                         event.currentTarget.onerror = null;
// //                         event.currentTarget.src =
// //                           "https://placehold.co/1000x1000/f8f8f8/6b7280?text=No+Image";
// //                       }}
// //                     />

// //                     <span className="absolute bottom-4 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
// //                       {activeImage + 1} / {productImages.length}
// //                     </span>

// //                     {productImages.length > 1 && (
// //                       <>
// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === 0 ? productImages.length - 1 : prev - 1,
// //                             );
// //                           }}
// //                           className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ‹
// //                         </span>

// //                         <span
// //                           onClick={(event) => {
// //                             event.preventDefault();
// //                             event.stopPropagation();
// //                             setActiveImage((prev) =>
// //                               prev === productImages.length - 1 ? 0 : prev + 1,
// //                             );
// //                           }}
// //                           className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
// //                         >
// //                           ›
// //                         </span>
// //                       </>
// //                     )}
// //                   </button>

// //                   {/* Mobile thumbnails */}
// //                   {productImages.length > 1 && (
// //                     <div className="mt-3 flex lg:hidden gap-2 overflow-x-auto pb-1">
// //                       {productImages.map((image, index) => (
// //                         <button
// //                           key={`${image}-mobile-thumb-${index}`}
// //                           type="button"
// //                           onClick={() => {
// //                             setActiveImage(index);
// //                             setGalleryImageIndex(index);
// //                           }}
// //                           className={`w-16 h-16 shrink-0 rounded-lg overflow-hidden border-2 ${
// //                             activeImage === index
// //                               ? "border-[#ef3156]"
// //                               : "border-gray-200 dark:border-[#33476b]"
// //                           }`}
// //                         >
// //                           <img
// //                             src={image}
// //                             alt={`${product.c_name} thumbnail ${index + 1}`}
// //                             className="w-full h-full object-cover"
// //                           />
// //                         </button>
// //                       ))}
// //                     </div>
// //                   )}
// //                 </div>
// //               </div>
// //             </div>
// //             {/* =================================================

// //                 PRODUCT INFORMATION

// //                 ================================================= */}
// //                                                {" "}
// //             <div className="relative p-4 sm:p-6 lg:p-6">
// //                                                        {" "}
// //               <div className="pr-24 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
// //                                                 {product.c_shop || "Abhira & Aura"}
// //                                                 <span className="mx-2">•</span>
// //                                              {" "}
// //                 <span className="text-emerald-600 font-semibold">
// //                                                       Verified Seller
// //                                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <h1 className="mt-2 text-lg sm:text-xl font-semibold leading-6">
// //                                                 {product.c_name}
// //                            {" "}
// //               </h1>
// //                                                        {" "}
// //               <div className="mt-3 flex items-center gap-2">
// //                                                                {" "}
// //                 <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-2 py-1 text-sm font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                    {" "}
// //                   <FaStar className="text-[11px]" />
// //                                        {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-sm text-gray-500 dark:text-gray-400">
// //                                                       {product.c_reviews || 120}{" "}
// //                   Ratings & Reviews
// //                        {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="mt-5">
// //                 <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
// //                   <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
// //                     ₹{currentPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="text-base sm:text-lg text-gray-500 dark:text-gray-400 line-through">
// //                     ₹{originalPrice.toLocaleString("en-IN")}
// //                   </span>

// //                   <span className="px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-bold">
// //                     {discountPercent}% OFF
// //                   </span>
// //                 </div>

// //                 <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 font-bold text-emerald-600 dark:text-emerald-400">
// //                     <FaCheckCircle />
// //                     Price checked
// //                   </span>
// //                   <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1.5 font-bold text-blue-600 dark:text-blue-400">
// //                     <FaClock />
// //                     Delivery estimate shown below
// //                   </span>
// //                 </div>

// //                 <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
// //                   Inclusive of all applicable taxes
// //                 </p>
// //               </div>
// //               {/* =================================================

// //                   DELIVERY

// //                   ================================================= */}
// //                                                        {" "}
// //               <div className="mt-6">
// //                                                                {" "}
// //                 <h2 className="text-lg font-semibold mb-3">Delivery details</h2>
// //                                                                {" "}
// //                 {selectedAddress ? (
// //                   <div className="rounded-xl overflow-hidden border border-[#eadcdc] dark:border-[#33476b] shadow-sm bg-white dark:bg-[#111827]">
// //                                                                                {" "}
// //                     <div className="flex items-center gap-3 px-3 py-3 bg-blue-50/80 dark:bg-blue-500/10">
// //
// //                              {" "}
// //                       <FaMapMarkerAlt className="text-blue-600 shrink-0" />
// //
// //                        {" "}
// //                       <p className="text-sm flex-1 min-w-0 truncate">
// //
// //                                        {" "}
// //                         {selectedAddress.fullAddress ||
// //                           [
// //                             selectedAddress.houseNo,

// //                             selectedAddress.area,

// //                             selectedAddress.street,

// //                             selectedAddress.city,

// //                             selectedAddress.state,

// //                             selectedAddress.pincode,
// //                           ]

// //                             .filter(Boolean)

// //                             .join(", ")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                              {" "}
// //                       <button
// //                         type="button"
// //                         onClick={handleChangeAddress}
// //                         className="text-blue-600 dark:text-blue-400 font-bold text-sm whitespace-nowrap hover:underline"
// //                       >
// //                                                                         Change
// //
// //                                  {" "}
// //                       </button>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div
// //                       className={`flex items-center justify-between gap-3 px-3 py-2.5 border-t ${
// //                         isProductAvailable
// //                           ? "bg-emerald-50/70 dark:bg-emerald-500/10"
// //                           : "bg-red-50/70 dark:bg-red-500/10"
// //                       }`}
// //                     >
// //                       <div className="flex items-center gap-2 min-w-0">
// //                         <span
// //                           className={`h-2.5 w-2.5 rounded-full shrink-0 ${
// //                             isProductAvailable ? "bg-emerald-500" : "bg-red-500"
// //                           }`}
// //                         />
// //                         <span
// //                           className={`text-sm font-bold ${
// //                             isProductAvailable
// //                               ? "text-emerald-700 dark:text-emerald-400"
// //                               : "text-red-700 dark:text-red-400"
// //                           }`}
// //                         >
// //                           Product{" "}
// //                           {isProductAvailable ? "available" : "unavailable"}
// //                         </span>
// //                       </div>
// //                       <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
// //                         {stockLabel}
// //                       </span>
// //                     </div>
// //                     {deliveryLoading ? (
// //                       <div className="px-3 py-3 text-sm text-gray-500">
// //                                                                         Checking
// //                         delivery                         availability...
// //                                                            {" "}
// //                       </div>
// //                     ) : deliveryAvailable ? (
// //                       <>
// //
// //                                        {" "}
// //                         <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaTruck className="text-gray-600" />
// //
// //                                {" "}
// //                           <strong className="text-sm">
// //
// //                                 Delivery by                            {" "}
// //                             {getDeliveryDate()}
// //                                              {" "}
// //                           </strong>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                        {" "}
// //                         <div className="flex items-start gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
// //
// //                                                  {" "}
// //                           <FaStore className="text-gray-600 mt-1" />
// //
// //                                      {" "}
// //                           <div>
// //
// //                                                            {" "}
// //                             <p className="text-sm font-medium">
// //
// //                                         Fulfilled by
// //                                 {product.c_shop || "Abhira & Aura"}
// //
// //                                                  {" "}
// //                             </p>
// //
// //                                                            {" "}
// //                             <p className="text-xs text-gray-500 mt-0.5">
// //
// //                                         Secure packaging and
// //                                         delivery
// //                                                      {" "}
// //                             </p>
// //
// //                                                        {" "}
// //                           </div>
// //
// //                                              {" "}
// //                         </div>
// //
// //                                    {" "}
// //                       </>
// //                     ) : (
// //                       <div className="px-3 py-3 border-t border-red-200 bg-red-50 dark:bg-red-500/10">
// //
// //                                        {" "}
// //                         <p className="text-sm font-semibold text-red-600">
// //
// //                           Delivery not available
// //                                                                    {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <p className="text-xs text-red-500 mt-1">
// //                                                                              {" "}
// //                           {deliveryMessage}
// //                                                              {" "}
// //                         </p>
// //
// //                                        {" "}
// //                         <button
// //                           type="button"
// //                           onClick={handleChangeAddress}
// //                           className="mt-2 text-blue-600 font-semibold text-sm"
// //                         >
// //
// //                           Change Address
// //                                                            {" "}
// //                         </button>
// //
// //                                    {" "}
// //                       </div>
// //                     )}
// //                                                                            {" "}
// //                   </div>
// //                 ) : (
// //                   <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-500/10 p-3">
// //                                                                                {" "}
// //                     <p className="text-sm font-semibold text-red-600">
// //                                                                   No delivery
// //                       address
// //                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <button
// //                       type="button"
// //                       onClick={handleChangeAddress}
// //                       className="mt-2 text-blue-600 font-semibold text-sm"
// //                     >
// //                                                                   Add address
// //                                                            {" "}
// //                     </button>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               {/* =================================================

// //                   CART / BUY BUTTONS

// //                   ================================================= */}
// //                                                        {" "}
// //               {!isAdmin && (
// //                 <div className="grid grid-cols-2 gap-2 mt-5">
// //                   <button
// //                     type="button"
// //                     onClick={
// //                       addedToCart && user
// //                         ? () => navigate("/cart")
// //                         : handleAddToCart
// //                     }
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? addedToCart && user
// //                           ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
// //                           : "border-gray-300 dark:border-[#4a5f82] bg-white dark:bg-[#263653] hover:bg-gray-50 dark:hover:bg-[#30415f]"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200"
// //                     }`}
// //                   >
// //                     <FaShoppingCart />
// //                     {!isProductAvailable
// //                       ? "Out of Stock"
// //                       : user && addedToCart
// //                         ? "Go to cart"
// //                         : "Add to Cart"}
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={handleBuyNow}
// //                     disabled={Boolean(
// //                       (user && !deliveryAvailable) || !isProductAvailable,
// //                     )}
// //                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
// //                       !user || deliveryAvailable
// //                         ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
// //                         : "bg-gray-200 text-gray-400 cursor-not-allowed"
// //                     }`}
// //                   >
// //                     <FaBolt />
// //                     {isProductAvailable
// //                       ? `Buy at ₹ ${currentPrice.toLocaleString("en-IN")}`
// //                       : "Currently unavailable"}
// //                   </button>
// //                 </div>
// //               )}
// //                                                    {" "}
// //             </div>
// //                                            {" "}
// //           </div>
// //                                    {" "}
// //         </div>
// //                                 {/* Mobile quick-buy bar */}
// //         {/* =====================================================

// //             HIGHLIGHTS

// //             ===================================================== */}
// //                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden transition-colors duration-200">
// //                    {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowHighlights(!showHighlights)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition-colors"
// //           >
// //                        {" "}
// //             <div>
// //                            {" "}
// //               <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
// //                                 Highlights              {" "}
// //               </h2>
// //                            {" "}
// //               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
// //                                 Important product information              {" "}
// //               </p>
// //                          {" "}
// //             </div>
// //                        {" "}
// //             <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-gray-700 dark:text-gray-200">
// //                            {" "}
// //               {showHighlights ? <FaChevronUp /> : <FaChevronDown />}
// //                {" "}
// //             </span>
// //                      {" "}
// //           </button>
// //                    {" "}
// //           {showHighlights && (
// //             <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-blue-50 dark:bg-[#172b4d] border border-blue-100 dark:border-blue-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaTruck className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Fast Delivery                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Delivery based on your pincode.
// //                      {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-green-50 dark:bg-[#143326] border border-green-100 dark:border-green-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaUndo className="text-green-600 dark:text-green-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Easy Returns                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     {product.c_returnDays || 10}-day return
// //                   option.                {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-red-50 dark:bg-[#3a2026] border border-red-100 dark:border-red-900/60 transition-colors duration-200">
// //                                {" "}
// //                 <FaHeart className="text-red-500 dark:text-red-400 text-lg" />
// //                              {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Wishlist                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Save this design for later.
// //                    {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                            {" "}
// //               <div className="rounded-xl p-4 bg-gray-100 dark:bg-[#202b3d] border border-gray-200 dark:border-gray-700 transition-colors duration-200">
// //                                {" "}
// //                 <FaShieldAlt className="text-blue-600 dark:text-blue-400 text-lg" />
// //                                {" "}
// //                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
// //                                     Secure Shopping                {" "}
// //                 </p>
// //                                {" "}
// //                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
// //                                     Safe and simple shopping experience.
// //                          {" "}
// //                 </p>
// //                              {" "}
// //               </div>
// //                          {" "}
// //             </div>
// //           )}
// //                  {" "}
// //         </div>
// //                {" "}
// //         {/* =====================================================

// //             ALL DETAILS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowAllDetails(!showAllDetails)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-lg font-semibold">All details</h2>
// //                                        {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                                        {" "}
// //               {showAllDetails ? <FaChevronUp /> : <FaChevronDown />}
// //                                        {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showAllDetails && (
// //             <div className="px-5 pb-5">
// //                                                        {" "}
// //               <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-[#33476b] pb-3">
// //                                                                {" "}
// //                 {["Specifications", "Description", "Manufacturer info"].map(
// //                   (tab) => (
// //                     <button
// //                       key={tab}
// //                       type="button"
// //                       onClick={() => setActiveDetailTab(tab)}
// //                       className={`px-3 py-2 rounded-lg text-sm border transition ${
// //                         activeDetailTab === tab
// //                           ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white font-semibold"
// //                           : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-[#1f2e45] dark:text-gray-300 dark:border-[#33476b]"
// //                       }`}
// //                     >
// //                                                                   {tab}
// //                                                    {" "}
// //                     </button>
// //                   ),
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <div className="pt-5">
// //                                                                {" "}
// //                 {activeDetailTab === "Specifications" && (
// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Product Name</p>
// //
// //                         <p className="mt-1 font-semibold">{product.c_name}</p>
// //
// //                        {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Shop</p>
// //
// //                        {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_shop || "Abhira & Aura"}
// //                                                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                              {" "}
// //                       <p className="text-xs text-gray-500">Collection</p>
// //                                                                                {" "}
// //                       <p className="mt-1 font-semibold">
// //
// //                                         {product.c_collection || "recently"}
// //
// //                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Price</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                         ₹
// //                                           {currentPrice.toLocaleString("en-IN")}
// //
// //                                    {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Rating</p>
// //
// //                          {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_rating || 4.5} ★
// //                                                                {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //
// //                               <p className="text-xs text-gray-500">Reviews</p>
// //
// //                            {" "}
// //                       <p className="mt-1 font-semibold">
// //                                                                        {" "}
// //                         {product.c_reviews || 120}
// //                                                              {" "}
// //                       </p>
// //
// //                          {" "}
// //                     </div>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Description" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
// //
// //                              {" "}
// //                       {product.c_description ||
// //                         product.description ||
// //                         "This product is available from the selected seller. Product details and specifications are shown above."}
// //
// //                          {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                                {" "}
// //                 {activeDetailTab === "Manufacturer info" && (
// //                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
// //                                                                                {" "}
// //                     <p className="text-xs text-gray-500">
// //                                                                   Manufacturer /
// //                       Seller
// //                                {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-1 font-semibold">
// //
// //                              {" "}
// //                       {product.c_manufacturer ||
// //                         product.manufacturer ||
// //                         product.c_shop ||
// //                         "Abhira & Aura"}
// //
// //                          {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-3 text-sm text-gray-500">
// //                                                                   Seller
// //                       information provided by the                       product
// //                       database.                                        {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                 )}
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================

// //             RATINGS & REVIEWS

// //             ===================================================== */}
// //                                {" "}
// //         <div className="mt-5 mb-28 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
// //                                        {" "}
// //           <button
// //             type="button"
// //             onClick={() => setShowReviews(!showReviews)}
// //             className="w-full px-5 py-4 flex items-center justify-between text-left"
// //           >
// //                                                {" "}
// //             <div>
// //                                                        {" "}
// //               <h2 className="text-xl sm:text-2xl font-bold">
// //                                                 Ratings and reviews
// //                                {" "}
// //               </h2>
// //                                                    {" "}
// //             </div>
// //                                                {" "}
// //             <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
// //                                          {" "}
// //               {showReviews ? <FaChevronUp /> : <FaChevronDown />}
// //                                    {" "}
// //             </span>
// //                                            {" "}
// //           </button>
// //                                        {" "}
// //           {showReviews && (
// //             <div className="px-5 pb-6">
// //                                           {/* Rating summary */}
// //                          {" "}
// //               <div className="flex flex-wrap items-center gap-3">
// //                                                                {" "}
// //                 <span className="text-2xl sm:text-3xl font-bold">
// //                                                       {product.c_rating || 4.5}
// //                                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="text-green-600 text-xl">★</span>               {" "}
// //                                {" "}
// //                 <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-medium">
// //                                                       Very Good                {" "}
// //                                  {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                                        {" "}
// //               <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
// //                                                 based on{" "}
// //                 {product.c_reviews || 120} ratings by ✓                 Verified
// //                 Buyers                            {" "}
// //               </p>
// //                                           {/* Rating tags */}
// //                      {" "}
// //               <div className="flex flex-wrap gap-2 mt-5">
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Design&nbsp;
// //                       <strong>{product.c_rating || 4.4} ★</strong>
// //                                                      {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Value for Money&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.2} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Material Quality&nbsp;
// //                                                  {" "}
// //                   <strong>{product.c_rating || 4.4} ★</strong>
// //                                                  {" "}
// //                 </span>
// //                                                                {" "}
// //                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
// //                                                       Durability&nbsp;
// //                           <strong>{product.c_rating || 4.4} ★</strong>
// //                                                          {" "}
// //                 </span>
// //                                                            {" "}
// //               </div>
// //                                          {" "}
// //               {/* Review cards - horizontally scrollable */}
// //                                    {" "}
// //               <div className="relative mt-5">
// //                                                                {" "}
// //                 <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin snap-x snap-mandatory">
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               3
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Nice</strong>
// //                                                        {" "}
// //                       </div>
// //
// //                              {" "}
// //                       <span className="text-sm text-gray-500">
// //                                                                         4 months
// //                         ago
// //                                        {" "}
// //                       </span>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Chen Long</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Customer
// //                       review for this product.
// //                                                  {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               5
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Simply awesome</strong>
// //                                                                  {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   First time
// //                       using this product and                       happy with
// //                       the design.                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                        {" "}
// //                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
// //                                                                                {" "}
// //                     <div className="flex items-center justify-between gap-3">
// //
// //                              {" "}
// //                       <div className="flex items-center gap-2">
// //
// //                                        {" "}
// //                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
// //                                                                               4
// //                           ★
// //                                                {" "}
// //                         </span>
// //                                                                        {" "}
// //                         <strong>Good quality</strong>
// //                                                                {" "}
// //                       </div>
// //
// //                          {" "}
// //                     </div>
// //                                                                                {" "}
// //                     <p className="mt-3 font-medium">Customer</p>
// //                                                                {" "}
// //                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
// //                                                                   Good product
// //                       quality and attractive                       finish.
// //                                                        {" "}
// //                     </p>
// //                                                                                {" "}
// //                     <p className="mt-5 text-sm text-gray-500">
// //                                                                   ✓ Verified
// //                       Buyer
// //                                {" "}
// //                     </p>
// //                                                                            {" "}
// //                   </div>
// //                                                                    {" "}
// //                 </div>
// //                                                                {" "}
// //                 <div className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#263653] shadow-lg border border-gray-200 dark:border-[#33476b] items-center justify-center text-2xl">
// //                                                       ›
// //                          {" "}
// //                 </div>
// //                                                            {" "}
// //               </div>
// //                                                    {" "}
// //             </div>
// //           )}
// //                                    {" "}
// //         </div>
// //                                {" "}
// //         {/* =====================================================
// //             YOU MAY ALSO LIKE — ONLY SIMILAR PRODUCTS
// //             ===================================================== */}
// //         {recommendedProducts.length > 0 && (
// //           <section className="mt-6 bg-white dark:bg-[#172033] rounded-2xl border border-[#eadfe1] dark:border-[#33476b] shadow-sm overflow-hidden">
// //             <div className="px-4 sm:px-6 pt-5 pb-4 border-b border-[#f1e7e8] dark:border-[#33476b]">
// //               <div className="flex items-end justify-between gap-4">
// //                 <div>
// //                   <div className="flex items-center gap-2 mb-1.5">
// //                     <span className="inline-flex items-center rounded-full bg-[#fff0f3] dark:bg-[#e51f4b]/10 text-[#e51f4b] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
// //                       <FaGift className="mr-1.5 text-[9px]" /> Similar products
// //                     </span>
// //                     <span className="text-[11px] text-gray-400 font-medium">
// //                       {recommendedProducts.length} matching styles
// //                     </span>
// //                   </div>
// //                   <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white">
// //                     You may also like
// //                   </h2>
// //                   <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
// //                     Only products similar to the one you are viewing.
// //                   </p>
// //                 </div>
// //                 {recommendedProducts.length > 6 && (
// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       setShowAllRecommendations((current) => !current)
// //                     }
// //                     className="shrink-0 text-xs sm:text-sm font-extrabold text-[#e51f4b] hover:bg-[#fff0f3] dark:hover:bg-[#e51f4b]/10 rounded-full px-3 py-2 transition-colors"
// //                   >
// //                     {showAllRecommendations
// //                       ? "Show Less ↑"
// //                       : `View All (${recommendedProducts.length}) →`}
// //                   </button>
// //                 )}
// //               </div>
// //             </div>

// //             {!showAllRecommendations ? (
// //               <div className="px-4 sm:px-6 py-5 overflow-hidden">
// //                 <div className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory scrollbar-thin">
// //                   {recommendedProducts.slice(0, 6).map((item, index) => {
// //                     const itemImage =
// //                       item?.c_img ||
// //                       (Array.isArray(item?.c_imgs) ? item.c_imgs[0] : "") ||
// //                       (Array.isArray(item?.images) ? item.images[0] : "") ||
// //                       "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                     const itemPrice = Number(item?.c_price || 0);
// //                     const itemRating = Number(item?.c_rating || 4.5);
// //                     const itemReviews = Number(item?.c_reviews || 0);
// //                     const itemMrp = Number(
// //                       item?.c_mrp ||
// //                         (itemPrice > 0 ? Math.round(itemPrice / 0.8) : 0),
// //                     );
// //                     const itemDiscount =
// //                       itemMrp > itemPrice && itemPrice > 0
// //                         ? Math.round(((itemMrp - itemPrice) / itemMrp) * 100)
// //                         : 20;
// //                     return (
// //                       <button
// //                         key={String(item?.id ?? item?.productId)}
// //                         type="button"
// //                         onClick={() => {
// //                           setShowAllRecommendations(false);
// //                           navigate(`/details/${item?.id ?? item?.productId}`, {
// //                             state: { product: item },
// //                           });
// //                         }}
// //                         className="group flex-none w-[175px] sm:w-[190px] lg:w-[205px] snap-start text-left rounded-xl border border-[#e9e1e2] dark:border-[#33476b] bg-white dark:bg-[#172033] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
// //                       >
// //                         <div className="relative aspect-square bg-[#faf2f2] overflow-hidden">
// //                           <img
// //                             src={itemImage}
// //                             alt={item?.c_name || "Similar product"}
// //                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
// //                             onError={(event) => {
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                             }}
// //                           />
// //                           {index === 0 && (
// //                             <span className="absolute left-2 top-2 rounded-md bg-white/95 px-2 py-1 text-[9px] font-extrabold text-[#e51f4b] shadow-sm">
// //                               BEST MATCH
// //                             </span>
// //                           )}
// //                           <span className="absolute right-2 top-2 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#e51f4b] shadow-sm">
// //                             <FaHeart className="text-xs" />
// //                           </span>
// //                         </div>
// //                         <div className="p-3">
// //                           <p className="font-bold text-[13px] text-gray-800 dark:text-white truncate">
// //                             {item?.c_name || "Handmade Product"}
// //                           </p>
// //                           <p className="mt-0.5 text-[10px] text-gray-400 truncate">
// //                             {item?.__matchLabel || "Similar style"}
// //                           </p>
// //                           <div className="mt-1.5 flex items-center gap-1.5 text-xs">
// //                             <span className="text-[#f59e0b] font-extrabold">
// //                               ★ {itemRating.toFixed(1)}
// //                             </span>
// //                             {itemReviews > 0 && (
// //                               <span className="text-gray-400">
// //                                 ({itemReviews})
// //                               </span>
// //                             )}
// //                           </div>
// //                           <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
// //                             <span className="font-extrabold text-base text-gray-900 dark:text-white">
// //                               ₹{itemPrice.toLocaleString("en-IN")}
// //                             </span>
// //                             {itemMrp > itemPrice && (
// //                               <span className="text-[11px] text-gray-400 line-through">
// //                                 ₹{itemMrp.toLocaleString("en-IN")}
// //                               </span>
// //                             )}
// //                           </div>
// //                           <span className="inline-flex mt-2 rounded-md bg-[#ffe1e7] text-[#e51f4b] px-1.5 py-1 text-[9px] font-extrabold">
// //                             {itemDiscount}% OFF
// //                           </span>
// //                         </div>
// //                       </button>
// //                     );
// //                   })}
// //                 </div>
// //                 {recommendedProducts.length > 6 && (
// //                   <p className="mt-3 text-center text-[10px] text-gray-400">
// //                     Swipe horizontally to see more similar products
// //                   </p>
// //                 )}
// //               </div>
// //             ) : (
// //               <div className="px-4 sm:px-6 py-5">
// //                 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
// //                   {recommendedProducts.map((item, index) => {
// //                     const itemImage =
// //                       item?.c_img ||
// //                       (Array.isArray(item?.c_imgs) ? item.c_imgs[0] : "") ||
// //                       (Array.isArray(item?.images) ? item.images[0] : "") ||
// //                       "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                     const itemPrice = Number(item?.c_price || 0);
// //                     const itemRating = Number(item?.c_rating || 4.5);
// //                     const itemReviews = Number(item?.c_reviews || 0);
// //                     const itemMrp = Number(
// //                       item?.c_mrp ||
// //                         (itemPrice > 0 ? Math.round(itemPrice / 0.8) : 0),
// //                     );
// //                     const itemDiscount =
// //                       itemMrp > itemPrice && itemPrice > 0
// //                         ? Math.round(((itemMrp - itemPrice) / itemMrp) * 100)
// //                         : 20;
// //                     return (
// //                       <button
// //                         key={String(item?.id ?? item?.productId)}
// //                         type="button"
// //                         onClick={() =>
// //                           navigate(`/details/${item?.id ?? item?.productId}`, {
// //                             state: { product: item },
// //                           })
// //                         }
// //                         className="group text-left rounded-xl border border-[#e9e1e2] dark:border-[#33476b] bg-white dark:bg-[#172033] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
// //                       >
// //                         <div className="relative aspect-square bg-[#faf2f2] overflow-hidden">
// //                           <img
// //                             src={itemImage}
// //                             alt={item?.c_name || "Similar product"}
// //                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
// //                             onError={(event) => {
// //                               event.currentTarget.src =
// //                                 "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
// //                             }}
// //                           />
// //                           <span className="absolute right-2 top-2 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#e51f4b] shadow-sm">
// //                             <FaHeart className="text-xs" />
// //                           </span>
// //                         </div>
// //                         <div className="p-3">
// //                           <p className="font-bold text-[13px] text-gray-800 dark:text-white truncate">
// //                             {item?.c_name || "Handmade Product"}
// //                           </p>
// //                           <p className="mt-0.5 text-[10px] text-gray-400 truncate">
// //                             {item?.__matchLabel || "Similar style"}
// //                           </p>
// //                           <div className="mt-1.5 flex items-center gap-1.5 text-xs">
// //                             <span className="text-[#f59e0b] font-extrabold">
// //                               ★ {itemRating.toFixed(1)}
// //                             </span>
// //                             {itemReviews > 0 && (
// //                               <span className="text-gray-400">
// //                                 ({itemReviews})
// //                               </span>
// //                             )}
// //                           </div>
// //                           <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
// //                             <span className="font-extrabold text-base text-gray-900 dark:text-white">
// //                               ₹{itemPrice.toLocaleString("en-IN")}
// //                             </span>
// //                             {itemMrp > itemPrice && (
// //                               <span className="text-[11px] text-gray-400 line-through">
// //                                 ₹{itemMrp.toLocaleString("en-IN")}
// //                               </span>
// //                             )}
// //                           </div>
// //                           <span className="inline-flex mt-2 rounded-md bg-[#ffe1e7] text-[#e51f4b] px-1.5 py-1 text-[9px] font-extrabold">
// //                             {itemDiscount}% OFF
// //                           </span>
// //                         </div>
// //                       </button>
// //                     );
// //                   })}
// //                 </div>
// //               </div>
// //             )}
// //           </section>
// //         )}
// //         {/* =====================================================
// //             FREQUENTLY ASKED QUESTIONS
// //             ===================================================== */}
// //         <section className="mt-5 mb-10 bg-white dark:bg-[#172033] rounded-2xl border border-[#f0e3e4] dark:border-[#33476b] shadow-sm overflow-hidden">
// //           <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between">
// //             <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
// //               Frequently Asked Questions
// //             </h2>
// //             <button
// //               type="button"
// //               onClick={() => setOpenFaq(openFaq === "all" ? null : "all")}
// //               className="text-sm font-bold text-[#e51f4b] hover:text-[#c9153d]"
// //             >
// //               View All →
// //             </button>
// //           </div>
// //           <div className="px-4 sm:px-5 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
// //             {[
// //               [
// //                 "Is this product handmade?",
// //                 "Yes. This product is presented as part of the handmade collection.",
// //               ],
// //               [
// //                 "Can I return this product?",
// //                 "Return eligibility depends on the return policy shown on the product and order.",
// //               ],
// //               [
// //                 "What is the delivery time?",
// //                 `Delivery is generally available in ${deliveryDays || 5} days when your selected address is serviceable.`,
// //               ],
// //               [
// //                 "Is gift wrapping available?",
// //                 "Gift wrapping availability can vary by product and order.",
// //               ],
// //             ].map(([question, answer], index) => {
// //               const isOpen = openFaq === index || openFaq === "all";
// //               return (
// //                 <div
// //                   key={question}
// //                   className="rounded-lg border border-[#ececec] dark:border-[#33476b] overflow-hidden"
// //                 >
// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       setOpenFaq(isOpen && openFaq !== "all" ? null : index)
// //                     }
// //                     className="w-full min-h-[42px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100"
// //                   >
// //                     <span>{question}</span>
// //                     {isOpen ? (
// //                       <FaChevronUp className="shrink-0 text-gray-500" />
// //                     ) : (
// //                       <FaChevronDown className="shrink-0 text-gray-500" />
// //                     )}
// //                   </button>
// //                   {isOpen && (
// //                     <div className="px-3.5 pb-3 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
// //                       {answer}
// //                     </div>
// //                   )}
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </section>
// //       </div>
// //
// //       {/* =================================================
// //           FULL-SCREEN IMAGE GALLERY
// //           - Image uses the whole available viewport
// //           - No small centered gallery card
// //           - Left / Right keyboard arrows change photos
// //           - Escape closes the gallery
// //           ================================================= */}
// //       {showImageModal && productImages.length > 0 && (
// //         <div
// //           className="fixed inset-0 z-[999] bg-black flex flex-col overflow-hidden"
// //           role="dialog"
// //           aria-modal="true"
// //           aria-label="Product image gallery"
// //           onClick={() => setShowImageModal(false)}
// //         >
// //           {/* Top bar */}
// //           <div
// //             className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-gradient-to-b from-black/75 to-transparent"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <div className="min-w-0 text-white drop-shadow-lg">
// //               <h3 className="text-base sm:text-lg font-bold truncate">
// //                 {product.c_name}
// //               </h3>
// //               <p className="text-xs sm:text-sm text-white/75">
// //                 Photo {galleryImageIndex + 1} of {productImages.length}
// //                 <span className="hidden sm:inline"> · Use ← → to change</span>
// //               </p>
// //             </div>

// //             <button
// //               type="button"
// //               onClick={() => setShowImageModal(false)}
// //               className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center text-3xl leading-none shadow-xl transition-transform hover:scale-105"
// //               aria-label="Close image gallery"
// //             >
// //               ×
// //             </button>
// //           </div>

// //           {/* Main full-screen photo */}
// //           <div
// //             className="flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-10 lg:px-16 pt-16 pb-28"
// //             onClick={(event) => event.stopPropagation()}
// //           >
// //             <img
// //               src={productImages[galleryImageIndex] || productImages[0]}
// //               alt={`${product.c_name} - image ${galleryImageIndex + 1}`}
// //               className="block max-w-[88vw] sm:max-w-[78vw] lg:max-w-[70vw] max-h-[62vh] sm:max-h-[68vh] lg:max-h-[70vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
// //               draggable="false"
// //               onError={(event) => {
// //                 event.currentTarget.onerror = null;
// //                 event.currentTarget.src =
// //                   "https://placehold.co/1600x1200/111827/ffffff?text=No+Image";
// //               }}
// //             />

// //             {/* Previous */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === 0 ? productImages.length - 1 : current - 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Previous photo"
// //               >
// //                 ‹
// //               </button>
// //             )}

// //             {/* Next */}
// //             {productImages.length > 1 && (
// //               <button
// //                 type="button"
// //                 onClick={(event) => {
// //                   event.stopPropagation();
// //                   setGalleryImageIndex((current) => {
// //                     const nextIndex =
// //                       current === productImages.length - 1 ? 0 : current + 1;
// //                     setActiveImage(nextIndex);
// //                     return nextIndex;
// //                   });
// //                 }}
// //                 className="absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
// //                 aria-label="Next photo"
// //               >
// //                 ›
// //               </button>
// //             )}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default ProductDetails;

// import React, {
//   useContext,
//   useEffect,
//   useLayoutEffect,
//   useMemo,
//   useState,
// } from "react";

// import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

// import toast from "react-hot-toast";

// import {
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
//   FaBolt,
//   FaCheckCircle,
//   FaClock,
//   FaGift,
// } from "react-icons/fa";

// import { API } from "../api";
// import { Auth } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";

// const getProductId = (item) => {
//   if (!item) return "";

//   const productId = String(item?.productId ?? "").trim();
//   if (productId) return productId;

//   const id = String(item?.id ?? "").trim();
//   return id;
// };

// const ProductDetails = () => {
//   const { user } = useContext(Auth);
//   const isAdmin = String(user?.role || "").toLowerCase() === "admin";

//   const { addToCart, getAvailableStock } = useContext(CartContext);
//   const { id } = useParams();

//   const location = useLocation();

//   const navigate = useNavigate();

//   const [product, setProduct] = useState(location.state?.product || null);
//   const [allProducts, setAllProducts] = useState([]);
//   const [openFaq, setOpenFaq] = useState(null);
//   const [showAllRecommendations, setShowAllRecommendations] = useState(false);

//   const [loading, setLoading] = useState(false);

//   const [selectedAddress, setSelectedAddress] = useState(null);

//   const [deliveryAvailable, setDeliveryAvailable] = useState(false);

//   const [deliveryDays, setDeliveryDays] = useState(5);

//   const [deliveryCharge, setDeliveryCharge] = useState(0);

//   const [deliveryMessage, setDeliveryMessage] = useState("");

//   const [deliveryLoading, setDeliveryLoading] = useState(true);

//   const [wishlist, setWishlist] = useState(false);

//   const [activeImage, setActiveImage] = useState(0);
//   const [showImageModal, setShowImageModal] = useState(false);
//   const [galleryImageIndex, setGalleryImageIndex] = useState(0);

//   const [showHighlights, setShowHighlights] = useState(true);

//   const [showAllDetails, setShowAllDetails] = useState(false);

//   const [showReviews, setShowReviews] = useState(true);

//   const [addedToCart, setAddedToCart] = useState(false);

//   const [availableStock, setAvailableStock] = useState(null);

//   const [activeDetailTab, setActiveDetailTab] = useState("Specifications");

//   // Always open Product Details at the top.
//   useLayoutEffect(() => {
//     window.scrollTo(0, 0);
//     document.documentElement.scrollTop = 0;
//     document.body.scrollTop = 0;
//   }, [id]);

//   // =========================================================
//   // LOAD PRODUCT
//   // =========================================================

//   useEffect(() => {
//     let active = true;

//     const loadProduct = async () => {
//       setLoading(true);

//       const sameId = (a, b) =>
//         String(a ?? "").trim() === String(b ?? "").trim();

//       try {
//         // Product clicked from Design page.
//         if (location.state?.product) {
//           const stateProduct = location.state.product;
//           const resolvedProductId =
//             stateProduct?.productId ||
//             stateProduct?.courseId ||
//             stateProduct?.c_id ||
//             stateProduct?.id;

//           const normalizedStateProduct = {
//             ...stateProduct,
//             id: resolvedProductId,
//             productId: resolvedProductId,
//           };

//           if (active) setProduct(normalizedStateProduct);
//           return;
//         }

//         // Try JSON Server directly.
//         try {
//           const response = await API.get(`/course/${encodeURIComponent(id)}`);

//           if (
//             response.data &&
//             (sameId(response.data.id, id) ||
//               sameId(response.data.productId, id))
//           ) {
//             if (active) setProduct(response.data);
//             return;
//           }
//         } catch (error) {
//           console.log("Direct course lookup failed:", error);
//         }

//         // Products in the Design page can also come from the 500-product file.
//         try {
//           const response = await fetch("/All_Products_500.json", {
//             cache: "no-store",
//           });

//           if (response.ok) {
//             const json = await response.json();
//             const products = Array.isArray(json) ? json : [];
//             const found = products.find(
//               (item) => sameId(item?.id, id) || sameId(item?.productId, id),
//             );

//             if (found) {
//               if (active) setProduct(found);
//               return;
//             }
//           }
//         } catch (error) {
//           console.log("All_Products_500.json lookup failed:", error);
//         }

//         // Final database fallback: fetch all and match the ID.
//         try {
//           const response = await API.get("/course");
//           const products = Array.isArray(response.data) ? response.data : [];

//           const found = products.find(
//             (item) => sameId(item?.id, id) || sameId(item?.productId, id),
//           );

//           if (found) {
//             if (active) setProduct(found);
//             return;
//           }
//         } catch (error) {
//           console.log("Course list fallback failed:", error);
//         }

//         if (active) {
//           setProduct(null);
//           toast.error("Product not found");
//         }
//       } finally {
//         if (active) setLoading(false);
//       }
//     };

//     loadProduct();

//     return () => {
//       active = false;
//     };
//   }, [id, location.state]);

//   // =========================================================
//   // LIVE INVENTORY
//   // Available stock = physical stock minus active cart reservations.
//   // =========================================================

//   const refreshAvailableStock = async () => {
//     if (!product) return;

//     try {
//       let latestProduct = product;
//       const productId = getProductId(product);

//       try {
//         const response = await API.get(
//           `/course/${encodeURIComponent(productId)}`,
//         );
//         if (response?.data) latestProduct = { ...product, ...response.data };
//       } catch (_) {
//         // Static products may not exist in /course yet.
//       }

//       const available = await getAvailableStock(latestProduct);
//       setAvailableStock(
//         Number.isFinite(Number(available)) ? Number(available) : 0,
//       );

//       if (latestProduct !== product) {
//         setProduct(latestProduct);
//       }
//     } catch (error) {
//       console.log("Inventory refresh error:", error);
//       const fallback = Number(
//         product?.c_stock ?? product?.stock ?? product?.quantity ?? 10,
//       );
//       setAvailableStock(Number.isFinite(fallback) ? Math.max(0, fallback) : 0);
//     }
//   };

//   useEffect(() => {
//     refreshAvailableStock();
//   }, [product?.id, getAvailableStock]);

//   useEffect(() => {
//     const refresh = () => refreshAvailableStock();
//     window.addEventListener("inventoryUpdated", refresh);
//     window.addEventListener("cartUpdated", refresh);
//     return () => {
//       window.removeEventListener("inventoryUpdated", refresh);
//       window.removeEventListener("cartUpdated", refresh);
//     };
//   }, [product?.id, getAvailableStock]);

//   // =========================================================
//   // LOAD PRODUCTS FOR "YOU MAY ALSO LIKE"
//   // =========================================================

//   useEffect(() => {
//     let active = true;
//     const loadRelatedProducts = async () => {
//       try {
//         const response = await API.get("/course");
//         const products = Array.isArray(response.data) ? response.data : [];
//         if (active) setAllProducts(products);
//       } catch (error) {
//         console.log("Related products loading error:", error);
//         try {
//           const response = await fetch("/All_Products_500.json", {
//             cache: "no-store",
//           });
//           if (!response.ok) return;
//           const json = await response.json();
//           if (active) setAllProducts(Array.isArray(json) ? json : []);
//         } catch (fallbackError) {
//           console.log("Related products fallback error:", fallbackError);
//         }
//       }
//     };
//     loadRelatedProducts();
//     return () => {
//       active = false;
//     };
//   }, []);

//   const recommendedProducts = useMemo(() => {
//     if (!product || !Array.isArray(allProducts)) return [];

//     const currentId = getProductId(product);

//     const normalize = (value) =>
//       String(value ?? "")
//         .trim()
//         .toLowerCase();

//     const currentCategory = normalize(
//       product.c_category ||
//         product.category ||
//         product.c_subCategory ||
//         product.subCategory,
//     );

//     const currentCollection = normalize(
//       product.c_collection || product.collection,
//     );

//     const currentShop = normalize(product.c_shop || product.shop);

//     return allProducts
//       .filter((item) => {
//         const itemId = getProductId(item);
//         if (!itemId || itemId === currentId) return false;

//         const status = normalize(item?.c_status || "active");
//         if (status === "hidden") return false;

//         const category = normalize(
//           item?.c_category ||
//             item?.category ||
//             item?.c_subCategory ||
//             item?.subCategory,
//         );
//         const collection = normalize(item?.c_collection || item?.collection);
//         const shop = normalize(item?.c_shop || item?.shop);

//         // Only show genuinely related products.
//         return Boolean(
//           (currentCategory && category && category === currentCategory) ||
//           (currentCollection &&
//             collection &&
//             collection === currentCollection) ||
//           (currentShop && shop && shop === currentShop),
//         );
//       })
//       .map((item, index) => {
//         const category = normalize(
//           item?.c_category ||
//             item?.category ||
//             item?.c_subCategory ||
//             item?.subCategory,
//         );
//         const collection = normalize(item?.c_collection || item?.collection);
//         const shop = normalize(item?.c_shop || item?.shop);

//         let score = 0;

//         if (currentCategory && category === currentCategory) score += 6;
//         if (currentCollection && collection === currentCollection) score += 4;
//         if (currentShop && shop === currentShop) score += 2;

//         if (Number(item?.c_rating || 0) >= 4.5) score += 1;

//         return { item, score, index };
//       })
//       .sort((a, b) => b.score - a.score || a.index - b.index)
//       .map(({ item }) => item);
//   }, [allProducts, product]);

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
//       } // ONE GLOBAL SELECTED ADDRESS for the whole website.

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
//       } // Check the selected address pincode against db.json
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
//   }; // =========================================================
//   // INITIAL ADDRESS LOAD
//   // =========================================================

//   useEffect(() => {
//     loadSelectedAddress();
//   }, []); // =========================================================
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
//   }, []); // =========================================================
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
//   }, [product]); // =========================================================
//   // RESET IMAGE
//   // =========================================================

//   useEffect(() => {
//     setActiveImage(0);
//     setGalleryImageIndex(0);
//   }, [productImages.length]);

//   // =========================================================
//   // IMAGE GALLERY KEYBOARD CONTROLS
//   // Left / Right = previous / next image
//   // Escape = close full-screen viewer
//   // Works for both logged-in and logged-out users
//   // =========================================================

//   useEffect(() => {
//     if (productImages.length === 0) return;

//     const handleGalleryKeyDown = (event) => {
//       const tag = event.target?.tagName?.toLowerCase();
//       if (
//         tag === "input" ||
//         tag === "textarea" ||
//         event.target?.isContentEditable
//       ) {
//         return;
//       }

//       if (event.key === "ArrowLeft") {
//         event.preventDefault();
//         setActiveImage((current) => {
//           const nextIndex =
//             current === 0 ? productImages.length - 1 : current - 1;
//           setGalleryImageIndex(nextIndex);
//           return nextIndex;
//         });
//       }

//       if (event.key === "ArrowRight") {
//         event.preventDefault();
//         setActiveImage((current) => {
//           const nextIndex =
//             current === productImages.length - 1 ? 0 : current + 1;
//           setGalleryImageIndex(nextIndex);
//           return nextIndex;
//         });
//       }

//       if (event.key === "Escape" && showImageModal) {
//         event.preventDefault();
//         setShowImageModal(false);
//       }
//     };

//     window.addEventListener("keydown", handleGalleryKeyDown);
//     return () => window.removeEventListener("keydown", handleGalleryKeyDown);
//   }, [productImages.length, showImageModal]);

//   // =========================================================
//   //
//   // =========================================================

//   const currentPrice = Number(product?.c_price || 0);

//   const discountPercent = 20;

//   const originalPrice =
//     currentPrice > 0
//       ? Math.round(currentPrice / (1 - discountPercent / 100))
//       : 0;

//   const ratingValue = Number(product?.c_rating || 4.5);
//   const reviewCount = Number(product?.c_reviews || 120);

//   const physicalStock = Number(
//     product?.c_stock ?? product?.stock ?? product?.quantity ?? 10,
//   );
//   const liveStock =
//     availableStock === null
//       ? Math.max(0, Number.isFinite(physicalStock) ? physicalStock : 0)
//       : Math.max(0, availableStock);

//   const productStatus = String(product?.c_status ?? "active").toLowerCase();
//   const isProductAvailable = productStatus !== "hidden" && liveStock > 0;

//   const stockLabel = !isProductAvailable
//     ? "Out of stock"
//     : liveStock <= 5
//       ? `Only ${liveStock.toLocaleString("en-IN")} left`
//       : liveStock <= 10
//         ? `${liveStock.toLocaleString("en-IN")} available`
//         : "In stock";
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
//   }; // =========================================================
//   // ADD TO CART
//   // =========================================================

//   const handleAddToCart = async () => {
//     // Nothing is added when the product page opens.
//     // Cart changes happen only when this function is called by the
//     // Add to Cart button.
//     if (!user) {
//       toast.error("Please login to your account first");
//       navigate("/login", {
//         state: {
//           returnTo: location.pathname,
//         },
//       });
//       return false;
//     }

//     if (!product) {
//       toast.error("Product is not available");
//       return false;
//     }

//     if (!deliveryAvailable) {
//       toast.error("Delivery is not available for this pincode");
//       return false;
//     }

//     try {
//       // Use the single CartContext implementation used by the Cart page.
//       // This adds the product to /cart only because this button was clicked.
//       await addToCart(product);

//       setAddedToCart(true);
//       window.dispatchEvent(new Event("cartUpdated"));

//       toast.success("Product added to cart 🛒");
//       return true;
//     } catch (error) {
//       console.error("Add to cart error:", error);

//       if (error?.message === "LOGIN_REQUIRED") {
//         toast.error("Please login to your account first");
//       } else if (error?.code === "OUT_OF_STOCK") {
//         toast.error("Sorry, this product is out of stock");
//         await refreshAvailableStock();
//       } else if (error?.code === "STOCK_LIMIT") {
//         toast.error(
//           `Only ${Number(error.available || 0).toLocaleString("en-IN")} available right now`,
//         );
//         await refreshAvailableStock();
//       } else if (error?.code === "PRODUCT_HIDDEN") {
//         toast.error("This product is currently unavailable");
//         await refreshAvailableStock();
//       } else if (error?.response?.status === 404) {
//         toast.error(
//           "Cart not found. Please make sure JSON Server is running on port 3000.",
//         );
//       } else {
//         toast.error("Unable to add to cart");
//       }

//       return false;
//     }
//   };

//   // BUY NOW
//   // =========================================================

//   const handleBuyNow = async () => {
//     if (!user) {
//       toast.error("Please login to your account first");
//       navigate("/login", {
//         state: {
//           returnTo: location.pathname,
//         },
//       });
//       return;
//     }

//     if (!product) {
//       return;
//     }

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

//     // IMPORTANT:
//     // Buy Now is a separate checkout flow.
//     // It does NOT add/increase this product in the normal cart.
//     const buyNowItem = {
//       id: `buy-now-${String(product.id || product.productId)}`,
//       userId: String(user.id || user.email || user.username || ""),
//       productId: String(product.productId || product.id),
//       c_name: product.c_name,
//       c_shop: product.c_shop || "Abhira & Aura",
//       c_collection: product.c_collection || "",
//       c_price: Number(product.c_price || 0),
//       c_mrp: Number(product.c_mrp || originalPrice),
//       c_discount: `${discountPercent}% off`,
//       c_img: product.c_img || "",
//       c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
//       c_deliveryDays: Number(deliveryDays || 5),
//       c_deliveryCharge: Number(deliveryCharge || 0),
//       c_returnDays: Number(product.c_returnDays || 10),
//       c_rating: Number(product.c_rating || 4.5),
//       c_reviews: Number(product.c_reviews || 120),
//       qty: 1,
//     };

//     navigate("/checkout", {
//       state: {
//         buyNowItem,
//         returnTo: location.pathname,
//       },
//     });
//   };

//   // WISHLIST
//   // =========================================================

//   const handleWishlist = async () => {
//     if (!product) {
//       return;
//     }

//     if (!user) {
//       toast.error("Please login to use wishlist");
//       navigate("/login", {
//         state: { returnTo: location.pathname },
//       });
//       return;
//     }

//     try {
//       const response = await API.get("/saveLater");
//       const saved = Array.isArray(response.data) ? response.data : [];

//       const userId = String(user.id || user.email || user.username || "");
//       const productId = String(product.productId || product.id);

//       // Only records explicitly marked as wishlist belong here.
//       const wishlistItem = saved.find(
//         (item) =>
//           item.type === "wishlist" &&
//           String(item.productId) === productId &&
//           String(item.userId || "") === userId,
//       );

//       if (wishlistItem) {
//         await API.delete(`/saveLater/${wishlistItem.id}`);

//         setWishlist(false);
//         window.dispatchEvent(new Event("wishlistUpdated"));
//         toast.success("Removed from wishlist");
//         return;
//       }

//       // Migrate an older record that was incorrectly stored in
//       // saveLater without a type. This keeps it out of Saved for Later.
//       const oldRecord = saved.find(
//         (item) =>
//           !item.type &&
//           String(item.productId) === productId &&
//           (!item.userId || String(item.userId) === userId),
//       );

//       if (oldRecord) {
//         await API.patch(`/saveLater/${oldRecord.id}`, {
//           type: "wishlist",
//           userId,
//           createdAt: oldRecord.createdAt || new Date().toISOString(),
//         });
//       } else {
//         await API.post("/saveLater", {
//           id: Date.now().toString(),
//           type: "wishlist",
//           userId,
//           productId,
//           c_name: product.c_name,
//           c_shop: product.c_shop || "Abhira & Aura",
//           c_collection: product.c_collection || "",
//           c_price: Number(product.c_price || 0),
//           c_mrp: Number(product.c_mrp || product.c_price || 0),
//           c_discount: product.c_discount || "",
//           c_img: product.c_img || "",
//           c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
//           qty: 1,
//           createdAt: new Date().toISOString(),
//         });
//       }

//       setWishlist(true);
//       window.dispatchEvent(new Event("wishlistUpdated"));
//       window.dispatchEvent(new Event("cartUpdated"));
//       toast.success("Added to wishlist ❤️");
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
//       if (!product || !user) {
//         setWishlist(false);
//         return;
//       }

//       try {
//         const response = await API.get("/saveLater");
//         const items = Array.isArray(response.data) ? response.data : [];

//         const userId = String(user.id || user.email || user.username || "");
//         const productId = String(product.productId || product.id);

//         const exists = items.some(
//           (item) =>
//             item.type === "wishlist" &&
//             String(item.productId) === productId &&
//             String(item.userId || "") === userId,
//         );

//         setWishlist(exists);
//       } catch (error) {
//         console.log("Wishlist check error:", error);
//         setWishlist(false);
//       }
//     };

//     checkWishlist();
//   }, [product, user]);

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
//   }; // =========================================================
//   // CHANGE ADDRESS
//   // =========================================================

//   const handleChangeAddress = () => {
//     navigate("/saved-address", {
//       state: {
//         returnTo: location.pathname,
//       },
//     });
//   }; // =========================================================
//   // CHECK WHETHER PRODUCT IS ALREADY IN CART
//   // =========================================================

//   useEffect(() => {
//     const checkCartStatus = async () => {
//       if (!product || !user) {
//         setAddedToCart(false);
//         return;
//       }

//       try {
//         const response = await API.get("/cart");
//         const cart = Array.isArray(response.data) ? response.data : [];

//         const productId = String(product.productId || product.id);
//         const userId = String(user.id || user.email || user.username || "");

//         const exists = cart.some(
//           (item) =>
//             String(item.productId) === productId &&
//             String(item.userId || "") === userId,
//         );

//         setAddedToCart(exists);
//       } catch (error) {
//         console.log("Cart status error:", error);
//         setAddedToCart(false);
//       }
//     };

//     checkCartStatus();
//   }, [product, user]);

//   useEffect(() => {
//     const handleCartUpdated = () => {
//       const checkCart = async () => {
//         if (!product || !user) {
//           setAddedToCart(false);
//           return;
//         }

//         try {
//           const response = await API.get("/cart");
//           const cart = Array.isArray(response.data) ? response.data : [];

//           const productId = String(product.productId || product.id);
//           const userId = String(user.id || user.email || user.username || "");

//           setAddedToCart(
//             cart.some(
//               (item) =>
//                 String(item.productId) === productId &&
//                 String(item.userId || "") === userId,
//             ),
//           );
//         } catch (error) {
//           console.log("Cart status update error:", error);
//           setAddedToCart(false);
//         }
//       };

//       checkCart();
//     };

//     window.addEventListener("cartUpdated", handleCartUpdated);

//     return () => {
//       window.removeEventListener("cartUpdated", handleCartUpdated);
//     };
//   }, [product, user]);

//   // LOADING
//   // =========================================================
//   // =========================================================
//   // LOADING / PAGE
//   // =========================================================

//   if (loading && !product) {
//     return (
//       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center">
//                                {" "}
//         <div className="text-center">
//                                        {" "}
//           <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
//                                        {" "}
//           <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
//                                     Loading product...                    {" "}
//           </p>
//                                    {" "}
//         </div>
//                            {" "}
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center px-4">
//                                {" "}
//         <div className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] p-8 text-center shadow-sm max-w-md w-full">
//                              {" "}
//           <p className="text-lg font-semibold">Product not found</p>
//                            {" "}
//           <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
//                                     The product you are looking for is not
//             available.                                {" "}
//           </p>
//                                        {" "}
//           <button
//             type="button"
//             onClick={() => navigate("/designs")}
//             className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//           >
//                                     Go Back                    {" "}
//           </button>
//                                    {" "}
//         </div>
//                            {" "}
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#fff8f7] dark:bg-[#0f172a] text-gray-900 dark:text-white">
//                        {" "}
//       <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-3 sm:py-5">
//                                {" "}
//         <div className="mb-3">
//           <Link
//             to="/designs"
//             className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
//           >
//             ← Back to designs
//           </Link>
//         </div>
//         <nav
//           aria-label="Breadcrumb"
//           className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm mb-4 text-gray-500 dark:text-gray-400"
//         >
//           <Link
//             to="/"
//             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//           >
//             Home
//           </Link>
//           <span>/</span>
//           <Link
//             to="/designs"
//             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//           >
//             Designs
//           </Link>
//           <span>/</span>
//           <Link
//             to={`/designs?category=${encodeURIComponent(
//               product.c_category || "Artificial Jewellery",
//             )}`}
//             className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//           >
//             {product.c_category || "Artificial Jewellery"}
//           </Link>
//           <span>/</span>
//           <span className="font-semibold text-gray-700 dark:text-gray-200 truncate max-w-[260px]">
//             {product.c_name}
//           </span>
//         </nav>
//                                {" "}
//         {/* =====================================================

//             PRODUCT TOP SECTION

//             ===================================================== */}
//                                {" "}
//         <div className="bg-white/95 dark:bg-[#172033] border border-[#f0e2e2] dark:border-[#33476b] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(180,120,120,0.08)]">
//                                        {" "}
//           <div className="grid grid-cols-1 lg:grid-cols-[54%_46%]">
//                                                {" "}
//             {/* =================================================
//               IMAGE SECTION
//               - Large active image
//               - Clicking a thumbnail changes the large image
//               - Clicking the large image opens full-screen viewer
//               - Left / Right keyboard keys change photos
//               ================================================= */}
//             <div className="p-3 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#f0e2e2] dark:border-[#33476b]">
//               <div className="lg:flex lg:gap-4">
//                 {/* Vertical thumbnails on desktop */}
//                 {productImages.length > 1 && (
//                   <div className="hidden lg:flex w-[72px] shrink-0 flex-col items-center gap-2">
//                     <button
//                       type="button"
//                       onClick={() =>
//                         setActiveImage((prev) =>
//                           prev === 0 ? productImages.length - 1 : prev - 1,
//                         )
//                       }
//                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
//                       aria-label="Previous product image"
//                     >
//                       <FaChevronUp className="mx-auto text-xs" />
//                     </button>

//                     <div className="w-full flex flex-col gap-2">
//                       {productImages.map((image, index) => (
//                         <button
//                           key={`${image}-desktop-thumb-${index}`}
//                           type="button"
//                           onClick={() => {
//                             setActiveImage(index);
//                             setGalleryImageIndex(index);
//                           }}
//                           className={`relative w-full h-[62px] rounded-xl overflow-hidden bg-white dark:bg-[#111827] border-2 transition-all ${
//                             activeImage === index
//                               ? "border-[#ef3156] ring-2 ring-[#ef3156]/20"
//                               : "border-gray-200 dark:border-[#33476b] hover:border-[#f39aaa]"
//                           }`}
//                           aria-label={`View product image ${index + 1}`}
//                         >
//                           <img
//                             src={image}
//                             alt={`${product.c_name} thumbnail ${index + 1}`}
//                             className="w-full h-full object-cover"
//                             draggable="false"
//                             onError={(event) => {
//                               event.currentTarget.onerror = null;
//                               event.currentTarget.src =
//                                 "https://placehold.co/300x300/f8f8f8/6b7280?text=No+Image";
//                             }}
//                           />
//                         </button>
//                       ))}
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() =>
//                         setActiveImage((prev) =>
//                           prev === productImages.length - 1 ? 0 : prev + 1,
//                         )
//                       }
//                       className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
//                       aria-label="Next product image"
//                     >
//                       <FaChevronDown className="mx-auto text-xs" />
//                     </button>
//                   </div>
//                 )}

//                 <div className="relative flex-1 min-w-0">
//                   {/* Image actions */}
//                   <div className="absolute top-3 right-3 z-20 flex gap-2">
//                     <button
//                       type="button"
//                       onClick={handleWishlist}
//                       title={
//                         wishlist ? "Remove from wishlist" : "Add to wishlist"
//                       }
//                       aria-label={
//                         wishlist ? "Remove from wishlist" : "Add to wishlist"
//                       }
//                       className={`w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center hover:scale-105 transition ${
//                         wishlist
//                           ? "text-[#ef3156]"
//                           : "text-gray-700 dark:text-gray-200 hover:text-[#ef3156]"
//                       }`}
//                     >
//                       <FaHeart className={wishlist ? "fill-current" : ""} />
//                     </button>

//                     <button
//                       type="button"
//                       onClick={handleShare}
//                       title="Share product"
//                       aria-label="Share product"
//                       className="w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-blue-600 transition hover:scale-105"
//                     >
//                       <FaShareAlt />
//                     </button>
//                   </div>

//                   {/* Discount badge */}
//                   {discountPercent > 0 && (
//                     <span className="absolute left-3 top-3 z-10 rounded-lg bg-[#ef3156] px-3 py-1.5 text-xs sm:text-sm font-extrabold text-white shadow-md">
//                       {discountPercent}% OFF
//                     </span>
//                   )}

//                   {/* Main image */}
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setGalleryImageIndex(activeImage);
//                       setShowImageModal(true);
//                     }}
//                     className="group relative w-full h-[330px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#f8efed] dark:bg-[#17233a] border border-[#eadbdb] dark:border-[#33476b] overflow-hidden flex items-center justify-center cursor-zoom-in shadow-sm"
//                   >
//                     <img
//                       src={productImages[activeImage] || productImages[0]}
//                       alt={`${product.c_name} - image ${activeImage + 1}`}
//                       className="w-full h-full object-cover object-center"
//                       draggable="false"
//                       onError={(event) => {
//                         event.currentTarget.onerror = null;
//                         event.currentTarget.src =
//                           "https://placehold.co/1000x1000/f8f8f8/6b7280?text=No+Image";
//                       }}
//                     />

//                     <span className="absolute bottom-4 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
//                       {activeImage + 1} / {productImages.length}
//                     </span>

//                     {productImages.length > 1 && (
//                       <>
//                         <span
//                           onClick={(event) => {
//                             event.preventDefault();
//                             event.stopPropagation();
//                             setActiveImage((prev) =>
//                               prev === 0 ? productImages.length - 1 : prev - 1,
//                             );
//                           }}
//                           className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
//                         >
//                           ‹
//                         </span>

//                         <span
//                           onClick={(event) => {
//                             event.preventDefault();
//                             event.stopPropagation();
//                             setActiveImage((prev) =>
//                               prev === productImages.length - 1 ? 0 : prev + 1,
//                             );
//                           }}
//                           className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
//                         >
//                           ›
//                         </span>
//                       </>
//                     )}
//                   </button>

//                   {/* Mobile thumbnails */}
//                   {productImages.length > 1 && (
//                     <div className="mt-3 flex lg:hidden gap-2 overflow-x-auto pb-1">
//                       {productImages.map((image, index) => (
//                         <button
//                           key={`${image}-mobile-thumb-${index}`}
//                           type="button"
//                           onClick={() => {
//                             setActiveImage(index);
//                             setGalleryImageIndex(index);
//                           }}
//                           className={`w-16 h-16 shrink-0 rounded-lg overflow-hidden border-2 ${
//                             activeImage === index
//                               ? "border-[#ef3156]"
//                               : "border-gray-200 dark:border-[#33476b]"
//                           }`}
//                         >
//                           <img
//                             src={image}
//                             alt={`${product.c_name} thumbnail ${index + 1}`}
//                             className="w-full h-full object-cover"
//                           />
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//             {/* =================================================

//                 PRODUCT INFORMATION

//                 ================================================= */}
//                                                {" "}
//             <div className="relative p-4 sm:p-6 lg:p-6">
//                                                        {" "}
//               <div className="pr-24 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
//                                                 {product.c_shop || "Abhira & Aura"}
//                                                 <span className="mx-2">•</span>
//                                              {" "}
//                 <span className="text-emerald-600 font-semibold">
//                                                       Verified Seller
//                                        {" "}
//                 </span>
//                                                            {" "}
//               </div>
//                                                        {" "}
//               <h1 className="mt-2 text-lg sm:text-xl font-semibold leading-6">
//                                                 {product.c_name}
//                            {" "}
//               </h1>
//                                                        {" "}
//               <div className="mt-3 flex items-center gap-2">
//                                                                {" "}
//                 <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-2 py-1 text-sm font-bold">
//                                                       {product.c_rating || 4.5}
//                                                    {" "}
//                   <FaStar className="text-[11px]" />
//                                        {" "}
//                 </span>
//                                                                {" "}
//                 <span className="text-sm text-gray-500 dark:text-gray-400">
//                                                       {product.c_reviews || 120}{" "}
//                   Ratings & Reviews
//                        {" "}
//                 </span>
//                                                            {" "}
//               </div>
//                                                        {" "}
//               <div className="mt-5">
//                 <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
//                   <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
//                     ₹{currentPrice.toLocaleString("en-IN")}
//                   </span>

//                   <span className="text-base sm:text-lg text-gray-500 dark:text-gray-400 line-through">
//                     ₹{originalPrice.toLocaleString("en-IN")}
//                   </span>

//                   <span className="px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-bold">
//                     {discountPercent}% OFF
//                   </span>
//                 </div>

//                 <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
//                   <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 font-bold text-emerald-600 dark:text-emerald-400">
//                     <FaCheckCircle />
//                     Price checked
//                   </span>
//                   <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1.5 font-bold text-blue-600 dark:text-blue-400">
//                     <FaClock />
//                     Delivery estimate shown below
//                   </span>
//                 </div>

//                 <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
//                   Inclusive of all applicable taxes
//                 </p>
//               </div>
//               {/* =================================================

//                   DELIVERY

//                   ================================================= */}
//                                                        {" "}
//               <div className="mt-6">
//                                                                {" "}
//                 <h2 className="text-lg font-semibold mb-3">Delivery details</h2>
//                                                                {" "}
//                 {selectedAddress ? (
//                   <div className="rounded-xl overflow-hidden border border-[#eadcdc] dark:border-[#33476b] shadow-sm bg-white dark:bg-[#111827]">
//                                                                                {" "}
//                     <div className="flex items-center gap-3 px-3 py-3 bg-blue-50/80 dark:bg-blue-500/10">
//
//                              {" "}
//                       <FaMapMarkerAlt className="text-blue-600 shrink-0" />
//
//                        {" "}
//                       <p className="text-sm flex-1 min-w-0 truncate">
//
//                                        {" "}
//                         {selectedAddress.fullAddress ||
//                           [
//                             selectedAddress.houseNo,

//                             selectedAddress.area,

//                             selectedAddress.street,

//                             selectedAddress.city,

//                             selectedAddress.state,

//                             selectedAddress.pincode,
//                           ]

//                             .filter(Boolean)

//                             .join(", ")}
//
//                                    {" "}
//                       </p>
//
//                              {" "}
//                       <button
//                         type="button"
//                         onClick={handleChangeAddress}
//                         className="text-blue-600 dark:text-blue-400 font-bold text-sm whitespace-nowrap hover:underline"
//                       >
//                                                                         Change
//
//                                  {" "}
//                       </button>
//
//                          {" "}
//                     </div>
//                                                                                {" "}
//                     <div
//                       className={`flex items-center justify-between gap-3 px-3 py-2.5 border-t ${
//                         isProductAvailable
//                           ? "bg-emerald-50/70 dark:bg-emerald-500/10"
//                           : "bg-red-50/70 dark:bg-red-500/10"
//                       }`}
//                     >
//                       <div className="flex items-center gap-2 min-w-0">
//                         <span
//                           className={`h-2.5 w-2.5 rounded-full shrink-0 ${
//                             isProductAvailable ? "bg-emerald-500" : "bg-red-500"
//                           }`}
//                         />
//                         <span
//                           className={`text-sm font-bold ${
//                             isProductAvailable
//                               ? "text-emerald-700 dark:text-emerald-400"
//                               : "text-red-700 dark:text-red-400"
//                           }`}
//                         >
//                           Product{" "}
//                           {isProductAvailable ? "available" : "unavailable"}
//                         </span>
//                       </div>
//                       <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
//                         {stockLabel}
//                       </span>
//                     </div>
//                     {deliveryLoading ? (
//                       <div className="px-3 py-3 text-sm text-gray-500">
//                                                                         Checking
//                         delivery                         availability...
//                                                            {" "}
//                       </div>
//                     ) : deliveryAvailable ? (
//                       <>
//
//                                        {" "}
//                         <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
//
//                                                  {" "}
//                           <FaTruck className="text-gray-600" />
//
//                                {" "}
//                           <strong className="text-sm">
//
//                                 Delivery by                            {" "}
//                             {getDeliveryDate()}
//                                              {" "}
//                           </strong>
//
//                                              {" "}
//                         </div>
//
//                                        {" "}
//                         <div className="flex items-start gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
//
//                                                  {" "}
//                           <FaStore className="text-gray-600 mt-1" />
//
//                                      {" "}
//                           <div>
//
//                                                            {" "}
//                             <p className="text-sm font-medium">
//
//                                         Fulfilled by
//                                 {product.c_shop || "Abhira & Aura"}
//
//                                                  {" "}
//                             </p>
//
//                                                            {" "}
//                             <p className="text-xs text-gray-500 mt-0.5">
//
//                                         Secure packaging and
//                                         delivery
//                                                      {" "}
//                             </p>
//
//                                                        {" "}
//                           </div>
//
//                                              {" "}
//                         </div>
//
//                                    {" "}
//                       </>
//                     ) : (
//                       <div className="px-3 py-3 border-t border-red-200 bg-red-50 dark:bg-red-500/10">
//
//                                        {" "}
//                         <p className="text-sm font-semibold text-red-600">
//
//                           Delivery not available
//                                                                    {" "}
//                         </p>
//
//                                        {" "}
//                         <p className="text-xs text-red-500 mt-1">
//                                                                              {" "}
//                           {deliveryMessage}
//                                                              {" "}
//                         </p>
//
//                                        {" "}
//                         <button
//                           type="button"
//                           onClick={handleChangeAddress}
//                           className="mt-2 text-blue-600 font-semibold text-sm"
//                         >
//
//                           Change Address
//                                                            {" "}
//                         </button>
//
//                                    {" "}
//                       </div>
//                     )}
//                                                                            {" "}
//                   </div>
//                 ) : (
//                   <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-500/10 p-3">
//                                                                                {" "}
//                     <p className="text-sm font-semibold text-red-600">
//                                                                   No delivery
//                       address
//                                  {" "}
//                     </p>
//                                                                                {" "}
//                     <button
//                       type="button"
//                       onClick={handleChangeAddress}
//                       className="mt-2 text-blue-600 font-semibold text-sm"
//                     >
//                                                                   Add address
//                                                            {" "}
//                     </button>
//                                                                            {" "}
//                   </div>
//                 )}
//                                                            {" "}
//               </div>
//                                                        {" "}
//               {/* =================================================

//                   CART / BUY BUTTONS

//                   ================================================= */}
//                                                        {" "}
//               {!isAdmin && (
//                 <div className="grid grid-cols-2 gap-2 mt-5">
//                   <button
//                     type="button"
//                     onClick={
//                       addedToCart && user
//                         ? () => navigate("/cart")
//                         : handleAddToCart
//                     }
//                     disabled={Boolean(
//                       (user && !deliveryAvailable) || !isProductAvailable,
//                     )}
//                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
//                       !user || deliveryAvailable
//                         ? addedToCart && user
//                           ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
//                           : "border-gray-300 dark:border-[#4a5f82] bg-white dark:bg-[#263653] hover:bg-gray-50 dark:hover:bg-[#30415f]"
//                         : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200"
//                     }`}
//                   >
//                     <FaShoppingCart />
//                     {!isProductAvailable
//                       ? "Out of Stock"
//                       : user && addedToCart
//                         ? "Go to cart"
//                         : "Add to Cart"}
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleBuyNow}
//                     disabled={Boolean(
//                       (user && !deliveryAvailable) || !isProductAvailable,
//                     )}
//                     className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
//                       !user || deliveryAvailable
//                         ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
//                         : "bg-gray-200 text-gray-400 cursor-not-allowed"
//                     }`}
//                   >
//                     <FaBolt />
//                     {isProductAvailable
//                       ? `Buy at ₹ ${currentPrice.toLocaleString("en-IN")}`
//                       : "Currently unavailable"}
//                   </button>
//                 </div>
//               )}
//                                                    {" "}
//             </div>
//                                            {" "}
//           </div>
//                                    {" "}
//         </div>
//                                 {/* Mobile quick-buy bar */}
//         {/* =====================================================

//             HIGHLIGHTS

//             ===================================================== */}
//                {" "}
//         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden transition-colors duration-200">
//                    {" "}
//           <button
//             type="button"
//             onClick={() => setShowHighlights(!showHighlights)}
//             className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition-colors"
//           >
//                        {" "}
//             <div>
//                            {" "}
//               <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
//                                 Highlights              {" "}
//               </h2>
//                            {" "}
//               <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
//                                 Important product information              {" "}
//               </p>
//                          {" "}
//             </div>
//                        {" "}
//             <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-gray-700 dark:text-gray-200">
//                            {" "}
//               {showHighlights ? <FaChevronUp /> : <FaChevronDown />}
//                {" "}
//             </span>
//                      {" "}
//           </button>
//                    {" "}
//           {showHighlights && (
//             <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//                            {" "}
//               <div className="rounded-xl p-4 bg-blue-50 dark:bg-[#172b4d] border border-blue-100 dark:border-blue-900/60 transition-colors duration-200">
//                                {" "}
//                 <FaTruck className="text-blue-600 dark:text-blue-400 text-lg" />
//                                {" "}
//                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
//                                     Fast Delivery                {" "}
//                 </p>
//                                {" "}
//                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
//                                     Delivery based on your pincode.
//                      {" "}
//                 </p>
//                              {" "}
//               </div>
//                            {" "}
//               <div className="rounded-xl p-4 bg-green-50 dark:bg-[#143326] border border-green-100 dark:border-green-900/60 transition-colors duration-200">
//                                {" "}
//                 <FaUndo className="text-green-600 dark:text-green-400 text-lg" />
//                                {" "}
//                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
//                                     Easy Returns                {" "}
//                 </p>
//                                {" "}
//                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
//                                     {product.c_returnDays || 10}-day return
//                   option.                {" "}
//                 </p>
//                              {" "}
//               </div>
//                            {" "}
//               <div className="rounded-xl p-4 bg-red-50 dark:bg-[#3a2026] border border-red-100 dark:border-red-900/60 transition-colors duration-200">
//                                {" "}
//                 <FaHeart className="text-red-500 dark:text-red-400 text-lg" />
//                              {" "}
//                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
//                                     Wishlist                {" "}
//                 </p>
//                                {" "}
//                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
//                                     Save this design for later.
//                    {" "}
//                 </p>
//                              {" "}
//               </div>
//                            {" "}
//               <div className="rounded-xl p-4 bg-gray-100 dark:bg-[#202b3d] border border-gray-200 dark:border-gray-700 transition-colors duration-200">
//                                {" "}
//                 <FaShieldAlt className="text-blue-600 dark:text-blue-400 text-lg" />
//                                {" "}
//                 <p className="mt-2 font-semibold text-gray-900 dark:text-white">
//                                     Secure Shopping                {" "}
//                 </p>
//                                {" "}
//                 <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
//                                     Safe and simple shopping experience.
//                          {" "}
//                 </p>
//                              {" "}
//               </div>
//                          {" "}
//             </div>
//           )}
//                  {" "}
//         </div>
//                {" "}
//         {/* =====================================================

//             ALL DETAILS

//             ===================================================== */}
//                                {" "}
//         <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
//                                        {" "}
//           <button
//             type="button"
//             onClick={() => setShowAllDetails(!showAllDetails)}
//             className="w-full px-5 py-4 flex items-center justify-between text-left"
//           >
//                                                {" "}
//             <div>
//                                                        {" "}
//               <h2 className="text-lg font-semibold">All details</h2>
//                                        {" "}
//             </div>
//                                                {" "}
//             <span className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
//                                                        {" "}
//               {showAllDetails ? <FaChevronUp /> : <FaChevronDown />}
//                                        {" "}
//             </span>
//                                            {" "}
//           </button>
//                                        {" "}
//           {showAllDetails && (
//             <div className="px-5 pb-5">
//                                                        {" "}
//               <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-[#33476b] pb-3">
//                                                                {" "}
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
//                                                                   {tab}
//                                                    {" "}
//                     </button>
//                   ),
//                 )}
//                                                            {" "}
//               </div>
//                                                        {" "}
//               <div className="pt-5">
//                                                                {" "}
//                 {activeDetailTab === "Specifications" && (
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                                                                                {" "}
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//
//                              {" "}
//                       <p className="text-xs text-gray-500">Product Name</p>
//
//                         <p className="mt-1 font-semibold">{product.c_name}</p>
//
//                        {" "}
//                     </div>
//                                                                                {" "}
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//
//                               <p className="text-xs text-gray-500">Shop</p>
//
//                        {" "}
//                       <p className="mt-1 font-semibold">
//                                                                        {" "}
//                         {product.c_shop || "Abhira & Aura"}
//                                                                    {" "}
//                       </p>
//
//                          {" "}
//                     </div>
//                                                                                {" "}
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//
//                              {" "}
//                       <p className="text-xs text-gray-500">Collection</p>
//                                                                                {" "}
//                       <p className="mt-1 font-semibold">
//
//                                         {product.c_collection || "recently"}
//
//                                {" "}
//                       </p>
//
//                          {" "}
//                     </div>
//                                                                                {" "}
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//
//                               <p className="text-xs text-gray-500">Price</p>
//
//                          {" "}
//                       <p className="mt-1 font-semibold">
//                                                                         ₹
//                                           {currentPrice.toLocaleString("en-IN")}
//
//                                    {" "}
//                       </p>
//
//                          {" "}
//                     </div>
//                                                                                {" "}
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//
//                               <p className="text-xs text-gray-500">Rating</p>
//
//                          {" "}
//                       <p className="mt-1 font-semibold">
//                                                                        {" "}
//                         {product.c_rating || 4.5} ★
//                                                                {" "}
//                       </p>
//
//                          {" "}
//                     </div>
//                                                                                {" "}
//                     <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//
//                               <p className="text-xs text-gray-500">Reviews</p>
//
//                            {" "}
//                       <p className="mt-1 font-semibold">
//                                                                        {" "}
//                         {product.c_reviews || 120}
//                                                              {" "}
//                       </p>
//
//                          {" "}
//                     </div>
//                                                                            {" "}
//                   </div>
//                 )}
//                                                                {" "}
//                 {activeDetailTab === "Description" && (
//                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                                                                                {" "}
//                     <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
//
//                              {" "}
//                       {product.c_description ||
//                         product.description ||
//                         "This product is available from the selected seller. Product details and specifications are shown above."}
//
//                          {" "}
//                     </p>
//                                                                            {" "}
//                   </div>
//                 )}
//                                                                {" "}
//                 {activeDetailTab === "Manufacturer info" && (
//                   <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
//                                                                                {" "}
//                     <p className="text-xs text-gray-500">
//                                                                   Manufacturer /
//                       Seller
//                                {" "}
//                     </p>
//                                                                                {" "}
//                     <p className="mt-1 font-semibold">
//
//                              {" "}
//                       {product.c_manufacturer ||
//                         product.manufacturer ||
//                         product.c_shop ||
//                         "Abhira & Aura"}
//
//                          {" "}
//                     </p>
//                                                                                {" "}
//                     <p className="mt-3 text-sm text-gray-500">
//                                                                   Seller
//                       information provided by the                       product
//                       database.                                        {" "}
//                     </p>
//                                                                            {" "}
//                   </div>
//                 )}
//                                                            {" "}
//               </div>
//                                                    {" "}
//             </div>
//           )}
//                                    {" "}
//         </div>
//                                {" "}
//         {/* =====================================================

//             RATINGS & REVIEWS

//             ===================================================== */}
//                                {" "}
//         <div className="mt-5 mb-28 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
//                                        {" "}
//           <button
//             type="button"
//             onClick={() => setShowReviews(!showReviews)}
//             className="w-full px-5 py-4 flex items-center justify-between text-left"
//           >
//                                                {" "}
//             <div>
//                                                        {" "}
//               <h2 className="text-xl sm:text-2xl font-bold">
//                                                 Ratings and reviews
//                                {" "}
//               </h2>
//                                                    {" "}
//             </div>
//                                                {" "}
//             <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
//                                          {" "}
//               {showReviews ? <FaChevronUp /> : <FaChevronDown />}
//                                    {" "}
//             </span>
//                                            {" "}
//           </button>
//                                        {" "}
//           {showReviews && (
//             <div className="px-5 pb-6">
//                                           {/* Rating summary */}
//                          {" "}
//               <div className="flex flex-wrap items-center gap-3">
//                                                                {" "}
//                 <span className="text-2xl sm:text-3xl font-bold">
//                                                       {product.c_rating || 4.5}
//                                                                  {" "}
//                 </span>
//                                                                {" "}
//                 <span className="text-green-600 text-xl">★</span>               {" "}
//                                {" "}
//                 <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-medium">
//                                                       Very Good                {" "}
//                                  {" "}
//                 </span>
//                                                            {" "}
//               </div>
//                                                        {" "}
//               <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
//                                                 based on{" "}
//                 {product.c_reviews || 120} ratings by ✓                 Verified
//                 Buyers                            {" "}
//               </p>
//                                           {/* Rating tags */}
//                      {" "}
//               <div className="flex flex-wrap gap-2 mt-5">
//                                                                {" "}
//                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
//                                                       Design&nbsp;
//                       <strong>{product.c_rating || 4.4} ★</strong>
//                                                      {" "}
//                 </span>
//                                                                {" "}
//                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
//                                                       Value for Money&nbsp;
//                                                  {" "}
//                   <strong>{product.c_rating || 4.2} ★</strong>
//                                                  {" "}
//                 </span>
//                                                                {" "}
//                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
//                                                       Material Quality&nbsp;
//                                                  {" "}
//                   <strong>{product.c_rating || 4.4} ★</strong>
//                                                  {" "}
//                 </span>
//                                                                {" "}
//                 <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
//                                                       Durability&nbsp;
//                           <strong>{product.c_rating || 4.4} ★</strong>
//                                                          {" "}
//                 </span>
//                                                            {" "}
//               </div>
//                                          {" "}
//               {/* Review cards - horizontally scrollable */}
//                                    {" "}
//               <div className="relative mt-5">
//                                                                {" "}
//                 <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin snap-x snap-mandatory">
//                                                                        {" "}
//                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
//                                                                                {" "}
//                     <div className="flex items-center justify-between gap-3">
//
//                              {" "}
//                       <div className="flex items-center gap-2">
//
//                                        {" "}
//                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
//                                                                               3
//                           ★
//                                                {" "}
//                         </span>
//                                                                        {" "}
//                         <strong>Nice</strong>
//                                                        {" "}
//                       </div>
//
//                              {" "}
//                       <span className="text-sm text-gray-500">
//                                                                         4 months
//                         ago
//                                        {" "}
//                       </span>
//
//                          {" "}
//                     </div>
//                                                                                {" "}
//                     <p className="mt-3 font-medium">Chen Long</p>
//                                                                {" "}
//                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
//                                                                   Customer
//                       review for this product.
//                                                  {" "}
//                     </p>
//                                                                                {" "}
//                     <p className="mt-5 text-sm text-gray-500">
//                                                                   ✓ Verified
//                       Buyer
//                                {" "}
//                     </p>
//                                                                            {" "}
//                   </div>
//                                                                        {" "}
//                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
//                                                                                {" "}
//                     <div className="flex items-center justify-between gap-3">
//
//                              {" "}
//                       <div className="flex items-center gap-2">
//
//                                        {" "}
//                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
//                                                                               5
//                           ★
//                                                {" "}
//                         </span>
//                                                                        {" "}
//                         <strong>Simply awesome</strong>
//                                                                  {" "}
//                       </div>
//
//                          {" "}
//                     </div>
//                                                                                {" "}
//                     <p className="mt-3 font-medium">Customer</p>
//                                                                {" "}
//                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
//                                                                   First time
//                       using this product and                       happy with
//                       the design.                                        {" "}
//                     </p>
//                                                                                {" "}
//                     <p className="mt-5 text-sm text-gray-500">
//                                                                   ✓ Verified
//                       Buyer
//                                {" "}
//                     </p>
//                                                                            {" "}
//                   </div>
//                                                                        {" "}
//                   <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
//                                                                                {" "}
//                     <div className="flex items-center justify-between gap-3">
//
//                              {" "}
//                       <div className="flex items-center gap-2">
//
//                                        {" "}
//                         <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
//                                                                               4
//                           ★
//                                                {" "}
//                         </span>
//                                                                        {" "}
//                         <strong>Good quality</strong>
//                                                                {" "}
//                       </div>
//
//                          {" "}
//                     </div>
//                                                                                {" "}
//                     <p className="mt-3 font-medium">Customer</p>
//                                                                {" "}
//                     <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
//                                                                   Good product
//                       quality and attractive                       finish.
//                                                        {" "}
//                     </p>
//                                                                                {" "}
//                     <p className="mt-5 text-sm text-gray-500">
//                                                                   ✓ Verified
//                       Buyer
//                                {" "}
//                     </p>
//                                                                            {" "}
//                   </div>
//                                                                    {" "}
//                 </div>
//                                                                {" "}
//                 <div className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#263653] shadow-lg border border-gray-200 dark:border-[#33476b] items-center justify-center text-2xl">
//                                                       ›
//                          {" "}
//                 </div>
//                                                            {" "}
//               </div>
//                                                    {" "}
//             </div>
//           )}
//                                    {" "}
//         </div>
//                                {" "}
//         {/* =====================================================
//             YOU MAY ALSO LIKE
//             - Only genuinely similar products are shown.
//             - No previous/next arrow buttons.
//             - Clicking a product opens that product and recalculates
//               the recommendation list for the new product.
//             ===================================================== */}
//         {recommendedProducts.length > 0 && (
//           <section className="mt-5 bg-white dark:bg-[#172033] rounded-2xl border border-[#f0e3e4] dark:border-[#33476b] shadow-sm overflow-hidden">
//             <div className="px-4 sm:px-5 pt-4 pb-3">
//               <div className="flex items-start justify-between gap-3">
//                 <div className="min-w-0">
//                   <div className="flex items-center gap-2 flex-wrap">
//                     <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f3] dark:bg-[#e51f4b]/10 text-[#e51f4b] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
//                       <FaGift className="text-[9px]" /> Similar styles
//                     </span>
//                     <span className="text-[10px] font-semibold text-gray-400">
//                       {recommendedProducts.length} products
//                     </span>
//                   </div>

//                   <h2 className="mt-1.5 text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
//                     You may also like
//                   </h2>

//                   <p className="mt-0.5 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
//                     Similar products from the same category or collection.
//                   </p>
//                 </div>

//                 {recommendedProducts.length > 4 && (
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setShowAllRecommendations((current) => !current)
//                     }
//                     className="shrink-0 rounded-full px-3 py-1.5 text-xs sm:text-sm font-extrabold text-[#e51f4b] hover:bg-[#fff0f3] dark:hover:bg-[#e51f4b]/10 transition-colors"
//                   >
//                     {showAllRecommendations
//                       ? "Show Less"
//                       : `View All (${recommendedProducts.length})`}
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="px-3 sm:px-4 pb-5">
//               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
//                 {(showAllRecommendations
//                   ? recommendedProducts
//                   : recommendedProducts.slice(0, 4)
//                 ).map((item, index) => {
//                   const itemId = getProductId(item);

//                   const itemImage =
//                     item?.c_img ||
//                     (Array.isArray(item?.c_imgs) ? item.c_imgs[0] : "") ||
//                     (Array.isArray(item?.images) ? item.images[0] : "") ||
//                     "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";

//                   const itemPrice = Number(item?.c_price || 0);
//                   const itemRating = Number(item?.c_rating || 4.5);
//                   const itemReviews = Number(item?.c_reviews || 0);

//                   const itemMrp = Number(
//                     item?.c_mrp ||
//                       (itemPrice > 0 ? Math.round(itemPrice / 0.8) : 0),
//                   );

//                   const itemDiscount =
//                     itemMrp > itemPrice && itemPrice > 0
//                       ? Math.round(((itemMrp - itemPrice) / itemMrp) * 100)
//                       : 20;

//                   return (
//                     <button
//                       key={`${itemId}-${index}`}
//                       type="button"
//                       onClick={() =>
//                         navigate(`/details/${encodeURIComponent(itemId)}`, {
//                           state: { product: item },
//                         })
//                       }
//                       className="group text-left rounded-xl border border-[#ece5e5] dark:border-[#33476b] bg-white dark:bg-[#172033] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
//                     >
//                       <div className="relative aspect-[1/0.92] bg-[#f8eeee] overflow-hidden">
//                         <img
//                           src={itemImage}
//                           alt={item?.c_name || "Similar product"}
//                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                           onError={(event) => {
//                             event.currentTarget.onerror = null;
//                             event.currentTarget.src =
//                               "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
//                           }}
//                         />

//                         {index < 2 && (
//                           <span className="absolute left-2 top-2 rounded-md bg-white/95 px-2 py-1 text-[9px] font-extrabold text-[#e51f4b] shadow-sm">
//                             {index === 0 ? "BEST MATCH" : "SIMILAR"}
//                           </span>
//                         )}

//                         <span className="absolute right-2 top-2 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#e51f4b] shadow-md">
//                           <FaHeart className="text-xs" />
//                         </span>
//                       </div>

//                       <div className="px-2.5 py-2.5">
//                         <p className="font-bold text-[12px] sm:text-[13px] text-gray-800 dark:text-white truncate">
//                           {item?.c_name || "Handmade Product"}
//                         </p>

//                         <div className="mt-1 flex items-center gap-1.5 text-[11px] sm:text-xs">
//                           <span className="text-[#f59e0b] font-extrabold">
//                             ★ {itemRating.toFixed(1)}
//                           </span>

//                           {itemReviews > 0 && (
//                             <span className="text-gray-400">
//                               ({itemReviews})
//                             </span>
//                           )}
//                         </div>

//                         <div className="mt-1.5 flex items-baseline gap-1.5 flex-wrap">
//                           <span className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white">
//                             ₹{itemPrice.toLocaleString("en-IN")}
//                           </span>

//                           {itemMrp > itemPrice && (
//                             <span className="text-[10px] sm:text-xs text-gray-400 line-through">
//                               ₹{itemMrp.toLocaleString("en-IN")}
//                             </span>
//                           )}
//                         </div>

//                         <div className="mt-1.5 flex items-center justify-between gap-2">
//                           <span className="inline-flex rounded-md bg-[#ffe1e7] text-[#e51f4b] px-1.5 py-1 text-[9px] sm:text-[10px] font-extrabold">
//                             {itemDiscount}% OFF
//                           </span>

//                           <span className="text-[9px] font-bold text-emerald-600">
//                             ✓ Similar
//                           </span>
//                         </div>
//                       </div>
//                     </button>
//                   );
//                 })}
//               </div>

//               {showAllRecommendations && recommendedProducts.length > 4 && (
//                 <div className="mt-5 flex justify-center">
//                   <button
//                     type="button"
//                     onClick={() => setShowAllRecommendations(false)}
//                     className="rounded-full border border-[#e51f4b] text-[#e51f4b] px-5 py-2 text-xs sm:text-sm font-extrabold hover:bg-[#fff0f3] transition-colors"
//                   >
//                     Show fewer recommendations
//                   </button>
//                 </div>
//               )}
//             </div>
//           </section>
//         )}
//         {/* =====================================================
//             FREQUENTLY ASKED QUESTIONS
//             ===================================================== */}
//         <section className="mt-5 mb-10 bg-white dark:bg-[#172033] rounded-2xl border border-[#f0e3e4] dark:border-[#33476b] shadow-sm overflow-hidden">
//           <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between">
//             <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
//               Frequently Asked Questions
//             </h2>
//             <button
//               type="button"
//               onClick={() => setOpenFaq(openFaq === "all" ? null : "all")}
//               className="text-sm font-bold text-[#e51f4b] hover:text-[#c9153d]"
//             >
//               View All →
//             </button>
//           </div>
//           <div className="px-4 sm:px-5 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
//             {[
//               [
//                 "Is this product handmade?",
//                 "Yes. This product is presented as part of the handmade collection.",
//               ],
//               [
//                 "Can I return this product?",
//                 "Return eligibility depends on the return policy shown on the product and order.",
//               ],
//               [
//                 "What is the delivery time?",
//                 `Delivery is generally available in ${deliveryDays || 5} days when your selected address is serviceable.`,
//               ],
//               [
//                 "Is gift wrapping available?",
//                 "Gift wrapping availability can vary by product and order.",
//               ],
//             ].map(([question, answer], index) => {
//               const isOpen = openFaq === index || openFaq === "all";
//               return (
//                 <div
//                   key={question}
//                   className="rounded-lg border border-[#ececec] dark:border-[#33476b] overflow-hidden"
//                 >
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setOpenFaq(isOpen && openFaq !== "all" ? null : index)
//                     }
//                     className="w-full min-h-[42px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100"
//                   >
//                     <span>{question}</span>
//                     {isOpen ? (
//                       <FaChevronUp className="shrink-0 text-gray-500" />
//                     ) : (
//                       <FaChevronDown className="shrink-0 text-gray-500" />
//                     )}
//                   </button>
//                   {isOpen && (
//                     <div className="px-3.5 pb-3 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
//                       {answer}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </section>
//       </div>
//
//       {/* =================================================
//           FULL-SCREEN IMAGE GALLERY
//           - Image uses the whole available viewport
//           - No small centered gallery card
//           - Left / Right keyboard arrows change photos
//           - Escape closes the gallery
//           ================================================= */}
//       {showImageModal && productImages.length > 0 && (
//         <div
//           className="fixed inset-0 z-[999] bg-black flex flex-col overflow-hidden"
//           role="dialog"
//           aria-modal="true"
//           aria-label="Product image gallery"
//           onClick={() => setShowImageModal(false)}
//         >
//           {/* Top bar */}
//           <div
//             className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-gradient-to-b from-black/75 to-transparent"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <div className="min-w-0 text-white drop-shadow-lg">
//               <h3 className="text-base sm:text-lg font-bold truncate">
//                 {product.c_name}
//               </h3>
//               <p className="text-xs sm:text-sm text-white/75">
//                 Photo {galleryImageIndex + 1} of {productImages.length}
//                 <span className="hidden sm:inline"> · Use ← → to change</span>
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={() => setShowImageModal(false)}
//               className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center text-3xl leading-none shadow-xl transition-transform hover:scale-105"
//               aria-label="Close image gallery"
//             >
//               ×
//             </button>
//           </div>

//           {/* Main full-screen photo */}
//           <div
//             className="flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-10 lg:px-16 pt-16 pb-28"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <img
//               src={productImages[galleryImageIndex] || productImages[0]}
//               alt={`${product.c_name} - image ${galleryImageIndex + 1}`}
//               className="block max-w-[88vw] sm:max-w-[78vw] lg:max-w-[70vw] max-h-[62vh] sm:max-h-[68vh] lg:max-h-[70vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
//               draggable="false"
//               onError={(event) => {
//                 event.currentTarget.onerror = null;
//                 event.currentTarget.src =
//                   "https://placehold.co/1600x1200/111827/ffffff?text=No+Image";
//               }}
//             />

//             {/* Previous */}
//             {productImages.length > 1 && (
//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   setGalleryImageIndex((current) => {
//                     const nextIndex =
//                       current === 0 ? productImages.length - 1 : current - 1;
//                     setActiveImage(nextIndex);
//                     return nextIndex;
//                   });
//                 }}
//                 className="absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
//                 aria-label="Previous photo"
//               >
//                 ‹
//               </button>
//             )}

//             {/* Next */}
//             {productImages.length > 1 && (
//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   setGalleryImageIndex((current) => {
//                     const nextIndex =
//                       current === productImages.length - 1 ? 0 : current + 1;
//                     setActiveImage(nextIndex);
//                     return nextIndex;
//                   });
//                 }}
//                 className="absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
//                 aria-label="Next photo"
//               >
//                 ›
//               </button>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProductDetails;

import React, {
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";

import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import toast from "react-hot-toast";

import {
  FaHeart,
  FaShareAlt,
  FaMapMarkerAlt,
  FaTruck,
  FaStore,
  FaShoppingCart,
  FaShieldAlt,
  FaUndo,
  FaStar,
  FaChevronDown,
  FaChevronUp,
  FaBolt,
  FaCheckCircle,
  FaClock,
  FaGift,
} from "react-icons/fa";

import { API } from "../api";
import { Auth } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const getProductId = (item) => {
  if (!item) return "";

  const productId = String(item?.productId ?? "").trim();
  if (productId) return productId;

  const id = String(item?.id ?? "").trim();
  return id;
};

const ProductDetails = () => {
  const { user } = useContext(Auth);
  const isAdmin = String(user?.role || "").toLowerCase() === "admin";

  const { addToCart, getAvailableStock } = useContext(CartContext);
  const { id } = useParams();

  const location = useLocation();

  const navigate = useNavigate();

  const [product, setProduct] = useState(location.state?.product || null);
  const [allProducts, setAllProducts] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);
  const [showAllRecommendations, setShowAllRecommendations] = useState(false);

  const [loading, setLoading] = useState(false);

  const [selectedAddress, setSelectedAddress] = useState(null);

  const [deliveryAvailable, setDeliveryAvailable] = useState(false);

  const [deliveryDays, setDeliveryDays] = useState(5);

  const [deliveryCharge, setDeliveryCharge] = useState(0);

  const [deliveryMessage, setDeliveryMessage] = useState("");

  const [deliveryLoading, setDeliveryLoading] = useState(true);

  const [wishlist, setWishlist] = useState(false);

  const [activeImage, setActiveImage] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [galleryImageIndex, setGalleryImageIndex] = useState(0);

  const [showHighlights, setShowHighlights] = useState(true);

  const [showAllDetails, setShowAllDetails] = useState(false);

  const [showReviews, setShowReviews] = useState(true);

  const [addedToCart, setAddedToCart] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  const [availableStock, setAvailableStock] = useState(null);

  const [activeDetailTab, setActiveDetailTab] = useState("Specifications");

  // Always open Product Details at the top.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [id]);

  // =========================================================
  // LOAD PRODUCT
  // =========================================================

  useEffect(() => {
    let active = true;

    const loadProduct = async () => {
      setLoading(true);

      const sameId = (a, b) =>
        String(a ?? "").trim() === String(b ?? "").trim();

      try {
        // Product clicked from Design page.
        if (location.state?.product) {
          const stateProduct = location.state.product;
          const resolvedProductId =
            stateProduct?.productId ||
            stateProduct?.courseId ||
            stateProduct?.c_id ||
            stateProduct?.id;

          const normalizedStateProduct = {
            ...stateProduct,
            id: resolvedProductId,
            productId: resolvedProductId,
          };

          if (active) setProduct(normalizedStateProduct);
          return;
        }

        // Try JSON Server directly.
        try {
          const response = await API.get(`/course/${encodeURIComponent(id)}`);

          if (
            response.data &&
            (sameId(response.data.id, id) ||
              sameId(response.data.productId, id))
          ) {
            if (active) setProduct(response.data);
            return;
          }
        } catch (error) {
          console.log("Direct course lookup failed:", error);
        }

        // Products in the Design page can also come from the 500-product file.
        try {
          const response = await fetch("/All_Products_500.json", {
            cache: "no-store",
          });

          if (response.ok) {
            const json = await response.json();
            const products = Array.isArray(json) ? json : [];
            const found = products.find(
              (item) => sameId(item?.id, id) || sameId(item?.productId, id),
            );

            if (found) {
              if (active) setProduct(found);
              return;
            }
          }
        } catch (error) {
          console.log("All_Products_500.json lookup failed:", error);
        }

        // Final database fallback: fetch all and match the ID.
        try {
          const response = await API.get("/course");
          const products = Array.isArray(response.data) ? response.data : [];

          const found = products.find(
            (item) => sameId(item?.id, id) || sameId(item?.productId, id),
          );

          if (found) {
            if (active) setProduct(found);
            return;
          }
        } catch (error) {
          console.log("Course list fallback failed:", error);
        }

        if (active) {
          setProduct(null);
          toast.error("Product not found");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProduct();

    return () => {
      active = false;
    };
  }, [id, location.state]);

  // =========================================================
  // LIVE INVENTORY
  // Available stock = physical stock minus active cart reservations.
  // =========================================================

  const refreshAvailableStock = async () => {
    if (!product) return;

    try {
      let latestProduct = product;
      const productId = getProductId(product);

      try {
        const response = await API.get(
          `/course/${encodeURIComponent(productId)}`,
        );
        if (response?.data) latestProduct = { ...product, ...response.data };
      } catch (_) {
        // Static products may not exist in /course yet.
      }

      const available = await getAvailableStock(latestProduct);
      setAvailableStock(
        Number.isFinite(Number(available)) ? Number(available) : 0,
      );

      if (latestProduct !== product) {
        setProduct(latestProduct);
      }
    } catch (error) {
      console.log("Inventory refresh error:", error);
      const fallback = Number(
        product?.c_stock ?? product?.stock ?? product?.quantity ?? 10,
      );
      setAvailableStock(Number.isFinite(fallback) ? Math.max(0, fallback) : 0);
    }
  };

  useEffect(() => {
    refreshAvailableStock();
  }, [product?.id, getAvailableStock]);

  useEffect(() => {
    const refresh = () => refreshAvailableStock();
    window.addEventListener("inventoryUpdated", refresh);
    window.addEventListener("cartUpdated", refresh);
    return () => {
      window.removeEventListener("inventoryUpdated", refresh);
      window.removeEventListener("cartUpdated", refresh);
    };
  }, [product?.id, getAvailableStock]);

  // =========================================================
  // LOAD PRODUCTS FOR "YOU MAY ALSO LIKE"
  // =========================================================

  useEffect(() => {
    let active = true;
    const loadRelatedProducts = async () => {
      try {
        const response = await API.get("/course");
        const products = Array.isArray(response.data) ? response.data : [];
        if (active) setAllProducts(products);
      } catch (error) {
        console.log("Related products loading error:", error);
        try {
          const response = await fetch("/All_Products_500.json", {
            cache: "no-store",
          });
          if (!response.ok) return;
          const json = await response.json();
          if (active) setAllProducts(Array.isArray(json) ? json : []);
        } catch (fallbackError) {
          console.log("Related products fallback error:", fallbackError);
        }
      }
    };
    loadRelatedProducts();
    return () => {
      active = false;
    };
  }, []);

  const recommendedProducts = useMemo(() => {
    if (!product || !Array.isArray(allProducts)) return [];

    const currentId = getProductId(product);

    const normalize = (value) =>
      String(value ?? "")
        .trim()
        .toLowerCase();

    const currentCategory = normalize(
      product.c_category ||
        product.category ||
        product.c_subCategory ||
        product.subCategory,
    );

    const currentCollection = normalize(
      product.c_collection || product.collection,
    );

    const currentShop = normalize(product.c_shop || product.shop);

    return allProducts
      .filter((item) => {
        const itemId = getProductId(item);
        if (!itemId || itemId === currentId) return false;

        const status = normalize(item?.c_status || "active");
        if (status === "hidden") return false;

        const category = normalize(
          item?.c_category ||
            item?.category ||
            item?.c_subCategory ||
            item?.subCategory,
        );
        const collection = normalize(item?.c_collection || item?.collection);
        const shop = normalize(item?.c_shop || item?.shop);

        // Only show genuinely related products.
        return Boolean(
          (currentCategory && category && category === currentCategory) ||
          (currentCollection &&
            collection &&
            collection === currentCollection) ||
          (currentShop && shop && shop === currentShop),
        );
      })
      .map((item, index) => {
        const category = normalize(
          item?.c_category ||
            item?.category ||
            item?.c_subCategory ||
            item?.subCategory,
        );
        const collection = normalize(item?.c_collection || item?.collection);
        const shop = normalize(item?.c_shop || item?.shop);

        let score = 0;

        if (currentCategory && category === currentCategory) score += 6;
        if (currentCollection && collection === currentCollection) score += 4;
        if (currentShop && shop === currentShop) score += 2;

        if (Number(item?.c_rating || 0) >= 4.5) score += 1;

        return { item, score, index };
      })
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map(({ item }) => item);
  }, [allProducts, product]);

  // =========================================================
  // LOAD ADDRESS + DELIVERY
  // =========================================================

  const loadSelectedAddress = async () => {
    try {
      setDeliveryLoading(true);

      const response = await API.get("/address");

      const addresses = Array.isArray(response.data) ? response.data : [];

      if (addresses.length === 0) {
        setSelectedAddress(null);

        setDeliveryAvailable(false);

        setDeliveryDays(0);

        setDeliveryCharge(0);

        setDeliveryMessage("Please add a delivery address.");

        return;
      } // ONE GLOBAL SELECTED ADDRESS for the whole website.

      const savedAddressId = localStorage.getItem("selectedAddressId");

      let selected = null;

      if (savedAddressId) {
        selected = addresses.find(
          (address) => String(address.id) === String(savedAddressId),
        );
      }

      if (!selected) {
        selected = addresses.find((address) => address.selected === true);
      }

      if (!selected) {
        selected = addresses[0];
      }

      localStorage.setItem("selectedAddressId", String(selected.id));

      setSelectedAddress(selected);

      const userPincode = String(selected?.pincode || "")
        .trim()

        .replace(/\s/g, "");

      if (!userPincode) {
        setDeliveryAvailable(false);

        setDeliveryDays(0);

        setDeliveryCharge(0);

        setDeliveryMessage("Pincode is missing from this address.");

        return;
      } // Check the selected address pincode against db.json
      // through the /deliverySettings endpoint.

      const deliveryResponse = await API.get("/deliverySettings");

      const settings = deliveryResponse.data;

      let rawPincodes = "";

      let matchedZone = null;

      if (Array.isArray(settings)) {
        rawPincodes = settings.flatMap(
          (item) =>
            item?.deliveryPincodes ||
            item?.pincodes ||
            item?.allowedPincodes ||
            item?.pincode ||
            [],
        );

        matchedZone = settings.find((item) => {
          const zonePincodes =
            item?.deliveryPincodes ||
            item?.pincodes ||
            item?.allowedPincodes ||
            item?.pincode ||
            [];

          const zoneList = (
            Array.isArray(zonePincodes)
              ? zonePincodes
              : String(zonePincodes).split(",")
          )

            .flatMap((value) => String(value).split(","))

            .map((pin) => pin.trim().replace(/\s/g, ""))

            .filter(Boolean);

          return zoneList.includes(userPincode);
        });
      } else if (typeof settings === "string") {
        rawPincodes = settings;
      } else {
        rawPincodes =
          settings?.deliveryPincodes ||
          settings?.pincodes ||
          settings?.allowedPincodes ||
          settings?.pincode ||
          [];
      }

      const allowedPincodes = (
        Array.isArray(rawPincodes)
          ? rawPincodes
          : String(rawPincodes).split(",")
      )

        .flatMap((value) => String(value).split(","))

        .map((pin) => pin.trim().replace(/\s/g, ""))

        .filter(Boolean);

      const matched = allowedPincodes.includes(userPincode);

      if (matched) {
        const days = Number(
          matchedZone?.deliveryDays ?? settings?.deliveryDays ?? 5,
        );

        const charge = Number(
          matchedZone?.deliveryCharge ?? settings?.deliveryCharge ?? 0,
        );

        setDeliveryAvailable(true);

        setDeliveryDays(days);

        setDeliveryCharge(charge);

        setDeliveryMessage("Delivery available");
      } else {
        setDeliveryAvailable(false);

        setDeliveryDays(0);

        setDeliveryCharge(0);

        setDeliveryMessage(
          `Delivery is currently not available to pincode ${userPincode}.`,
        );
      }
    } catch (error) {
      console.log("Address/delivery error:", error);

      setDeliveryAvailable(false);

      setDeliveryDays(0);

      setDeliveryCharge(0);

      setDeliveryMessage(
        "Unable to check delivery availability. Please try again.",
      );
    } finally {
      setDeliveryLoading(false);
    }
  }; // =========================================================
  // INITIAL ADDRESS LOAD
  // =========================================================

  useEffect(() => {
    loadSelectedAddress();
  }, []); // =========================================================
  // RELOAD AFTER ADDRESS CHANGE
  // =========================================================

  useEffect(() => {
    const handleAddressUpdated = () => {
      loadSelectedAddress();
    };

    window.addEventListener("addressUpdated", handleAddressUpdated);

    return () => {
      window.removeEventListener("addressUpdated", handleAddressUpdated);
    };
  }, []); // =========================================================
  // PRODUCT IMAGES
  // =========================================================

  const productImages = useMemo(() => {
    if (!product) {
      return [];
    }

    let images = [];

    if (Array.isArray(product.c_imgs)) {
      images.push(...product.c_imgs);
    }

    if (product.c_img) {
      images.unshift(product.c_img);
    }

    images = images

      .filter(Boolean)

      .map((image) => String(image).trim())

      .filter(Boolean);

    images = [...new Set(images)];

    if (images.length === 0) {
      images.push("https://via.placeholder.com/600x600?text=No+Image");
    }

    return images;
  }, [product]); // =========================================================
  // RESET IMAGE
  // =========================================================

  useEffect(() => {
    setActiveImage(0);
    setGalleryImageIndex(0);
  }, [productImages.length]);

  // =========================================================
  // IMAGE GALLERY KEYBOARD CONTROLS
  // Left / Right = previous / next image
  // Escape = close full-screen viewer
  // Works for both logged-in and logged-out users
  // =========================================================

  useEffect(() => {
    if (productImages.length === 0) return;

    const handleGalleryKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        event.target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveImage((current) => {
          const nextIndex =
            current === 0 ? productImages.length - 1 : current - 1;
          setGalleryImageIndex(nextIndex);
          return nextIndex;
        });
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveImage((current) => {
          const nextIndex =
            current === productImages.length - 1 ? 0 : current + 1;
          setGalleryImageIndex(nextIndex);
          return nextIndex;
        });
      }

      if (event.key === "Escape" && showImageModal) {
        event.preventDefault();
        setShowImageModal(false);
      }
    };

    window.addEventListener("keydown", handleGalleryKeyDown);
    return () => window.removeEventListener("keydown", handleGalleryKeyDown);
  }, [productImages.length, showImageModal]);

  // =========================================================
  //
  // =========================================================

  const currentPrice = Number(product?.c_price || 0);

  const discountPercent = 20;

  const originalPrice =
    currentPrice > 0
      ? Math.round(currentPrice / (1 - discountPercent / 100))
      : 0;

  const ratingValue = Number(product?.c_rating || 4.5);
  const reviewCount = Number(product?.c_reviews || 120);

  const physicalStock = Number(
    product?.c_stock ?? product?.stock ?? product?.quantity ?? 10,
  );
  const liveStock =
    availableStock === null
      ? Math.max(0, Number.isFinite(physicalStock) ? physicalStock : 0)
      : Math.max(0, availableStock);

  const productStatus = String(product?.c_status ?? "active").toLowerCase();
  const isProductAvailable = productStatus !== "hidden" && liveStock > 0;

  const stockLabel = !isProductAvailable
    ? "Out of stock"
    : liveStock <= 5
      ? `Only ${liveStock.toLocaleString("en-IN")} left`
      : liveStock <= 10
        ? `${liveStock.toLocaleString("en-IN")} available`
        : "In stock";
  // =========================================================
  // DELIVERY DATE
  // =========================================================

  const getDeliveryDate = () => {
    const date = new Date();

    date.setDate(date.getDate() + Number(deliveryDays || 5));

    return date.toLocaleDateString("en-IN", {
      weekday: "short",

      day: "2-digit",

      month: "short",
    });
  }; // =========================================================
  // ADD TO CART
  // =========================================================

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please login to your account first");
      navigate("/login", {
        state: { returnTo: location.pathname },
      });
      return false;
    }

    if (!product) {
      toast.error("Product is not available");
      return false;
    }

    if (!deliveryAvailable) {
      toast.error("Delivery is not available for this pincode");
      return false;
    }

    // If it is already in the cart, the button is a navigation button.
    if (addedToCart) {
      navigate("/cart");
      return true;
    }

    if (addingToCart) return false;

    setAddingToCart(true);

    try {
      await addToCart(product);

      // CartContext guarantees one row per product and increases qty when
      // the same product is added again.
      setAddedToCart(true);
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success("Product added to cart 🛒");
      return true;
    } catch (error) {
      console.error("Add to cart error:", error);

      if (error?.message === "LOGIN_REQUIRED") {
        toast.error("Please login to your account first");
      } else if (error?.code === "OUT_OF_STOCK") {
        toast.error("Sorry, this product is out of stock");
        await refreshAvailableStock();
      } else if (error?.code === "STOCK_LIMIT") {
        toast.error(
          `Only ${Number(error.available || 0).toLocaleString("en-IN")} available right now`,
        );
        await refreshAvailableStock();
      } else if (error?.code === "PRODUCT_HIDDEN") {
        toast.error("This product is currently unavailable");
        await refreshAvailableStock();
      } else if (error?.response?.status === 404) {
        toast.error(
          "Cart not found. Please make sure JSON Server is running on port 3000.",
        );
      } else {
        toast.error("Unable to add to cart");
      }

      return false;
    } finally {
      setAddingToCart(false);
    }
  };

  // BUY NOW
  // =========================================================

  const handleBuyNow = async () => {
    if (!user) {
      toast.error("Please login to your account first");
      navigate("/login", {
        state: {
          returnTo: location.pathname,
        },
      });
      return;
    }

    if (!product) {
      return;
    }

    if (!selectedAddress) {
      toast.error("Please add a delivery address");
      navigate("/saved-address", {
        state: {
          returnTo: location.pathname,
        },
      });
      return;
    }

    if (!deliveryAvailable) {
      toast.error("Delivery is not available for this pincode");
      return;
    }

    // IMPORTANT:
    // Buy Now is a separate checkout flow.
    // It does NOT add/increase this product in the normal cart.
    const buyNowItem = {
      id: `buy-now-${String(product.id || product.productId)}`,
      userId: String(user.id || user.email || user.username || ""),
      productId: String(product.productId || product.id),
      c_name: product.c_name,
      c_shop: product.c_shop || "Abhira & Aura",
      c_collection: product.c_collection || "",
      c_price: Number(product.c_price || 0),
      c_mrp: Number(product.c_mrp || originalPrice),
      c_discount: `${discountPercent}% off`,
      c_img: product.c_img || "",
      c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
      c_deliveryDays: Number(deliveryDays || 5),
      c_deliveryCharge: Number(deliveryCharge || 0),
      c_returnDays: Number(product.c_returnDays || 10),
      c_rating: Number(product.c_rating || 4.5),
      c_reviews: Number(product.c_reviews || 120),
      qty: 1,
    };

    navigate("/checkout", {
      state: {
        buyNowItem,
        returnTo: location.pathname,
      },
    });
  };

  // WISHLIST
  // =========================================================

  const handleWishlist = async () => {
    if (!product) {
      return;
    }

    if (!user) {
      toast.error("Please login to use wishlist");
      navigate("/login", {
        state: { returnTo: location.pathname },
      });
      return;
    }

    try {
      const response = await API.get("/saveLater");
      const saved = Array.isArray(response.data) ? response.data : [];

      const userId = String(user.id || user.email || user.username || "");
      const productId = String(product.productId || product.id);

      // Only records explicitly marked as wishlist belong here.
      const wishlistItem = saved.find(
        (item) =>
          item.type === "wishlist" &&
          String(item.productId) === productId &&
          String(item.userId || "") === userId,
      );

      if (wishlistItem) {
        await API.delete(`/saveLater/${wishlistItem.id}`);

        setWishlist(false);
        window.dispatchEvent(new Event("wishlistUpdated"));
        toast.success("Removed from wishlist");
        return;
      }

      // Migrate an older record that was incorrectly stored in
      // saveLater without a type. This keeps it out of Saved for Later.
      const oldRecord = saved.find(
        (item) =>
          !item.type &&
          String(item.productId) === productId &&
          (!item.userId || String(item.userId) === userId),
      );

      if (oldRecord) {
        await API.patch(`/saveLater/${oldRecord.id}`, {
          type: "wishlist",
          userId,
          createdAt: oldRecord.createdAt || new Date().toISOString(),
        });
      } else {
        await API.post("/saveLater", {
          id: Date.now().toString(),
          type: "wishlist",
          userId,
          productId,
          c_name: product.c_name,
          c_shop: product.c_shop || "Abhira & Aura",
          c_collection: product.c_collection || "",
          c_price: Number(product.c_price || 0),
          c_mrp: Number(product.c_mrp || product.c_price || 0),
          c_discount: product.c_discount || "",
          c_img: product.c_img || "",
          c_imgs: Array.isArray(product.c_imgs) ? product.c_imgs : [],
          qty: 1,
          createdAt: new Date().toISOString(),
        });
      }

      setWishlist(true);
      window.dispatchEvent(new Event("wishlistUpdated"));
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success("Added to wishlist ❤️");
    } catch (error) {
      console.log("Wishlist error:", error);
      toast.error("Unable to update wishlist");
    }
  };

  // =========================================================
  // CHECK WISHLIST
  // =========================================================

  useEffect(() => {
    const checkWishlist = async () => {
      if (!product || !user) {
        setWishlist(false);
        return;
      }

      try {
        const response = await API.get("/saveLater");
        const items = Array.isArray(response.data) ? response.data : [];

        const userId = String(user.id || user.email || user.username || "");
        const productId = String(product.productId || product.id);

        const exists = items.some(
          (item) =>
            item.type === "wishlist" &&
            String(item.productId) === productId &&
            String(item.userId || "") === userId,
        );

        setWishlist(exists);
      } catch (error) {
        console.log("Wishlist check error:", error);
        setWishlist(false);
      }
    };

    checkWishlist();
  }, [product, user]);

  // =========================================================
  // SHARE
  // =========================================================

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.c_name,

          text: `Check out ${product.c_name} on Abhira & Aura`,

          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);

        toast.success("Product link copied");
      }
    } catch (error) {
      console.log("Share cancelled");
    }
  }; // =========================================================
  // CHANGE ADDRESS
  // =========================================================

  const handleChangeAddress = () => {
    navigate("/saved-address", {
      state: {
        returnTo: location.pathname,
      },
    });
  }; // =========================================================
  // CHECK WHETHER PRODUCT IS ALREADY IN CART
  // =========================================================

  useEffect(() => {
    const checkCartStatus = async () => {
      if (!product || !user) {
        setAddedToCart(false);
        return;
      }

      try {
        const response = await API.get("/cart");
        const cart = Array.isArray(response.data) ? response.data : [];

        const productId = String(product.productId || product.id);
        const userId = String(user.id || user.email || user.username || "");

        const exists = cart.some(
          (item) =>
            String(item.productId) === productId &&
            String(item.userId || "") === userId,
        );

        setAddedToCart(exists);
      } catch (error) {
        console.log("Cart status error:", error);
        setAddedToCart(false);
      }
    };

    checkCartStatus();
  }, [product, user]);

  useEffect(() => {
    const handleCartUpdated = () => {
      const checkCart = async () => {
        if (!product || !user) {
          setAddedToCart(false);
          return;
        }

        try {
          const response = await API.get("/cart");
          const cart = Array.isArray(response.data) ? response.data : [];

          const productId = String(product.productId || product.id);
          const userId = String(user.id || user.email || user.username || "");

          setAddedToCart(
            cart.some(
              (item) =>
                String(item.productId) === productId &&
                String(item.userId || "") === userId,
            ),
          );
        } catch (error) {
          console.log("Cart status update error:", error);
          setAddedToCart(false);
        }
      };

      checkCart();
    };

    window.addEventListener("cartUpdated", handleCartUpdated);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdated);
    };
  }, [product, user]);

  // LOADING
  // =========================================================
  // =========================================================
  // LOADING / PAGE
  // =========================================================

  if (loading && !product) {
    return (
      <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center">
                               {" "}
        <div className="text-center">
                                       {" "}
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
                                       {" "}
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                                    Loading product...                    {" "}
          </p>
                                   {" "}
        </div>
                           {" "}
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f1f3f6] dark:bg-[#0f172a] text-gray-900 dark:text-white flex items-center justify-center px-4">
                               {" "}
        <div className="bg-white dark:bg-[#172033] rounded-2xl border border-gray-200 dark:border-[#33476b] p-8 text-center shadow-sm max-w-md w-full">
                             {" "}
          <p className="text-lg font-semibold">Product not found</p>           
                           {" "}
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    The product you are looking for is not
            available.                                {" "}
          </p>
                                       {" "}
          <button
            type="button"
            onClick={() => navigate("/designs")}
            className="mt-5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
                                    Go Back                    {" "}
          </button>
                                   {" "}
        </div>
                           {" "}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fff8f7] dark:bg-[#0f172a] text-gray-900 dark:text-white">
                       {" "}
      <div className="max-w-[1280px] mx-auto px-3 sm:px-5 py-3 sm:py-5">
                               {" "}
        <div className="mb-3">
          <Link
            to="/designs"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← Back to designs
          </Link>
        </div>
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm mb-4 text-gray-500 dark:text-gray-400"
        >
          <Link
            to="/"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            to="/designs"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Designs
          </Link>
          <span>/</span>
          <Link
            to={`/designs?category=${encodeURIComponent(
              product.c_category || "Artificial Jewellery",
            )}`}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {product.c_category || "Artificial Jewellery"}
          </Link>
          <span>/</span>
          <span className="font-semibold text-gray-700 dark:text-gray-200 truncate max-w-[260px]">
            {product.c_name}
          </span>
        </nav>
                               {" "}
        {/* =====================================================



            PRODUCT TOP SECTION



            ===================================================== */}
                               {" "}
        <div className="bg-white/95 dark:bg-[#172033] border border-[#f0e2e2] dark:border-[#33476b] rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(180,120,120,0.08)]">
                                       {" "}
          <div className="grid grid-cols-1 lg:grid-cols-[54%_46%]">
                                               {" "}
            {/* =================================================
              IMAGE SECTION
              - Large active image
              - Clicking a thumbnail changes the large image
              - Clicking the large image opens full-screen viewer
              - Left / Right keyboard keys change photos
              ================================================= */}
            <div className="p-3 sm:p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#f0e2e2] dark:border-[#33476b]">
              <div className="lg:flex lg:gap-4">
                {/* Vertical thumbnails on desktop */}
                {productImages.length > 1 && (
                  <div className="hidden lg:flex w-[72px] shrink-0 flex-col items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImage((prev) =>
                          prev === 0 ? productImages.length - 1 : prev - 1,
                        )
                      }
                      className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
                      aria-label="Previous product image"
                    >
                      <FaChevronUp className="mx-auto text-xs" />
                    </button>

                    <div className="w-full flex flex-col gap-2">
                      {productImages.map((image, index) => (
                        <button
                          key={`${image}-desktop-thumb-${index}`}
                          type="button"
                          onClick={() => {
                            setActiveImage(index);
                            setGalleryImageIndex(index);
                          }}
                          className={`relative w-full h-[62px] rounded-xl overflow-hidden bg-white dark:bg-[#111827] border-2 transition-all ${
                            activeImage === index
                              ? "border-[#ef3156] ring-2 ring-[#ef3156]/20"
                              : "border-gray-200 dark:border-[#33476b] hover:border-[#f39aaa]"
                          }`}
                          aria-label={`View product image ${index + 1}`}
                        >
                          <img
                            src={image}
                            alt={`${product.c_name} thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                            draggable="false"
                            onError={(event) => {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src =
                                "https://placehold.co/300x300/f8f8f8/6b7280?text=No+Image";
                            }}
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveImage((prev) =>
                          prev === productImages.length - 1 ? 0 : prev + 1,
                        )
                      }
                      className="w-9 h-7 rounded-lg bg-white dark:bg-[#263653] border border-gray-200 dark:border-[#33476b] shadow-sm hover:border-[#ef3156] transition"
                      aria-label="Next product image"
                    >
                      <FaChevronDown className="mx-auto text-xs" />
                    </button>
                  </div>
                )}

                <div className="relative flex-1 min-w-0">
                  {/* Image actions */}
                  <div className="absolute top-3 right-3 z-20 flex gap-2">
                    <button
                      type="button"
                      onClick={handleWishlist}
                      title={
                        wishlist ? "Remove from wishlist" : "Add to wishlist"
                      }
                      aria-label={
                        wishlist ? "Remove from wishlist" : "Add to wishlist"
                      }
                      className={`w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center hover:scale-105 transition ${
                        wishlist
                          ? "text-[#ef3156]"
                          : "text-gray-700 dark:text-gray-200 hover:text-[#ef3156]"
                      }`}
                    >
                      <FaHeart className={wishlist ? "fill-current" : ""} />
                    </button>

                    <button
                      type="button"
                      onClick={handleShare}
                      title="Share product"
                      aria-label="Share product"
                      className="w-11 h-11 rounded-xl bg-white/95 dark:bg-[#263653]/95 backdrop-blur border border-gray-200 dark:border-[#33476b] shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-blue-600 transition hover:scale-105"
                    >
                      <FaShareAlt />
                    </button>
                  </div>

                  {/* Discount badge */}
                  {discountPercent > 0 && (
                    <span className="absolute left-3 top-3 z-10 rounded-lg bg-[#ef3156] px-3 py-1.5 text-xs sm:text-sm font-extrabold text-white shadow-md">
                      {discountPercent}% OFF
                    </span>
                  )}

                  {/* Main image */}
                  <button
                    type="button"
                    onClick={() => {
                      setGalleryImageIndex(activeImage);
                      setShowImageModal(true);
                    }}
                    className="group relative w-full h-[330px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-[#f8efed] dark:bg-[#17233a] border border-[#eadbdb] dark:border-[#33476b] overflow-hidden flex items-center justify-center cursor-zoom-in shadow-sm"
                  >
                    <img
                      src={productImages[activeImage] || productImages[0]}
                      alt={`${product.c_name} - image ${activeImage + 1}`}
                      className="w-full h-full object-cover object-center"
                      draggable="false"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src =
                          "https://placehold.co/1000x1000/f8f8f8/6b7280?text=No+Image";
                      }}
                    />

                    <span className="absolute bottom-4 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white">
                      {activeImage + 1} / {productImages.length}
                    </span>

                    {productImages.length > 1 && (
                      <>
                        <span
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            setActiveImage((prev) =>
                              prev === 0 ? productImages.length - 1 : prev - 1,
                            );
                          }}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
                        >
                          ‹
                        </span>

                        <span
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            setActiveImage((prev) =>
                              prev === productImages.length - 1 ? 0 : prev + 1,
                            );
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center text-2xl cursor-pointer"
                        >
                          ›
                        </span>
                      </>
                    )}
                  </button>

                  {/* Mobile thumbnails */}
                  {productImages.length > 1 && (
                    <div className="mt-3 flex lg:hidden gap-2 overflow-x-auto pb-1">
                      {productImages.map((image, index) => (
                        <button
                          key={`${image}-mobile-thumb-${index}`}
                          type="button"
                          onClick={() => {
                            setActiveImage(index);
                            setGalleryImageIndex(index);
                          }}
                          className={`w-16 h-16 shrink-0 rounded-lg overflow-hidden border-2 ${
                            activeImage === index
                              ? "border-[#ef3156]"
                              : "border-gray-200 dark:border-[#33476b]"
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${product.c_name} thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* =================================================



                PRODUCT INFORMATION



                ================================================= */}
                                               {" "}
            <div className="relative p-4 sm:p-6 lg:p-6">
                                                       {" "}
              <div className="pr-24 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                                                {product.c_shop || "Abhira & Aura"}
                                                <span className="mx-2">•</span> 
                                             {" "}
                <span className="text-emerald-600 font-semibold">
                                                      Verified Seller          
                                       {" "}
                </span>
                                                           {" "}
              </div>
                                                       {" "}
              <h1 className="mt-2 text-lg sm:text-xl font-semibold leading-6">
                                                {product.c_name}               
                           {" "}
              </h1>
                                                       {" "}
              <div className="mt-3 flex items-center gap-2">
                                                               {" "}
                <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-2 py-1 text-sm font-bold">
                                                      {product.c_rating || 4.5} 
                                                   {" "}
                  <FaStar className="text-[11px]" />                           
                                       {" "}
                </span>
                                                               {" "}
                <span className="text-sm text-gray-500 dark:text-gray-400">
                                                      {product.c_reviews || 120}{" "}
                  Ratings & Reviews                                            
                       {" "}
                </span>
                                                           {" "}
              </div>
                                                       {" "}
              <div className="mt-5">
                <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    ₹{currentPrice.toLocaleString("en-IN")}
                  </span>

                  <span className="text-base sm:text-lg text-gray-500 dark:text-gray-400 line-through">
                    ₹{originalPrice.toLocaleString("en-IN")}
                  </span>

                  <span className="px-2.5 py-1 rounded-md bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-bold">
                    {discountPercent}% OFF
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                    <FaCheckCircle />
                    Price checked
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1.5 font-bold text-blue-600 dark:text-blue-400">
                    <FaClock />
                    Delivery estimate shown below
                  </span>
                </div>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Inclusive of all applicable taxes
                </p>
              </div>
              {/* =================================================



                  DELIVERY



                  ================================================= */}
                                                       {" "}
              <div className="mt-6">
                                                               {" "}
                <h2 className="text-lg font-semibold mb-3">Delivery details</h2>
                                                               {" "}
                {selectedAddress ? (
                  <div className="rounded-xl overflow-hidden border border-[#eadcdc] dark:border-[#33476b] shadow-sm bg-white dark:bg-[#111827]">
                                                                               {" "}
                    <div className="flex items-center gap-3 px-3 py-3 bg-blue-50/80 dark:bg-blue-500/10">
                                                                               
                             {" "}
                      <FaMapMarkerAlt className="text-blue-600 shrink-0" />     
                                                                               
                       {" "}
                      <p className="text-sm flex-1 min-w-0 truncate">
                                                                               
                                       {" "}
                        {selectedAddress.fullAddress ||
                          [
                            selectedAddress.houseNo,

                            selectedAddress.area,

                            selectedAddress.street,

                            selectedAddress.city,

                            selectedAddress.state,

                            selectedAddress.pincode,
                          ]

                            .filter(Boolean)

                            .join(", ")}
                                                                               
                                   {" "}
                      </p>
                                                                               
                             {" "}
                      <button
                        type="button"
                        onClick={handleChangeAddress}
                        className="text-blue-600 dark:text-blue-400 font-bold text-sm whitespace-nowrap hover:underline"
                      >
                                                                        Change  
                                                                               
                                 {" "}
                      </button>
                                                                               
                         {" "}
                    </div>
                                                                               {" "}
                    <div
                      className={`flex items-center justify-between gap-3 px-3 py-2.5 border-t ${
                        isProductAvailable
                          ? "bg-emerald-50/70 dark:bg-emerald-500/10"
                          : "bg-red-50/70 dark:bg-red-500/10"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                            isProductAvailable ? "bg-emerald-500" : "bg-red-500"
                          }`}
                        />
                        <span
                          className={`text-sm font-bold ${
                            isProductAvailable
                              ? "text-emerald-700 dark:text-emerald-400"
                              : "text-red-700 dark:text-red-400"
                          }`}
                        >
                          Product{" "}
                          {isProductAvailable ? "available" : "unavailable"}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
                        {stockLabel}
                      </span>
                    </div>
                    {deliveryLoading ? (
                      <div className="px-3 py-3 text-sm text-gray-500">
                                                                        Checking
                        delivery                         availability...        
                                                           {" "}
                      </div>
                    ) : deliveryAvailable ? (
                      <>
                                                                               
                                       {" "}
                        <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
                                                                               
                                                 {" "}
                          <FaTruck className="text-gray-600" />                 
                                                                               
                               {" "}
                          <strong className="text-sm">
                                                                               
                                Delivery by                            {" "}
                            {getDeliveryDate()}                                 
                                             {" "}
                          </strong>
                                                                               
                                             {" "}
                        </div>
                                                                               
                                       {" "}
                        <div className="flex items-start gap-3 px-3 py-2.5 border-t border-gray-200 dark:border-[#33476b]">
                                                                               
                                                 {" "}
                          <FaStore className="text-gray-600 mt-1" />           
                                                                               
                                     {" "}
                          <div>
                                                                               
                                                           {" "}
                            <p className="text-sm font-medium">
                                                                               
                                        Fulfilled by                            
                                {product.c_shop || "Abhira & Aura"}               
                                                                               
                                                 {" "}
                            </p>
                                                                               
                                                           {" "}
                            <p className="text-xs text-gray-500 mt-0.5">
                                                                               
                                        Secure packaging and                    
                                        delivery                                
                                                     {" "}
                            </p>
                                                                               
                                                       {" "}
                          </div>
                                                                               
                                             {" "}
                        </div>
                                                                               
                                   {" "}
                      </>
                    ) : (
                      <div className="px-3 py-3 border-t border-red-200 bg-red-50 dark:bg-red-500/10">
                                                                               
                                       {" "}
                        <p className="text-sm font-semibold text-red-600">
                                                                             
                          Delivery not available                                
                                                                   {" "}
                        </p>
                                                                               
                                       {" "}
                        <p className="text-xs text-red-500 mt-1">
                                                                             {" "}
                          {deliveryMessage}                                     
                                                             {" "}
                        </p>
                                                                               
                                       {" "}
                        <button
                          type="button"
                          onClick={handleChangeAddress}
                          className="mt-2 text-blue-600 font-semibold text-sm"
                        >
                                                                             
                          Change Address                                        
                                                           {" "}
                        </button>
                                                                               
                                   {" "}
                      </div>
                    )}
                                                                           {" "}
                  </div>
                ) : (
                  <div className="rounded-lg border border-red-200 bg-red-50 dark:bg-red-500/10 p-3">
                                                                               {" "}
                    <p className="text-sm font-semibold text-red-600">
                                                                  No delivery
                      address                                                  
                                 {" "}
                    </p>
                                                                               {" "}
                    <button
                      type="button"
                      onClick={handleChangeAddress}
                      className="mt-2 text-blue-600 font-semibold text-sm"
                    >
                                                                  Add address  
                                                           {" "}
                    </button>
                                                                           {" "}
                  </div>
                )}
                                                           {" "}
              </div>
                                                       {" "}
              {/* =================================================



                  CART / BUY BUTTONS



                  ================================================= */}
                                                       {" "}
              {!isAdmin && (
                <div className="grid grid-cols-2 gap-2 mt-5">
                  <button
                    type="button"
                    onClick={
                      addedToCart && user
                        ? () => navigate("/cart")
                        : handleAddToCart
                    }
                    disabled={Boolean(
                      (user && !deliveryAvailable) ||
                      !isProductAvailable ||
                      addingToCart,
                    )}
                    className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                      !user || deliveryAvailable
                        ? addedToCart && user
                          ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
                          : "border-gray-300 dark:border-[#4a5f82] bg-white dark:bg-[#263653] hover:bg-gray-50 dark:hover:bg-[#30415f]"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed border-gray-200"
                    }`}
                  >
                    <FaShoppingCart />
                    {!isProductAvailable
                      ? "Out of Stock"
                      : addingToCart
                        ? "Adding..."
                        : user && addedToCart
                          ? "Go to cart"
                          : "Add to Cart"}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={Boolean(
                      (user && !deliveryAvailable) || !isProductAvailable,
                    )}
                    className={`h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                      !user || deliveryAvailable
                        ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    <FaBolt />
                    {isProductAvailable
                      ? `Buy at ₹ ${currentPrice.toLocaleString("en-IN")}`
                      : "Currently unavailable"}
                  </button>
                </div>
              )}
                                                   {" "}
            </div>
                                           {" "}
          </div>
                                   {" "}
        </div>
                                {/* Mobile quick-buy bar */}
        {/* =====================================================

            HIGHLIGHTS

            ===================================================== */}
               {" "}
        <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden transition-colors duration-200">
                   {" "}
          <button
            type="button"
            onClick={() => setShowHighlights(!showHighlights)}
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-[#1b2940] transition-colors"
          >
                       {" "}
            <div>
                           {" "}
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Highlights              {" "}
              </h2>
                           {" "}
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Important product information              {" "}
              </p>
                         {" "}
            </div>
                       {" "}
            <span className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center text-gray-700 dark:text-gray-200">
                           {" "}
              {showHighlights ? <FaChevronUp /> : <FaChevronDown />}         
               {" "}
            </span>
                     {" "}
          </button>
                   {" "}
          {showHighlights && (
            <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                           {" "}
              <div className="rounded-xl p-4 bg-blue-50 dark:bg-[#172b4d] border border-blue-100 dark:border-blue-900/60 transition-colors duration-200">
                               {" "}
                <FaTruck className="text-blue-600 dark:text-blue-400 text-lg" />
                               {" "}
                <p className="mt-2 font-semibold text-gray-900 dark:text-white">
                                    Fast Delivery                {" "}
                </p>
                               {" "}
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
                                    Delivery based on your pincode.            
                     {" "}
                </p>
                             {" "}
              </div>
                           {" "}
              <div className="rounded-xl p-4 bg-green-50 dark:bg-[#143326] border border-green-100 dark:border-green-900/60 transition-colors duration-200">
                               {" "}
                <FaUndo className="text-green-600 dark:text-green-400 text-lg" />
                               {" "}
                <p className="mt-2 font-semibold text-gray-900 dark:text-white">
                                    Easy Returns                {" "}
                </p>
                               {" "}
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
                                    {product.c_returnDays || 10}-day return
                  option.                {" "}
                </p>
                             {" "}
              </div>
                           {" "}
              <div className="rounded-xl p-4 bg-red-50 dark:bg-[#3a2026] border border-red-100 dark:border-red-900/60 transition-colors duration-200">
                               {" "}
                <FaHeart className="text-red-500 dark:text-red-400 text-lg" /> 
                             {" "}
                <p className="mt-2 font-semibold text-gray-900 dark:text-white">
                                    Wishlist                {" "}
                </p>
                               {" "}
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
                                    Save this design for later.              
                   {" "}
                </p>
                             {" "}
              </div>
                           {" "}
              <div className="rounded-xl p-4 bg-gray-100 dark:bg-[#202b3d] border border-gray-200 dark:border-gray-700 transition-colors duration-200">
                               {" "}
                <FaShieldAlt className="text-blue-600 dark:text-blue-400 text-lg" />
                               {" "}
                <p className="mt-2 font-semibold text-gray-900 dark:text-white">
                                    Secure Shopping                {" "}
                </p>
                               {" "}
                <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-5">
                                    Safe and simple shopping experience.        
                         {" "}
                </p>
                             {" "}
              </div>
                         {" "}
            </div>
          )}
                 {" "}
        </div>
               {" "}
        {/* =====================================================



            ALL DETAILS



            ===================================================== */}
                               {" "}
        <div className="mt-5 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#3B5B92] overflow-hidden">
                                       {" "}
          <button
            type="button"
            onClick={() => setShowAllDetails(!showAllDetails)}
            className="w-full px-5 py-4 flex items-center justify-between text-left"
          >
                                               {" "}
            <div>
                                                       {" "}
              <h2 className="text-lg font-semibold">All details</h2>           
                                       {" "}
            </div>
                                               {" "}
            <span className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
                                                       {" "}
              {showAllDetails ? <FaChevronUp /> : <FaChevronDown />}           
                                       {" "}
            </span>
                                           {" "}
          </button>
                                       {" "}
          {showAllDetails && (
            <div className="px-5 pb-5">
                                                       {" "}
              <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-[#33476b] pb-3">
                                                               {" "}
                {["Specifications", "Description", "Manufacturer info"].map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveDetailTab(tab)}
                      className={`px-3 py-2 rounded-lg text-sm border transition ${
                        activeDetailTab === tab
                          ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white font-semibold"
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 dark:bg-[#1f2e45] dark:text-gray-300 dark:border-[#33476b]"
                      }`}
                    >
                                                                  {tab}         
                                                   {" "}
                    </button>
                  ),
                )}
                                                           {" "}
              </div>
                                                       {" "}
              <div className="pt-5">
                                                               {" "}
                {activeDetailTab === "Specifications" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                               {" "}
                    <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
                                                                               
                             {" "}
                      <p className="text-xs text-gray-500">Product Name</p>     
                                                                               
                        <p className="mt-1 font-semibold">{product.c_name}</p> 
                                                                               
                       {" "}
                    </div>
                                                                               {" "}
                    <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
                                                                               
                              <p className="text-xs text-gray-500">Shop</p>     
                                                                               
                       {" "}
                      <p className="mt-1 font-semibold">
                                                                       {" "}
                        {product.c_shop || "Abhira & Aura"}                       
                                                                   {" "}
                      </p>
                                                                               
                         {" "}
                    </div>
                                                                               {" "}
                    <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
                                                                               
                             {" "}
                      <p className="text-xs text-gray-500">Collection</p>       
                                                                               {" "}
                      <p className="mt-1 font-semibold">
                                                                               
                                        {product.c_collection || "recently"}   
                                                                               
                               {" "}
                      </p>
                                                                               
                         {" "}
                    </div>
                                                                               {" "}
                    <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
                                                                               
                              <p className="text-xs text-gray-500">Price</p>   
                                                                               
                         {" "}
                      <p className="mt-1 font-semibold">
                                                                        ₹      
                                          {currentPrice.toLocaleString("en-IN")}
                                                                               
                                   {" "}
                      </p>
                                                                               
                         {" "}
                    </div>
                                                                               {" "}
                    <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
                                                                               
                              <p className="text-xs text-gray-500">Rating</p>   
                                                                               
                         {" "}
                      <p className="mt-1 font-semibold">
                                                                       {" "}
                        {product.c_rating || 4.5} ★                            
                                                               {" "}
                      </p>
                                                                               
                         {" "}
                    </div>
                                                                               {" "}
                    <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
                                                                               
                              <p className="text-xs text-gray-500">Reviews</p> 
                                                                               
                           {" "}
                      <p className="mt-1 font-semibold">
                                                                       {" "}
                        {product.c_reviews || 120}                             
                                                             {" "}
                      </p>
                                                                               
                         {" "}
                    </div>
                                                                           {" "}
                  </div>
                )}
                                                               {" "}
                {activeDetailTab === "Description" && (
                  <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
                                                                               {" "}
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
                                                                               
                             {" "}
                      {product.c_description ||
                        product.description ||
                        "This product is available from the selected seller. Product details and specifications are shown above."}
                                                                               
                         {" "}
                    </p>
                                                                           {" "}
                  </div>
                )}
                                                               {" "}
                {activeDetailTab === "Manufacturer info" && (
                  <div className="border border-gray-200 dark:border-[#33476b] rounded-xl p-4">
                                                                               {" "}
                    <p className="text-xs text-gray-500">
                                                                  Manufacturer /
                      Seller                                                    
                               {" "}
                    </p>
                                                                               {" "}
                    <p className="mt-1 font-semibold">
                                                                               
                             {" "}
                      {product.c_manufacturer ||
                        product.manufacturer ||
                        product.c_shop ||
                        "Abhira & Aura"}
                                                                               
                         {" "}
                    </p>
                                                                               {" "}
                    <p className="mt-3 text-sm text-gray-500">
                                                                  Seller
                      information provided by the                       product
                      database.                                        {" "}
                    </p>
                                                                           {" "}
                  </div>
                )}
                                                           {" "}
              </div>
                                                   {" "}
            </div>
          )}
                                   {" "}
        </div>
                               {" "}
        {/* =====================================================



            RATINGS & REVIEWS



            ===================================================== */}
                               {" "}
        <div className="mt-5 mb-28 bg-white dark:bg-[#172033] rounded-xl border border-gray-200 dark:border-[#33476b] overflow-hidden">
                                       {" "}
          <button
            type="button"
            onClick={() => setShowReviews(!showReviews)}
            className="w-full px-5 py-4 flex items-center justify-between text-left"
          >
                                               {" "}
            <div>
                                                       {" "}
              <h2 className="text-xl sm:text-2xl font-bold">
                                                Ratings and reviews            
                               {" "}
              </h2>
                                                   {" "}
            </div>
                                               {" "}
            <span className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#263653] flex items-center justify-center">
                                         {" "}
              {showReviews ? <FaChevronUp /> : <FaChevronDown />}               
                                   {" "}
            </span>
                                           {" "}
          </button>
                                       {" "}
          {showReviews && (
            <div className="px-5 pb-6">
                                          {/* Rating summary */}               
                         {" "}
              <div className="flex flex-wrap items-center gap-3">
                                                               {" "}
                <span className="text-2xl sm:text-3xl font-bold">
                                                      {product.c_rating || 4.5} 
                                                                 {" "}
                </span>
                                                               {" "}
                <span className="text-green-600 text-xl">★</span>               {" "}
                               {" "}
                <span className="px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-medium">
                                                      Very Good                {" "}
                                 {" "}
                </span>
                                                           {" "}
              </div>
                                                       {" "}
              <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
                                                based on{" "}
                {product.c_reviews || 120} ratings by ✓                 Verified
                Buyers                            {" "}
              </p>
                                          {/* Rating tags */}                   
                     {" "}
              <div className="flex flex-wrap gap-2 mt-5">
                                                               {" "}
                <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                                                      Design&nbsp;              
                      <strong>{product.c_rating || 4.4} ★</strong>             
                                                     {" "}
                </span>
                                                               {" "}
                <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                                                      Value for Money&nbsp;    
                                                 {" "}
                  <strong>{product.c_rating || 4.2} ★</strong>                 
                                                 {" "}
                </span>
                                                               {" "}
                <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                                                      Material Quality&nbsp;    
                                                 {" "}
                  <strong>{product.c_rating || 4.4} ★</strong>                 
                                                 {" "}
                </span>
                                                               {" "}
                <span className="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                                                      Durability&nbsp;          
                          <strong>{product.c_rating || 4.4} ★</strong>         
                                                         {" "}
                </span>
                                                           {" "}
              </div>
                                         {" "}
              {/* Review cards - horizontally scrollable */}                   
                                   {" "}
              <div className="relative mt-5">
                                                               {" "}
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin snap-x snap-mandatory">
                                                                       {" "}
                  <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
                                                                               {" "}
                    <div className="flex items-center justify-between gap-3">
                                                                               
                             {" "}
                      <div className="flex items-center gap-2">
                                                                               
                                       {" "}
                        <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
                                                                              3
                          ★                                                    
                                               {" "}
                        </span>
                                                                       {" "}
                        <strong>Nice</strong>                                   
                                                       {" "}
                      </div>
                                                                               
                             {" "}
                      <span className="text-sm text-gray-500">
                                                                        4 months
                        ago                                                    
                                       {" "}
                      </span>
                                                                               
                         {" "}
                    </div>
                                                                               {" "}
                    <p className="mt-3 font-medium">Chen Long</p>               
                                                               {" "}
                    <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                                                                  Customer
                      review for this product.                                  
                                                 {" "}
                    </p>
                                                                               {" "}
                    <p className="mt-5 text-sm text-gray-500">
                                                                  ✓ Verified
                      Buyer                                                    
                               {" "}
                    </p>
                                                                           {" "}
                  </div>
                                                                       {" "}
                  <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
                                                                               {" "}
                    <div className="flex items-center justify-between gap-3">
                                                                               
                             {" "}
                      <div className="flex items-center gap-2">
                                                                               
                                       {" "}
                        <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
                                                                              5
                          ★                                                    
                                               {" "}
                        </span>
                                                                       {" "}
                        <strong>Simply awesome</strong>                         
                                                                 {" "}
                      </div>
                                                                               
                         {" "}
                    </div>
                                                                               {" "}
                    <p className="mt-3 font-medium">Customer</p>               
                                                               {" "}
                    <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                                                                  First time
                      using this product and                       happy with
                      the design.                                        {" "}
                    </p>
                                                                               {" "}
                    <p className="mt-5 text-sm text-gray-500">
                                                                  ✓ Verified
                      Buyer                                                    
                               {" "}
                    </p>
                                                                           {" "}
                  </div>
                                                                       {" "}
                  <div className="min-w-[300px] sm:min-w-[360px] snap-start rounded-2xl bg-gray-50 dark:bg-[#111827] p-4 border border-gray-100 dark:border-[#263653]">
                                                                               {" "}
                    <div className="flex items-center justify-between gap-3">
                                                                               
                             {" "}
                      <div className="flex items-center gap-2">
                                                                               
                                       {" "}
                        <span className="px-2 py-1 rounded bg-green-50 dark:bg-green-500/10 text-gray-800 dark:text-gray-200 font-semibold text-sm">
                                                                              4
                          ★                                                    
                                               {" "}
                        </span>
                                                                       {" "}
                        <strong>Good quality</strong>                           
                                                               {" "}
                      </div>
                                                                               
                         {" "}
                    </div>
                                                                               {" "}
                    <p className="mt-3 font-medium">Customer</p>               
                                                               {" "}
                    <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                                                                  Good product
                      quality and attractive                       finish.      
                                                       {" "}
                    </p>
                                                                               {" "}
                    <p className="mt-5 text-sm text-gray-500">
                                                                  ✓ Verified
                      Buyer                                                    
                               {" "}
                    </p>
                                                                           {" "}
                  </div>
                                                                   {" "}
                </div>
                                                               {" "}
                <div className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white dark:bg-[#263653] shadow-lg border border-gray-200 dark:border-[#33476b] items-center justify-center text-2xl">
                                                      ›                        
                         {" "}
                </div>
                                                           {" "}
              </div>
                                                   {" "}
            </div>
          )}
                                   {" "}
        </div>
                               {" "}
        {/* =====================================================
            YOU MAY ALSO LIKE
            - Only genuinely similar products are shown.
            - No previous/next arrow buttons.
            - Clicking a product opens that product and recalculates
              the recommendation list for the new product.
            ===================================================== */}
        {recommendedProducts.length > 0 && (
          <section className="mt-5 bg-white dark:bg-[#172033] rounded-2xl border border-[#f0e3e4] dark:border-[#33476b] shadow-sm overflow-hidden">
            <div className="px-4 sm:px-5 pt-4 pb-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f3] dark:bg-[#e51f4b]/10 text-[#e51f4b] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide">
                      <FaGift className="text-[9px]" /> Similar styles
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400">
                      {recommendedProducts.length} products
                    </span>
                  </div>

                  <h2 className="mt-1.5 text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
                    You may also like
                  </h2>

                  <p className="mt-0.5 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    Similar products from the same category or collection.
                  </p>
                </div>

                {recommendedProducts.length > 4 && (
                  <button
                    type="button"
                    onClick={() =>
                      setShowAllRecommendations((current) => !current)
                    }
                    className="shrink-0 rounded-full px-3 py-1.5 text-xs sm:text-sm font-extrabold text-[#e51f4b] hover:bg-[#fff0f3] dark:hover:bg-[#e51f4b]/10 transition-colors"
                  >
                    {showAllRecommendations
                      ? "Show Less"
                      : `View All (${recommendedProducts.length})`}
                  </button>
                )}
              </div>
            </div>

            <div className="px-3 sm:px-4 pb-5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {(showAllRecommendations
                  ? recommendedProducts
                  : recommendedProducts.slice(0, 4)
                ).map((item, index) => {
                  const itemId = getProductId(item);

                  const itemImage =
                    item?.c_img ||
                    (Array.isArray(item?.c_imgs) ? item.c_imgs[0] : "") ||
                    (Array.isArray(item?.images) ? item.images[0] : "") ||
                    "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";

                  const itemPrice = Number(item?.c_price || 0);
                  const itemRating = Number(item?.c_rating || 4.5);
                  const itemReviews = Number(item?.c_reviews || 0);

                  const itemMrp = Number(
                    item?.c_mrp ||
                      (itemPrice > 0 ? Math.round(itemPrice / 0.8) : 0),
                  );

                  const itemDiscount =
                    itemMrp > itemPrice && itemPrice > 0
                      ? Math.round(((itemMrp - itemPrice) / itemMrp) * 100)
                      : 20;

                  return (
                    <button
                      key={`${itemId}-${index}`}
                      type="button"
                      onClick={() =>
                        navigate(`/details/${encodeURIComponent(itemId)}`, {
                          state: { product: item },
                        })
                      }
                      className="group text-left rounded-xl border border-[#ece5e5] dark:border-[#33476b] bg-white dark:bg-[#172033] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <div className="relative aspect-[1/0.92] bg-[#f8eeee] overflow-hidden">
                        <img
                          src={itemImage}
                          alt={item?.c_name || "Similar product"}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src =
                              "https://placehold.co/500x500/f7e8e8/777?text=Hoop%26Heart";
                          }}
                        />

                        {index < 2 && (
                          <span className="absolute left-2 top-2 rounded-md bg-white/95 px-2 py-1 text-[9px] font-extrabold text-[#e51f4b] shadow-sm">
                            {index === 0 ? "BEST MATCH" : "SIMILAR"}
                          </span>
                        )}

                        <span className="absolute right-2 top-2 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-[#e51f4b] shadow-md">
                          <FaHeart className="text-xs" />
                        </span>
                      </div>

                      <div className="px-2.5 py-2.5">
                        <p className="font-bold text-[12px] sm:text-[13px] text-gray-800 dark:text-white truncate">
                          {item?.c_name || "Handmade Product"}
                        </p>

                        <div className="mt-1 flex items-center gap-1.5 text-[11px] sm:text-xs">
                          <span className="text-[#f59e0b] font-extrabold">
                            ★ {itemRating.toFixed(1)}
                          </span>

                          {itemReviews > 0 && (
                            <span className="text-gray-400">
                              ({itemReviews})
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex items-baseline gap-1.5 flex-wrap">
                          <span className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white">
                            ₹{itemPrice.toLocaleString("en-IN")}
                          </span>

                          {itemMrp > itemPrice && (
                            <span className="text-[10px] sm:text-xs text-gray-400 line-through">
                              ₹{itemMrp.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <span className="inline-flex rounded-md bg-[#ffe1e7] text-[#e51f4b] px-1.5 py-1 text-[9px] sm:text-[10px] font-extrabold">
                            {itemDiscount}% OFF
                          </span>

                          <span className="text-[9px] font-bold text-emerald-600">
                            ✓ Similar
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {showAllRecommendations && recommendedProducts.length > 4 && (
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllRecommendations(false)}
                    className="rounded-full border border-[#e51f4b] text-[#e51f4b] px-5 py-2 text-xs sm:text-sm font-extrabold hover:bg-[#fff0f3] transition-colors"
                  >
                    Show fewer recommendations
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
        {/* =====================================================
            FREQUENTLY ASKED QUESTIONS
            ===================================================== */}
        <section className="mt-5 mb-10 bg-white dark:bg-[#172033] rounded-2xl border border-[#f0e3e4] dark:border-[#33476b] shadow-sm overflow-hidden">
          <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <button
              type="button"
              onClick={() => setOpenFaq(openFaq === "all" ? null : "all")}
              className="text-sm font-bold text-[#e51f4b] hover:text-[#c9153d]"
            >
              View All →
            </button>
          </div>
          <div className="px-4 sm:px-5 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              [
                "Is this product handmade?",
                "Yes. This product is presented as part of the handmade collection.",
              ],
              [
                "Can I return this product?",
                "Return eligibility depends on the return policy shown on the product and order.",
              ],
              [
                "What is the delivery time?",
                `Delivery is generally available in ${deliveryDays || 5} days when your selected address is serviceable.`,
              ],
              [
                "Is gift wrapping available?",
                "Gift wrapping availability can vary by product and order.",
              ],
            ].map(([question, answer], index) => {
              const isOpen = openFaq === index || openFaq === "all";
              return (
                <div
                  key={question}
                  className="rounded-lg border border-[#ececec] dark:border-[#33476b] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(isOpen && openFaq !== "all" ? null : index)
                    }
                    className="w-full min-h-[42px] px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100"
                  >
                    <span>{question}</span>
                    {isOpen ? (
                      <FaChevronUp className="shrink-0 text-gray-500" />
                    ) : (
                      <FaChevronDown className="shrink-0 text-gray-500" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      {answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
                   
      {/* =================================================
          FULL-SCREEN IMAGE GALLERY
          - Image uses the whole available viewport
          - No small centered gallery card
          - Left / Right keyboard arrows change photos
          - Escape closes the gallery
          ================================================= */}
      {showImageModal && productImages.length > 0 && (
        <div
          className="fixed inset-0 z-[999] bg-black flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product image gallery"
          onClick={() => setShowImageModal(false)}
        >
          {/* Top bar */}
          <div
            className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-gradient-to-b from-black/75 to-transparent"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="min-w-0 text-white drop-shadow-lg">
              <h3 className="text-base sm:text-lg font-bold truncate">
                {product.c_name}
              </h3>
              <p className="text-xs sm:text-sm text-white/75">
                Photo {galleryImageIndex + 1} of {productImages.length}
                <span className="hidden sm:inline"> · Use ← → to change</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowImageModal(false)}
              className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center text-3xl leading-none shadow-xl transition-transform hover:scale-105"
              aria-label="Close image gallery"
            >
              ×
            </button>
          </div>

          {/* Main full-screen photo */}
          <div
            className="flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-10 lg:px-16 pt-16 pb-28"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={productImages[galleryImageIndex] || productImages[0]}
              alt={`${product.c_name} - image ${galleryImageIndex + 1}`}
              className="block max-w-[88vw] sm:max-w-[78vw] lg:max-w-[70vw] max-h-[62vh] sm:max-h-[68vh] lg:max-h-[70vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
              draggable="false"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  "https://placehold.co/1600x1200/111827/ffffff?text=No+Image";
              }}
            />

            {/* Previous */}
            {productImages.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setGalleryImageIndex((current) => {
                    const nextIndex =
                      current === 0 ? productImages.length - 1 : current - 1;
                    setActiveImage(nextIndex);
                    return nextIndex;
                  });
                }}
                className="absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
                aria-label="Previous photo"
              >
                ‹
              </button>
            )}

            {/* Next */}
            {productImages.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setGalleryImageIndex((current) => {
                    const nextIndex =
                      current === productImages.length - 1 ? 0 : current + 1;
                    setActiveImage(nextIndex);
                    return nextIndex;
                  });
                }}
                className="absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-white/90 hover:bg-white text-black shadow-2xl flex items-center justify-center text-4xl sm:text-5xl leading-none transition-transform hover:scale-105"
                aria-label="Next photo"
              >
                ›
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
