import React, { useContext, useEffect, useMemo, useState } from "react";

import { Link, useSearchParams } from "react-router-dom";

import {
  FaSearch,
  FaStar,
  FaChevronRight,
  FaEdit,
  FaTrash,
  FaHeart,
} from "react-icons/fa";

import { API } from "../api";

import toast from "react-hot-toast";

import { Auth } from "../context/AuthContext";

// ============================================================

// NORMALIZE TEXT

// ============================================================

const normalizeText = (value) => {
  return String(value || "")
    .toLowerCase()

    .normalize("NFKD")

    .replace(/[\u0300-\u036f]/g, "")

    .replace(/[^\w\sâ‚¹]/g, " ")

    .replace(/\s+/g, " ")

    .trim();
};

// ============================================================

// SEARCH ALIASES

// ============================================================

const getSearchAliases = (query) => {
  const value = normalizeText(query);

  const aliases = new Set();

  if (!value) {
    return [];
  }

  aliases.add(value);

  // Jewellery / Jewelry

  if (value.includes("jewellery") || value.includes("jewelry")) {
    aliases.add("jewellery");

    aliases.add("jewelry");
  }

  // Earrings

  if (
    value.includes("earring") ||
    value.includes("earings") ||
    value.includes("earing") ||
    value.includes("earling")
  ) {
    aliases.add("earring");

    aliases.add("earrings");

    aliases.add("earing");

    aliases.add("earings");

    aliases.add("earling");¶»§q«^