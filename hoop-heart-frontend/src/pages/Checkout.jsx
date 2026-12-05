import React, { useContext, useEffect, useMemo, useState } from "react";
import { API_BASE_URL } from "../api";

import axios from "axios";

import toast from "react-hot-toast";

import { useLocation, useNavigate } from "react-router-dom";

import { Auth } from "../context/AuthContext";

import { FaArrowLeft, FaMapMarkerAlt, FaShoppingBag } from "react-icons/fa";

const API = API_BASE_URL;

const money = (n) => `â‚¹${Number(n || 0).toLocaleString("en-IN")}`;

export default function Checkout() {
  const { user } = useContext(Auth);

  const navigate = useNavigate();

  const location = useLocation();

  const [items, setItems] = useState([]);

  const [address, setAddress] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      if (!user || !Object.keys(user).length) {
        toast.error("Please login first");

        navigate("/login");

        return;
      }

      try {
        setLoading(true);

        const userId = String(user.id || user.email || user.username || "");

        const [addressRes, cartRes] = await Promise.all([
          axios.get(`${API}/address`),

          location.state?.buyNowItem
            ? Promise.resolve({ data: [] })
            : axios.get(`${API}/cart`),
        ]);

        const addresses = (addressRes.data || []).filter(
          (a) => !a.userId || String(a.userId) === userId,
        );

        const savedId = localStorage.getItem("selected¶»§q«^