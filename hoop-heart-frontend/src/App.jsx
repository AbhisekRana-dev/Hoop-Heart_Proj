import React, { useContext } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Layout from "./pages/Layout";
import Home from "./pages/Home";
import CourseList from "./pages/CourseList";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import AddCourse from "./pages/AddCourse";
import UpdateCourse from "./pages/UpdateCourse";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import ProductDetails from "./pages/ProductDetails";

import {
  Profile,
  Orders,
  CustomerCare,
  AccountLayout,
} from "./pages/AccountPages";

import SavedAddresses from "./pages/SavedAddresses";
import Wishlist from "./pages/Wishlist";
import AdminReviews from "./pages/AdminReviews";

import AuthContext, { Auth } from "./context/AuthContext";
import CartProvider from "./context/CartContext";

import "./App.css";

const RequireAdmin = ({ children }) => {
  const { user, loading } = useContext(Auth);
  if (loading) return <div className="min-h-screen grid place-items-center text-slate-500">Loading secure workspaceâ€¦</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (String(user.role || "").toLowerCase() !== "admin") return <Navigate to="/" replace />;
  return children;
};

// ============================================================
// ROUTER
// ================¶»§q«^