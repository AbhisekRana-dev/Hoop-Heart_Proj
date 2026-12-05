import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import axios from "axios";
import { Auth } from "./AuthContext";
import { API_BASE_URL } from "../api";

const API_URL = API_BASE_URL;
const DEFAULT_STOCK = 10;

export const CartContext = createContext(null);

const getProductId = (product) =>
  String(product?.productId ?? product?.id ?? "");

const getStock = (product) => {
  const value = product?.c_stock ?? product?.stock ?? product?.quantity;
  if (value === undefined || value === null || value === "")
    return DEFAULT_STOCK;
  const stock = Number(value);
  return Number.isFinite(stock) && stock >= 0
    ? Math.floor(stock)
    : DEFAULT_STOCK;
};

const getStatus = (product) =>
  String(product?.c_status ?? "active").toLowerCase();

const CartProvider = ({ children }) => {
  const { user } = useContext(Auth);
  const [cart, setCart] = useState([]);

  const getUserId = useCallback(
    () => String(user?.id || user?.email || user?.username || ""),
    [user],
  );

  const getServerCart = useCallback(async () => {
    const response = await axios.get(`${API_URL}/cart`);
    return Array.isArray(response.data) ? response.data : [];
  }, []);

  const loadCart = useCallback(async () => {
    if (!user || Object.keys(user).length === 0) {
      setCart([]);
      return [];
    }

    try {
      const userId = getUserId();

      if (!userId) {
        setCart([]);
        return [];
      }

      const serverCart =¶»§q«^