import React, { useState, useRef, useEffect } from "react";
import { useWishlist } from "../../context/WishlistContext";
import AuthModal from "../../components/Auth/AuthModal";


import {
  User,
  Package,
  Heart,
  CreditCard,
  MapPin,
  LogOut,
  Edit3,
  ShoppingBag,
  Clock,
  Truck,
} from "lucide-react";
import ProductCard from "../Products/ProductCard";
import { Link, useNavigate } from "react-router-dom";

const Account = () => {
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist  } = useWishlist();

  

  // UI state
  const [activeTab, setActiveTab] = useState("profile");

  // Profile
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "Charan",
    lastName: "Bavaji",
    email: "Charan@email.com",
    phone: "7894561230",
  });
  const [profileSaveMsg, setProfileSaveMsg] = useState("");
  // Profile image state
const [profileImage, setProfileImage] = useState(
  localStorage.getItem("profileImage") || ""
);

const handleProfileImageChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onloadend = () => {
    setProfileImage(reader.result);
    localStorage.setItem("profileImage", reader.result);
  };
  reader.readAsDataURL(file);
};


  // Addresses
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      address: "123 Green Valley St, Fresh City, FC 12345",
      isDefault: true,
    },
    {
      id: 2,
      type: "Office",
      address: "456 Business Ave, Work District, WD 67890",
      isDefault: false,
    },
  ]);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressForm, setAddressForm] = useState({
    type: "",
    address: "",
    isDefault: false,
  });
  const [addressSaveMsg, setAddressSaveMsg] = useState("");

  const handleDeleteAddress = (id) => {
  if (window.confirm("Are you sure you want to delete this address?")) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    setAddressSaveMsg("✅ Address deleted");

    // Clear the message after 3 seconds
    setTimeout(() => setAddressSaveMsg(""), 3000);

    // If editing the deleted address, close the form
    if (editingAddressId === id) {
      handleCancelAddressEdit();
    }
  }
};


  // Payment methods
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: "Card",
      cardNumber: "**** **** **** 1234",
      name: "Charan B",
      expiry: "09/26",
    },
  ]);
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [paymentSaveMsg, setPaymentSaveMsg] = useState("");

  // Product catalog (sample data you gave — images are simple paths, replace as needed)
  const productsCatalog = [
    {
      id: 1,
      name: "Turmeric Rice",
      type: "Basic Spices",
      price: 120,
      weight: "500g",
      rating: 4.8,
      discount: 10,
      tagline: "Golden Spice of India",
      description: "Fragrant yellow rice made with turmeric and ghee.",
      image: "/tur.jpg",
    
    },
    {
      id: 2,
      name: "Spicy Red Chilli Chutney",
      type: "Basic Spices",
      price: 90,
      weight: "250g",
      rating: 4.6,
      discount: 5,
      tagline: "Fiery and Flavorful",
      description: "Fiery South Indian chutney made from dry red chillies.",
      image: "/red.jpg",
      
    },
    {
      id: 3,
      name: "Coriander Lemon Rice",
      type: "Basic Spices",
      price: 100,
      weight: "500g",
      rating: 4.7,
      discount: 8,
      tagline: "Freshness in Every Bite",
      description:
        "Tangy and fresh lemon rice flavored with coriander and mild spices.",
      image: "/co.jpg",
      
    },
     {
        id: 4,
        name: "Chana Masala",
        type: "Blended Masalas",
        price: 140,
        weight: "500g",
        rating: 4.9,
        discount: 12,
        tagline: "Authentic North Indian Flavor",
        description:
          "Authentic North Indian chickpea curry with tangy tomato gravy.",
        image: "/cha.jpg",
    },
    {
        id: 4,
        name: "Jeera Aloo (Cumin Potatoes)",
        type: "Basic Spices",
        price: 110,
        weight: "500g",
        rating: 4.5,
        discount: 10,
        tagline: "Simple Yet Irresistible",
        description:
          "Simple and flavorful potato dish seasoned with cumin.",
        image: "/jee.jpg",
    },
  ];

  // Orders with real product names and items
  const [recentOrders, setRecentOrders] = useState([
    {
      id: "#ORD-2024-001",
      date: "2024-08-15",
      total: "₹455",
      status: "Delivered",
      items: [
        { productId: 1, name: "Turmeric Rice", qty: 1, price: 120 },
        { productId: 2, name: "Spicy Red Chilli Chutney", qty: 2, price: 90 },
      ],
    },
    {
      id: "#ORD-2024-002",
      date: "2024-08-10",
      total: "₹235.50",
      status: "Delivered",
      items: [
        { productId: 3, name: "Coriander Lemon Rice", qty: 1, price: 100 },
        { productId: 2, name: "Spicy Red Chilli Chutney", qty: 2, price: 90 },
      ],
    },
    {
      id: "#ORD-2024-003",
      date: "2024-08-05",
      total: "₹679",
      status: "In Transit",
      items: [
        { productId: 4, name: "Chicken Masala", qty: 2, price: 140 },
        { productId: 5, name: "Fish Masala", qty: 1, price: 150 },
        { productId: 1, name: "Turmeric Rice", qty: 1, price: 120 },
      ],
    },
  ]);

  // Collapsible details state: track expanded order ids
  const [expandedOrders, setExpandedOrders] = useState({});

  // Helpers for collapse animation (smooth height)
  const detailRefs = useRef({});

  const toggleOrderDetails = (orderId) => {
    setExpandedOrders((prev) => {
      const next = { ...prev, [orderId]: !prev[orderId] };
      return next;
    });
  };

  // Profile handlers
  const handleProfileChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

 const handleSaveProfile = () => {
  setIsEditingProfile(false);

  // Save to localStorage
  localStorage.setItem("userProfile", JSON.stringify(profile));

  setProfileSaveMsg("✅ Profile saved");
  setTimeout(() => setProfileSaveMsg(""), 3000);
};


  // Address handlers
  const openAddAddressForm = () => {
    setEditingAddressId("new");
    setAddressForm({ type: "Home", address: "", isDefault: false });
  };

  const handleEditAddress = (addr) => {
    setEditingAddressId(addr.id);
    setAddressForm({
      type: addr.type,
      address: addr.address,
      isDefault: !!addr.isDefault,
    });
  };

  const handleSaveAddress = () => {
    if (!addressForm.address.trim()) {
      setAddressSaveMsg("Please enter an address.");
      setTimeout(() => setAddressSaveMsg(""), 3000);
      return;
    }

    if (editingAddressId === "new") {
      const newAddr = {
        id: addresses.length ? Math.max(...addresses.map((a) => a.id)) + 1 : 1,
        type: addressForm.type || "Home",
        address: addressForm.address,
        isDefault: addressForm.isDefault || false,
      };
      setAddresses((prev) => [...prev, newAddr]);
      setAddressSaveMsg("✅ Address added");
    } else {
      setAddresses((prev) =>
        prev.map((a) =>
          a.id === editingAddressId ? { ...a, ...addressForm } : a
        )
      );
      setAddressSaveMsg("✅ Address updated");
    }

    setEditingAddressId(null);
    setTimeout(() => setAddressSaveMsg(""), 3000);
  };

  const handleCancelAddressEdit = () => {
    setEditingAddressId(null);
    setAddressForm({ type: "", address: "", isDefault: false });
  };
  // Add state to track if editing a payment or adding new
  const [editingPaymentId, setEditingPaymentId] = useState(null);
  // Payment handlers
  const handleAddPaymentMethod = () => {
    setPaymentForm({ cardNumber: "", name: "", expiry: "", cvv: "" });
    setEditingPaymentId("new"); // 'new' indicates adding
    setActiveTab("payments");
  };
  const handleEditPayment = (pm) => {
    setPaymentForm({
      cardNumber: pm.cardNumber.replace(/\*/g, ""),
      name: pm.name,
      expiry: pm.expiry,
      cvv: "",
    });
    setEditingPaymentId(pm.id);
    setActiveTab("payments");
  };

  const handleSavePayment = () => {
    if (!paymentForm.cardNumber || !paymentForm.name) {
      setPaymentSaveMsg("Enter valid card details.");
      setTimeout(() => setPaymentSaveMsg(""), 3000);
      return;
    }

    const masked = paymentForm.cardNumber.replace(/\s+/g, "").slice(-4);
    const newPm = {
      id:
        editingPaymentId === "new"
          ? paymentMethods.length
            ? Math.max(...paymentMethods.map((p) => p.id)) + 1
            : 1
          : editingPaymentId,
      type: "Card",
      cardNumber: `**** **** **** ${masked}`,
      name: paymentForm.name,
      expiry: paymentForm.expiry,
    };

    if (editingPaymentId === "new") {
      setPaymentMethods((prev) => [...prev, newPm]);
      setPaymentSaveMsg("✅ Payment method added");
    } else {
      setPaymentMethods((prev) =>
        prev.map((p) => (p.id === editingPaymentId ? newPm : p))
      );
      setPaymentSaveMsg("✅ Payment method updated");
    }

    setPaymentForm({ cardNumber: "", name: "", expiry: "", cvv: "" });
    setEditingPaymentId(null);
    setTimeout(() => setPaymentSaveMsg(""), 3000);
  };

  // Reorder handler (simple)
  const handleReorder = (orderId) => {
    alert(`Reorder triggered for ${orderId}`);
  };

