import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaSignInAlt } from "react-icons/fa";
import { Auth } from "../context/AuthContext";
import { API } from "../api";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useContext(Auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      const response = await API.post("/auth/login", {
        email: email.trim(),
        password,
      });

      const { user, token } = response.data || {};
      if (!user || !token) throw new Error("The server did not return a verified session.");
      login(user, token);

      toast.success("Login successful");

      const returnTo = location.state?.returnTo;

      if (returnTo) {
        navigate(returnTo);
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.response?.data?.message || "Email or password is incorrect.");
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
     ¶»§q«^