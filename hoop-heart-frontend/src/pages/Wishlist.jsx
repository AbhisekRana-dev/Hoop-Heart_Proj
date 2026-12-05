import React, { useContext, useEffect, useState } from "react";
import { FaHeart, FaShoppingCart, FaTrash, FaArrowRight } from "react-icons/fa";
import axios from "axios";
import { API_BASE_URL } from "../api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Auth } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const API_URL = API_BASE_URL;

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
     ¶»§q«^