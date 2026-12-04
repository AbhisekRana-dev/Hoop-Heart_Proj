import React, { useEffect, useState } from "react";

import {
  FaMapMarkerAlt,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaArrowLeft,
  FaHome,
  FaBriefcase,
} from "react-icons/fa";

import { useLocation, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { API } from "../api";

const emptyForm = {
  name: "",

  phone: "",

  pincode: "",

  houseNo: "",

  area: "",

  city: "",

  state: "",

  addressType: "Home",
};

const SavedAddresses = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const [addresses, setAddresses] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);

  const returnTo = location.state?.returnTo || "/cart";

  // =========================================================

  // LOAD ADDRESSES

  // =========================================================

  const loadAddresses = async () => {
    try {
      setLoading(true);

      const response = await API.get("/address");
      const data = Array.isArray(response.data) ? response.data : [];

      setAddresses(data);

      if (data.length === 0) {
        localStorage.removeItem("selectedAddressId");
        return;
      }

      const savedAddressId = localStorage.getItem("selectedAddressId");

      let selectedAddress = null;

      // selectedAddressId is the single source of truth.
      if (savedAddressId) {
        selectedAddress = data.find(
          (address) => String(address.id) === String(savedAddressId),
        );
      }

      if (!selectedAddress) {
        selectedAddress = data.find((address) => address.selected === true);
      }

      if (!selectedAddress) {
        selectedAddress = data[0];
      }

      localStorage.setItem("selectedAddressId", String(selectedAddress.id));

      // Make sure the database has exactly one selected:true.
      await setSelectedAddressInDatabase(selectedAddress, false);
    } catch (error) {
      console.log("Address loading error:", error);
      toast.error("Unable to load addresses");
    } finally {
      setLoading(false);
    }
  };

  // =========================================================

  // SELECT ADDRESS

  // =========================================================

  const setSelectedAddressInDatabase = async (
    selectedAddress,

    showToast = true,
  ) => {
    try {
      const response = await API.get("/address");

      const allAddresses = Array.isArray(response.data) ? response.data : [];

      // IMPORTANT:

      // Only one address can be selected.

      await Promise.all(
        allAddresses.map((address) =>
          API.patch(`/address/${address.id}`, {
            selected: String(address.id) === String(selectedAddress.id),
          }),
        ),
      );

      // Same selected ID used by Cart and ProductDetails

      localStorage.setItem("selectedAddressId", String(selectedAddress.id));

      // Tell every page that address has changed

      window.dispatchEvent(new Event("addressUpdated"));

      if (showToast) {
        toast.success("Address selected successfully");
      }

      return true;
    } catch (error) {
      console.log("Select address error:", error);

      toast.error("Unable to select address");

      return false;
    }
  };

  // =========================================================

  // INITIAL LOAD

  // =========================================================

  useEffect(() => {
    loadAddresses();
  }, []);

  // =========================================================

  // FORM CHANGE

  // =========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,

      [name]: value,
    }));
  };

  // =========================================================

  // USE ADDRESS

  // =========================================================

  const handleUseAddress = async (address) => {
    const success = await setSelectedAddressInDatabase(address, true);

    if (success) {
      navigate(returnTo);
    }
  };

  // =========================================================

  // ADD NEW ADDRESS

  // =========================================================

  const handleAddNew = () => {
    setEditingId(null);

    setForm({
      ...emptyForm,
    });

    setShowForm(true);
  };

  // =========================================================

  // EDIT ADDRESS

  // =========================================================

  const handleEdit = (address) => {
    setEditingId(address.id);

    setForm({
      name: address.name || "",

      phone: address.phone || "",

      pincode: address.pincode || "",

      houseNo: address.houseNo || "",

      area: address.area || "",

      city: address.city || "",

      state: address.state || "",

      addressType: address.addressType || "Home",
    });

    setShowForm(true);
  };

  // =========================================================

  // SAVE ADDRESS

  // =========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = form.name.trim();

    const phone = form.phone.trim();

    const pincode = form.pincode.trim().replace(/\s/g, "");

    const houseNo = form.houseNo.trim();

    const area = form.area.trim();

    const city = form.city.trim();

    const state = form.state.trim();

    if (!name || !phone || !pincode || !houseNo || !area || !city || !state) {
      toast.error("Please fill all address fields");

      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      toast.error("Enter a valid 10-digit mobile number");

      return;
    }

    if (!/^\d{6}$/.test(pincode)) {
      toast.error("Enter a valid 6-digit pincode");

      return;
    }

    try {
      // =====================================================

      // UPDATE

      // =====================================================

      if (editingId) {
        const existing = addresses.find(
          (address) => String(address.id) === String(editingId),
        );

        await API.patch(`/address/${editingId}`, {
          name,

          phone,

          pincode,

          houseNo,

          area,

          city,

          state,

          addressType: form.addressType,

          selected: existing?.selected === true,
        });

        // If edited address was selected,

        // keep selectedAddressId synchronized.

        if (existing?.selected === true) {
          localStorage.setItem("selectedAddressId", String(editingId));
        }

        toast.success("Address updated successfully");
      }

      // =====================================================

      // ADD

      // =====================================================
      else {
        const shouldSelect = addresses.length === 0;

        const response = await API.post("/address", {
          id: Date.now().toString(),

          name,

          phone,

          pincode,

          houseNo,

          area,

          city,

          state,

          addressType: form.addressType,

          selected: shouldSelect,
        });

        if (shouldSelect) {
          localStorage.setItem("selectedAddressId", String(response.data.id));
        }

        toast.success("Address added successfully");
      }

      setShowForm(false);

      setEditingId(null);

      setForm({
        ...emptyForm,
      });

      await loadAddresses();

      window.dispatchEvent(new Event("addressUpdated"));
    } catch (error) {
      console.log("Save address error:", error);

      toast.error("Unable to save address");
    }
  };

  // =========================================================

  // DELETE ADDRESS

  // =========================================================

  const handleDelete = async (address) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?",
    );

    if (!confirmed) {
      return;
    }

    try {
      const savedAddressId = localStorage.getItem("selectedAddressId");

      const wasSelected =
        String(savedAddressId) === String(address.id) ||
        address.selected === true;

      await API.delete(`/address/${address.id}`);

      if (wasSelected) {
        localStorage.removeItem("selectedAddressId");
      }

      const response = await API.get("/address");

      const remaining = Array.isArray(response.data) ? response.data : [];

      // Select another address automatically

      if (wasSelected && remaining.length > 0) {
        await setSelectedAddressInDatabase(remaining[0], false);
      }

      setAddresses(remaining);

      window.dispatchEvent(new Event("addressUpdated"));

      toast.success("Address deleted successfully");
    } catch (error) {
      console.log("Delete address error:", error);

      toast.error("Unable to delete address");
    }
  };

  // =========================================================

  // CANCEL

  // =========================================================

  const handleCancel = () => {
    setShowForm(false);

    setEditingId(null);

    setForm({
      ...emptyForm,
    });
  };

  // =========================================================

  // BACK

  // =========================================================

  const handleBack = () => {
    navigate(returnTo);
  };

  // =========================================================

  // ICON

  // =========================================================

  const getAddressIcon = (type) => {
    if (type === "Work") {
      return <FaBriefcase />;
    }

    return <FaHome />;
  };

  // =========================================================

  // FULL ADDRESS

  // =========================================================

  const getFullAddress = (address) => {
    return [
      address.houseNo,

      address.area,

      address.city,

      address.state,

      address.pincode,
    ]

      .filter(Boolean)

      .join(", ");
  };

  // =========================================================

  // LOADING

  // =========================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#111827] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 mx-auto rounded-full border-4 border-blue-100 dark:border-blue-900 border-t-blue-600 animate-spin" />

          <p className="mt-4 text-blue-600 dark:text-blue-400 font-semibold">
            Loading addresses...
          </p>
        </div>
      </div>
    );
  }

  // =========================================================

  // UI

  // =========================================================

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#111827] px-4 sm:px-6 py-8 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-sm font-semibold hover:underline mb-3"
            >
              <FaArrowLeft />
              Back
            </button>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Saved Addresses
            </h1>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Select where you want your order delivered.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddNew}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm transition"
          >
            <FaPlus />
            Add New Address
          </button>
        </div>

        {/* FORM */}

        {showForm && (
          <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-2xl p-5 sm:p-7 mb-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {editingId ? "Edit Address" : "Add New Address"}
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Enter your delivery details.
                </p>
              </div>

              <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-2xl" />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* NAME */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Full Name
                  </label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                {/* PHONE */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Mobile Number
                  </label>

                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                {/* PINCODE */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Pincode
                  </label>

                  <input
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    maxLength={6}
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                {/* HOUSE */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    House / Flat / Building
                  </label>

                  <input
                    name="houseNo"
                    value={form.houseNo}
                    onChange={handleChange}
                    placeholder="House / flat number"
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                {/* AREA */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Area / Street
                  </label>

                  <input
                    name="area"
                    value={form.area}
                    onChange={handleChange}
                    placeholder="Area / street"
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                {/* CITY */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    City
                  </label>

                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                {/* STATE */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    State
                  </label>

                  <input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                {/* TYPE */}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Address Type
                  </label>

                  <select
                    name="addressType"
                    value={form.addressType}
                    onChange={handleChange}
                    className="w-full h-11 px-4 rounded-xl border border-gray-300 dark:border-[#3B5B92] bg-white dark:bg-[#111827] text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  >
                    <option value="Home">Home</option>

                    <option value="Work">Work</option>

                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                >
                  {editingId ? "Update Address" : "Save Address"}
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="sm:w-40 h-12 rounded-xl border border-gray-300 dark:border-[#3B5B92] text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-[#263653]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* NO ADDRESS */}

        {addresses.length === 0 ? (
          <div className="bg-white dark:bg-[#172033] border border-gray-200 dark:border-[#3B5B92] rounded-2xl p-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
              <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400 text-2xl" />
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
              No Saved Addresses
            </h2>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Add an address to continue shopping.
            </p>

            <button
              type="button"
              onClick={handleAddNew}
              className="mt-5 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              Add Address
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => {
              const selectedAddressId =
                localStorage.getItem("selectedAddressId");

              const isSelected =
                String(selectedAddressId) === String(address.id) ||
                address.selected === true;

              return (
                <div
                  key={address.id}
                  className={`bg-white dark:bg-[#172033] rounded-2xl border p-5 sm:p-6 transition ${
                    isSelected
                      ? "border-blue-500 dark:border-blue-500 shadow-md"
                      : "border-gray-200 dark:border-[#3B5B92]"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-5">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                          {getAddressIcon(address.addressType)}
                        </div>

                        <h3 className="font-bold text-gray-900 dark:text-white">
                          {address.name}
                        </h3>

                        <span className="px-2.5 py-1 rounded-full bg-gray-100 dark:bg-[#263653] text-xs font-semibold text-gray-600 dark:text-gray-300">
                          {address.addressType || "Home"}
                        </span>

                        {isSelected && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-semibold">
                            <FaCheckCircle />
                            Selected
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 leading-6">
                        {getFullAddress(address)}
                      </p>

                      {address.phone && (
                        <p className="mt-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                          Mobile: {address.phone}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      {!isSelected && (
                        <button
                          type="button"
                          onClick={() => handleUseAddress(address)}
                          className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
                        >
                          Use This Address
                        </button>
                      )}

                      {isSelected && (
                        <button
                          type="button"
                          onClick={handleBack}
                          className="px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-semibold"
                        >
                          Continue
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleEdit(address)}
                        className="px-5 py-2.5 rounded-lg border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-sm font-semibold hover:bg-blue-50 dark:hover:bg-blue-500/10"
                      >
                        <FaEdit className="inline mr-2" />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(address)}
                        className="px-5 py-2.5 rounded-lg border border-red-200 dark:border-red-800 text-red-500 text-sm font-semibold hover:bg-red-50 dark:hover:bg-red-500/10"
                      >
                        <FaTrash className="inline mr-2" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedAddresses;
