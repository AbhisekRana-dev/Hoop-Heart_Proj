import React, { useState } from "react";
import { API } from "../api";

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

      [e.target.name���q�^