import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { API } from "../api";
import { Auth } from "../context/AuthContext";

import {
  FaEye,
  FaEyeSlash,
  FaUserPlus,
  FaCheck,
  FaCircle,
} from "react-icons/fa";

const SignUp = () => {
  const { login } = useContext(Auth);
  const navigate = useNavigate();

  // ============================================================
  // FORM STATES
  // ============================================================

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [creatingAccount, setCreatingAccount] = useState(false);

  // ============================================================
  // PASSWORD RULES
  // ============================================================

  const passwordRules = {
    length: password.length >= 8,
    uppercase: /^[A-Z]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
    digit: /\d/.test(password),
  };

  const passwordValid =
    passwordRules.length &&
    passwordRules.uppercase &&
    passwordRules.special &&
   ¶»§q«^