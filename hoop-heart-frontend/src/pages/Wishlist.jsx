import React, { useContext, useEffect, useState } from "react";
import { FaHeart, FaShoppingCart, FaTrash, FaArrowRight } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Auth } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const API_URL = "https://abhira-aura-api.onrender.com";

const Wishlist = () => {
  const { user } = useContext(Auth);
  const { loadCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const getUserId = () =>
    String(user?.id || user?.email || user?.username || "");

  const loadWishlist = async () => {
    if (!user) {
      setItems([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(`${API_URL}/saveLater`);
      const data = Array.isArray(response.data) ? response.data : [];
      const userId = getUserId();

      // IMPORTANT:
      // Wishlist and Saved for Later are different.
      // Only type === "wishlist" is displayed on this page.
      setItems(
        data.filter(
          (item) =>
            item.type === "wishlist" && String(item.userId || "") === userId,
        ),
      );
    } catch (error) {
      console.log(error);
      toast.error("Unable to load wishlist");
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWishlist();
    const update = () => loadWishlist();
    window.addEventListener("wishlistUpdated", update);
    window.addEventListener("cartUpdated", update);
    return () => {
      window.removeEventListener("wishlistUpdated", update);
      window.removeEventListener("cartUpdated", update);
    };
  }, [user]);

  const removeWishlist = async (item) => {
    try {
      await axios.delete(`${API_URL}/saveLater/${item.id}`);
      toast.success("Removed from wishlist");
      await loadWishlist();
      window.dispatchEvent(new Event("wishlistUpdated"));
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.log(error);
      toast.error("Unable to remove wishlist item");
    }
  };

  const addToCart = async (item) => {
    if (!user) {
      toast.error("Please login first");
      return;
    }

    try {
      const userId = getUserId();
      const response = await axios.get(`${API_URL}/cart`);
      const serverCart = Array.isArray(response.data) ? response.data : [];

      const existing = serverCart.find(
        (cartItem) =>
          String(cartItem.productId) === String(item.productId) &&
          String(cartItem.userId || "") === userId,
      );

      if (existing) {
        await axios.patch(`${API_URL}/cart/${existing.id}`, {
          qty: Number(existing.qty || 1) + Number(item.qty || 1),
        });
      } else {
        await axios.post(`${API_URL}/cart`, {
          id: Date.now().toString(),
          userId,
          productId: item.productId,
          c_name: item.c_name,
          c_shop: item.c_shop || "Abhira & Aura",
          c_collection: item.c_collection || "",
          c_price: Number(item.c_price || 0),
          c_mrp: Number(item.c_mrp || item.c_price || 0),
          c_discount: item.c_discount || "",
          c_img: item.c_img || "",
          c_imgs: Array.isArray(item.c_imgs) ? item.c_imgs : [],
          c_deliveryDays: Number(item.c_deliveryDays || 5),
          c_deliveryCharge: Number(item.c_deliveryCharge || 0),
          c_returnDays: Number(item.c_returnDays || 10),
          c_rating: Number(item.c_rating || 4.5),
          c_reviews: Number(item.c_reviews || 120),
          qty: Number(item.qty || 1),
        });
      }

      await axios.delete(`${API_URL}/saveLater/${item.id}`);
      await loadCart();
      await loadWishlist();
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success("Added to cart");
      navigate("/cart");
    } catch (error) {
      console.log(error);
      toast.error("Unable to add item to cart");
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0f1728] flex items-center justify-center">
        <div className="text-center">
          <FaHeart className="mx-auto text-5xl text-red-500" />
          <h1 className="mt-5 text-3xl font-bold text-gray-900 dark:text-white">
            Login to view your wishlist
          </h1>
          <button
            onClick={() => navigate("/login")}
            className="mt-6 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f1728] px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-7">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              My Wishlist
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {items.length} {items.length === 1 ? "item" : "items"} saved
            </p>
          </div>
          <button
            onClick={() => navigate("/designs")}
            className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-[#33476b] text-gray-700 dark:text-gray-200"
          >
            Continue Shopping <FaArrowRight className="text-xs" />
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">
            Loading wishlist...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 dark:border-[#33476b] bg-white dark:bg-[#172033] py-20 text-center">
            <FaHeart className="mx-auto text-5xl text-red-500" />
            <h2 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
              Your Wishlist is Empty
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Save products you love and find them here later.
            </p>
            <button
              onClick={() => navigate("/designs")}
              className="mt-6 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold"
            >
              Explore Designs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {items.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-gray-200 dark:border-[#33476b] bg-white dark:bg-[#172033] overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => removeWishlist(item)}
                  className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white dark:bg-[#263653] flex items-center justify-center text-red-500 shadow"
                  title="Remove from wishlist"
                >
                  <FaTrash />
                </button>

                <button
                  onClick={() => navigate(`/details/${item.productId}`)}
                  className="w-full h-64 bg-gray-50 dark:bg-[#111827] flex items-center justify-center"
                >
                  <img
                    src={item.c_img}
                    alt={item.c_name}
                    className="w-full h-full object-contain p-6"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "https://placehold.co/600x600/f8f8f8/6b7280?text=No+Image";
                    }}
                  />
                </button>

                <div className="p-5">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.c_shop || "Abhira & Aura"}
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                    {item.c_name}
                  </h2>

                  <div className="mt-3 flex items-end gap-3">
                    <span className="text-2xl font-extrabold text-gray-900 dark:text-white">
                      ₹{Number(item.c_price || 0).toLocaleString("en-IN")}
                    </span>
                    {Number(item.c_mrp || 0) > Number(item.c_price || 0) && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{Number(item.c_mrp).toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(item)}
                    className="mt-5 w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-3 font-semibold"
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
