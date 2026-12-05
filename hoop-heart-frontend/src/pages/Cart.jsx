import React, { useContext, useEffect, useMemo, useState } from "react";
import { API_BASE_URL } from "../api";

import {
  FaArrowRight,
  FaBookmark,
  FaCheckCircle,
  FaChevronDown,
  FaChevronUp,
  FaExclamationCircle,
  FaHeart,
  FaMapMarkerAlt,
  FaMinus,
  FaPlus,
  FaShieldAlt,
  FaShoppingBag,
  FaTag,
  FaTrash,
  FaTruck,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";

import axios from "axios";

import toast from "react-hot-toast";

import { Auth } from "../context/AuthContext";

import { CartContext } from "../context/CartContext";

const API_URL = API_BASE_URL;

const Cart = () => {
  const { user } = useContext(Auth);

  const { cart = [], loadCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [savedItems, setSavedItems] = useState([]);

  const [suggestedProducts, setSuggestedProducts] = useState([]);

  const [addresses, setAddresses] = useState([]);

  const [selectedAddress, setSelectedAddress] = useState(null);

  const [deliveryAvailable, setDeliveryAvailable] = useState(false);

  const [deliveryMessage, setDeliveryMessage] = useState("");

  const [couponCode, setCouponCode] = useState("");

  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const [couponLoading, setCouponLoading] = useState(false);

  const [priceOpen, setPriceOpen] = useState(true);
  const [feesOpen, setFeesOpen] = useState(false);
  const [discountsOpen, setDiscountsOpen] = useState(false);

  // Keeps Price D¶»§q«^