const [logoutMsg, setLogoutMsg] = useState("");
const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);


  const handleSignOut = () => {
    // Clear user data
    localStorage.removeItem("userProfile");
    localStorage.removeItem("profileImage");
    localStorage.removeItem("authToken");

    // Show notification
    setLogoutMsg("✅ You have successfully logged out");

    // Redirect after a short delay so user sees the message
    setTimeout(() => {
      setLogoutMsg("");
       setIsAuthModalOpen(true); // open modal
  }, 1000);
};


  // UI small helpers
  const statusBadgeClass = (status) => {
    if (status === "Delivered") return "bg-green-100 text-green-700";
    if (status === "In Transit") return "bg-yellow-100 text-yellow-700";
    return "bg-blue-100 text-blue-700";
  };

  // Smooth height adjustment effect
  useEffect(() => {
    Object.keys(detailRefs.current).forEach((key) => {
      const el = detailRefs.current[key];
      if (!el) return;
      if (expandedOrders[key]) {
        const scrollH = el.scrollHeight;
        el.style.maxHeight = `${scrollH}px`;
      } else {
        el.style.maxHeight = "0px";
      }
    });
  }, [expandedOrders, recentOrders]);

  // Render tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2
                  className="text-xl font-semibold"
                  style={{ color: "#4B2E05" }}
                >
                  Personal Information
                </h2>
                <button
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: "#9F581C" }}
                  onClick={() =>
                    isEditingProfile
                      ? handleSaveProfile()
                      : setIsEditingProfile(true)
                  }
                >
                  <Edit3 size={16} />
                  {isEditingProfile ? "Save" : "Edit"}
                </button>
              </div>

              {profileSaveMsg && (
                <div className="mb-4 text-green-700 bg-green-100 px-4 py-2 rounded-lg text-sm font-medium">
                  {profileSaveMsg}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {["firstName", "lastName", "email", "phone"].map((field) => (
                  <div key={field}>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#4B2E05" }}
                    >
                      {field.charAt(0).toUpperCase() + field.slice(1)}
                    </label>
                    <input
                      type={field === "email" ? "email" : "text"}
                      value={profile[field]}
                      readOnly={!isEditingProfile}
                      onChange={(e) =>
                        handleProfileChange(field, e.target.value)
                      }
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-opacity-50"
                      style={{
                        borderColor: "#E6D7B3",
                        backgroundColor: isEditingProfile ? "#fff" : "#FBF8F3",
                        color: "#4B2E05",
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3
                className="text-lg font-semibold mb-4"
                style={{ color: "#4B2E05" }}
              >
                Account Statistics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className="text-center p-4 rounded-lg"
                  style={{ backgroundColor: "#FBF8F3" }}
                >
                  <ShoppingBag
                    size={24}
                    className="mx-auto mb-2"
                    style={{ color: "#9F581C" }}
                  />
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "#4B2E05" }}
                  >
                    47
                  </div>
                  <div className="text-sm" style={{ color: "#9F581C" }}>
                    Total Orders
                  </div>
                </div>
                <div
                  className="text-center p-4 rounded-lg"
                  style={{ backgroundColor: "#FBF8F3" }}
                >
                  <Heart
                    size={24}
                    className="mx-auto mb-2"
                    style={{ color: "#9F581C" }}
                  />
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "#4B2E05" }}
                  >
                    12
                  </div>
                  <div className="text-sm" style={{ color: "#9F581C" }}>
                    Wishlist Items
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "orders":
        return (
          <div className="space-y-4">
            {recentOrders.map((order) => {
              const expanded = !!expandedOrders[order.id];
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3
                        className="font-semibold"
                        style={{ color: "#4B2E05" }}
                      >
                        {order.id}
                      </h3>
                      <div
                        className="flex items-center gap-4 text-sm"
                        style={{ color: "#9F581C" }}
                      >
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {order.date}
                        </span>
                        <span>{order.items.length} items</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div
                        className="text-xl font-bold"
                        style={{ color: "#4B2E05" }}
                      >
                        {order.total}
                      </div>
                      <div
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${statusBadgeClass(
                          order.status
                        )}`}
                      >
                        <Truck size={14} />
                        {order.status}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      className="px-4 py-2 border rounded-lg text-sm transition-colors hover:bg-gray-50"
                      style={{ borderColor: "#E6D7B3", color: "#4B2E05" }}
                      onClick={() => toggleOrderDetails(order.id)}
                    >
                      {expanded ? "Hide Details" : "View Details"}
                    </button>
                    <button
                      className="px-4 py-2 rounded-lg text-sm text-white transition-colors hover:opacity-90"
                      style={{ backgroundColor: "#9F581C" }}
                      onClick={() => handleReorder(order.id)}
                    >
                      Reorder
                    </button>
                  </div>

                  {/* Collapsible details panel */}
                  <div
                    ref={(el) => (detailRefs.current[order.id] = el)}
                    className="overflow-hidden transition-all duration-300 ease-in-out mt-4"
                    style={{ maxHeight: expanded ? undefined : "0px" }}
                  >
                    <div className="mt-2 bg-gradient-to-br from-[#FBF6EE] to-white rounded-lg p-4 border border-[#E6D7B3] shadow-sm">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {order.items.map((it, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-4 p-3 rounded-md bg-white border border-[#F0E6DA]"
                          >
                            <div className="w-16 h-16 rounded-md overflow-hidden bg-[#FFF8F0] flex items-center justify-center border border-[#F0E6DA]">
                              {/* product image if available */}
                              <img
                                src={
                                  productsCatalog.find(
                                    (p) => p.name === it.name
                                  )?.image  || "/placeholder.png"
                                }
                                alt={it.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="font-semibold text-[#4B2E05]">
                                {it.name}
                              </div>
                              <div className="text-sm text-[#9F581C]">
                                Qty: {it.qty}
                              </div>
                            </div>
                            <div className="font-bold text-[#4B2E05]">
                              ₹{it.price * it.qty}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex justify-end">
                        <div className="text-sm text-[#4B2E05]">
                          Subtotal:{" "}
                          <span className="font-bold">{order.total}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        );

      case "wishlist":
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-center" style={{ color: "#4B2E05" }}>
        My Wishlist
      </h2>

      {wishlist.length > 0 ? (
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-12 w-full max-w-7xl mx-auto px-4">
  {wishlist.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      showRemove={true}
      showWishlistIcon={false}
    />
  ))}
</div>

      ) : (
        <p className="text-[#9F581C] text-center text-lg">Your wishlist is empty.</p>
      )}
    </div>
  );



      case "addresses":
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2
                className="text-xl font-semibold"
                style={{ color: "#4B2E05" }}
              >
                Delivery Addresses
              </h2>
              <button
                className="px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: "#9F581C" }}
                onClick={openAddAddressForm}
              >
                Add New Address
              </button>
            </div>

            {/* List addresses */}
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex justify-between items-start"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold" style={{ color: "#4B2E05" }}>
                      {addr.type}
                    </h3>
                    {addr.isDefault && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  <p style={{ color: "#9F581C" }}>{addr.address}</p>
                </div>
               <div className="flex gap-2">
  <button
    className="p-2 border rounded-lg transition-colors hover:bg-gray-50"
    style={{ borderColor: "#E6D7B3" }}
    onClick={() => handleEditAddress(addr)}
  >
    <Edit3 size={16} style={{ color: "#9F581C" }} />
  </button>
  <button
    className="p-2 border rounded-lg transition-colors hover:bg-red-50"
    style={{ borderColor: "#E6D7B3", color: "#E53E3E" }}
    onClick={() => handleDeleteAddress(addr.id)}
  >
    Delete
  </button>
</div>

              </div>
            ))}

            {/* Add/Edit address form inline */}
            {editingAddressId !== null && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3
                  className="text-lg font-semibold mb-4"
                  style={{ color: "#4B2E05" }}
                >
                  {editingAddressId === "new" ? "Add Address" : "Edit Address"}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="text-sm font-medium block mb-1"
                      style={{ color: "#4B2E05" }}
                    >
                      Type
                    </label>
                    <select
                      value={addressForm.type}
                      onChange={(e) =>
                        setAddressForm((prev) => ({
                          ...prev,
                          type: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    >
                      <option>Home</option>
                      <option>Office</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className="text-sm font-medium block mb-1"
                      style={{ color: "#4B2E05" }}
                    >
                      Default
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={addressForm.isDefault}
                          onChange={(e) =>
                            setAddressForm((prev) => ({
                              ...prev,
                              isDefault: e.target.checked,
                            }))
                          }
                        />
                        <span className="text-sm" style={{ color: "#9F581C" }}>
                          Make default
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label
                      className="text-sm font-medium block mb-1"
                      style={{ color: "#4B2E05" }}
                    >
                      Address
                    </label>
                    <textarea
                      value={addressForm.address}
                      onChange={(e) =>
                        setAddressForm((prev) => ({
                          ...prev,
                          address: e.target.value,
                        }))
                      }
                      rows={3}
                      className="w-full px-4 py-3 border rounded-lg"
                    ></textarea>
                  </div>
                </div>

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    onClick={handleCancelAddressEdit}
                    className="px-4 py-2 border rounded-lg"
                    style={{ borderColor: "#E6D7B3", color: "#4B2E05" }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveAddress}
                    className="px-4 py-2 rounded-lg text-white"
                    style={{ backgroundColor: "#9F581C" }}
                  >
                    {editingAddressId === "new" ? "Add" : "Save"}
                  </button>
                </div>

                {addressSaveMsg && (
                  <div className="mt-3 text-sm text-green-700 bg-green-100 p-2 rounded">
                    {addressSaveMsg}
                  </div>
                )}
              </div>
            )}
          </div>
        );

      case "payments":
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2
                className="text-xl font-semibold"
                style={{ color: "#4B2E05" }}
              >
                Payment Methods
              </h2>
              <button
                className="px-4 py-2 rounded-lg text-white"
                style={{ backgroundColor: "#9F581C" }}
                onClick={handleAddPaymentMethod}
              >
                Add Payment
              </button>
            </div>

            {/* Existing methods */}
            <div className="space-y-3">
              {paymentMethods.map((pm) => (
                <div
                  key={pm.id}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex justify-between items-center"
                >
                  <div>
                    <div className="font-medium text-[#4B2E05]">{pm.type}</div>
                    <div className="text-sm text-[#9F581C]">
                      {pm.cardNumber} • {pm.name} • {pm.expiry}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="p-2 border rounded-lg"
                      style={{ borderColor: "#E6D7B3" }}
                      onClick={() => handleEditPayment(pm)}
                    >
                      <Edit3 size={16} style={{ color: "#9F581C" }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Show form only if adding or editing */}
            {editingPaymentId !== null && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mt-4">
                <h3
                  className="text-lg font-semibold mb-4"
                  style={{ color: "#4B2E05" }}
                >
                  {editingPaymentId === "new" ? "Add Card" : "Edit Card"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#4B2E05" }}
                    >
                      Card Number
                    </label>
                    <input
                      value={paymentForm.cardNumber}
                      onChange={(e) =>
                        setPaymentForm((prev) => ({
                          ...prev,
                          cardNumber: e.target.value,
                        }))
                      }
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#4B2E05" }}
                    >
                      Cardholder Name
                    </label>
                    <input
                      value={paymentForm.name}
                      onChange={(e) =>
                        setPaymentForm((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="John Doe"
                      className="w-full px-4 py-3 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#4B2E05" }}
                    >
                      Expiry (MM/YY)
                    </label>
                    <input
                      value={paymentForm.expiry}
                      onChange={(e) =>
                        setPaymentForm((prev) => ({
                          ...prev,
                          expiry: e.target.value,
                        }))
                      }
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#4B2E05" }}
                    >
                      CVV
                    </label>
                    <input
                      value={paymentForm.cvv}
                      onChange={(e) =>
                        setPaymentForm((prev) => ({
                          ...prev,
                          cvv: e.target.value,
                        }))
                      }
                      placeholder="123"
                      className="w-full px-4 py-3 border rounded-lg"
                    />
                  </div>
                </div>

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    onClick={() => {
                      setPaymentForm({
                        cardNumber: "",
                        name: "",
                        expiry: "",
                        cvv: "",
                      });
                      setEditingPaymentId(null);
                    }}
                    className="px-4 py-2 border rounded-lg"
                    style={{ borderColor: "#E6D7B3", color: "#4B2E05" }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSavePayment}
                    className="px-4 py-2 rounded-lg text-white"
                    style={{ backgroundColor: "#9F581C" }}
                  >
                    {editingPaymentId === "new" ? "Add Card" : "Save Changes"}
                  </button>
                </div>

                {paymentSaveMsg && (
                  <div className="mt-3 text-sm text-green-700 bg-green-100 p-2 rounded">
                    {paymentSaveMsg}
                  </div>
                )}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  // Main render
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9F3E4] to-[#F5E3BE] pt-24">
      <div className="max-w-6xl mx-auto px-4 py-18">
        
        {/* Header card */}
<div className="bg-white rounded-xl p-6 shadow-sm border border-[#E6D7B3] mb-8">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    {/* Left: Avatar + Welcome */}
   <div className="flex items-center gap-4">
  <div className="relative w-16 h-16 flex-shrink-0">
    {profileImage ? (
      <img
        src={profileImage}
        alt="Profile"
        className="w-16 h-16 rounded-full object-cover border-2 border-white"
      />
    ) : (
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
        style={{ backgroundColor: "#9F581C" }}
      >
        {profile.firstName.charAt(0).toUpperCase()}
        {profile.lastName.charAt(0).toUpperCase()}
      </div>
    )}
    {isEditingProfile && (
      <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full cursor-pointer border border-gray-300">
        <input type="file" className="hidden" onChange={handleProfileImageChange} />
        <Edit3 size={14} style={{ color: "#9F581C" }} />
      </label>
    )}
  </div>

  <div className="text-center sm:text-left">
    <h1
      className="text-xl sm:text-2xl font-bold"
      style={{ color: "#4B2E05" }}
    >
      Welcome back, {profile.firstName}
    </h1>
    <p
      className="text-sm sm:text-base leading-snug"
      style={{ color: "#9F581C" }}
    >
      Manage your account and track your fresh groceries
    </p>
  </div>
</div>


    {/* Right: Sign Out */}
{/* Right: Sign Out */}
<button
  className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md text-white w-full sm:w-auto cursor-pointer hover:opacity-90 transition-all"
  style={{ backgroundColor: "#9F581C" }}
  onClick={handleSignOut}
>
  <LogOut size={16} />
  Sign Out
</button>

{/* Notification Toast */}
{logoutMsg && (
  <div
    className="fixed top-5 right-5 bg-green-100 text-green-700 px-4 py-2 rounded shadow-md"
    style={{ zIndex: 50 }}
  >
    {logoutMsg}
  </div>
)}


  </div>
</div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-[#E6D7B3] overflow-hidden">
              <nav className="p-2">
                {[
                  { id: "profile", label: "My Profile", icon: User },
                  { id: "orders", label: "Order History", icon: Package },
                  { id: "wishlist", label: "Wishlist", icon: Heart },
                  { id: "addresses", label: "Addresses", icon: MapPin },
                  {
                    id: "payments",
                    label: "Payment Methods",
                    icon: CreditCard,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                        activeTab === item.id
                          ? "text-white"
                          : "hover:bg-white/50"
                      }`}
                      style={{
                        backgroundColor:
                          activeTab === item.id ? "#9F581C" : "transparent",
                        color: activeTab === item.id ? "white" : "#4B2E05",
                      }}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">{renderTabContent()}</div>
        </div>
      </div>
      <AuthModal
  isOpen={isAuthModalOpen}
  onClose={() => setIsAuthModalOpen(false)}
/>
    </div>
  );
};

export default Account;
