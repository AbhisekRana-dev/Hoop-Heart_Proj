import React, { useEffect, useState } from "react";
import { API } from "../api";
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
      ���q�^