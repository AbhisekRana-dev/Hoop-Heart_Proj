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

  const [deliveryAvaila¶»§q«^