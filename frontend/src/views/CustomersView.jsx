import React, { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Phone,
  Mail,
  X,
  UserPlus,
  Gem,
  Crown,
  ClipboardList,
  CalendarCheck,
  Calendar,
  Clock,
  CheckCircle2,
  DollarSign,
  UserMinus,
  Pencil,
  Save,
} from "lucide-react";
import { useApp } from "../context/AppContext";

const DEFAULT_FALLBACK_CUSTOMERS = [
  {
    id: "c1",
    code: "C-001",
    name: "Sophea Chann",
    initials: "SC",
    tier: "Platinum",
    phone: "+855 12 345 678",
    email: "sophea.c@gmail.com",
    memberSince: "15 Jan 2024",
    totalVisits: 12,
    totalSpent: 8420,
    status: "active",
    lastVisit: "02 Jul 2026",
    spending: { rooms: 6200, fb: 1400, spa: 600, bar: 220 },
    orders: [
      {
        id: "ORD-409",
        date: "02 Jul 2026",
        items: "Kampot Pepper Crab, Jasmine Rice",
        total: 84,
        status: "Completed",
      },
      {
        id: "ORD-381",
        date: "18 Jun 2026",
        items: "Champagne Flute (x2), Tapas",
        total: 68,
        status: "Completed",
      },
    ],
    bookings: [
      {
        id: "BK-118",
        resource: "Suite 302",
        dates: "30 Jun – 02 Jul 2026",
        amount: 640,
        status: "Checked Out",
      },
      {
        id: "BK-094",
        resource: "Table T-04",
        dates: "18 Jun 2026",
        amount: 120,
        status: "Completed",
      },
    ],
  },
  {
    id: "c2",
    code: "C-002",
    name: "Mr. Sokha Keo",
    initials: "MS",
    tier: "Platinum",
    phone: "+855 77 888 999",
    email: "sokha.keo@business.kh",
    memberSince: "03 Mar 2023",
    totalVisits: 24,
    totalSpent: 15800,
    status: "active",
    lastVisit: "04 Jul 2026",
    spending: { rooms: 11200, fb: 2800, spa: 1400, bar: 400 },
    orders: [
      {
        id: "ORD-412",
        date: "04 Jul 2026",
        items: "Wagyu Ribeye, Truffle Fries",
        total: 145,
        status: "Completed",
      },
    ],
    bookings: [
      {
        id: "BK-121",
        resource: "Penthouse 501",
        dates: "02 Jul – 04 Jul 2026",
        amount: 1180,
        status: "Checked Out",
      },
    ],
  },
];

const parseMoney = (val) => {
  if (typeof val === "number") return val;
  if (typeof val === "string")
    return Number(val.replace(/[^0-9.-]+/g, "")) || 0;
  return 0;
};

const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "GU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

const formatCompactK = (num) => {
  if (num >= 1000) return `$${(num / 1000).toFixed(1)}k`;
  return `$${num.toLocaleString()}`;
};

const normalizeCustomer = (c, index = 0) => {
  const totalSpent = parseMoney(c.totalSpent);
  const totalVisits = Number(c.totalVisits) || 1;
  const tier = c.tier || (c.vip ? "Platinum" : "Silver");
  const status = (c.status || "active").toLowerCase();

  const rooms = c.spending?.rooms ?? Math.round(totalSpent * 0.72);
  const fb = c.spending?.fb ?? Math.round(totalSpent * 0.17);
  const spa = c.spending?.spa ?? Math.round(totalSpent * 0.08);
  const bar = c.spending?.bar ?? Math.max(0, totalSpent - rooms - fb - spa);

  return {
    id: c.id,
    code: c.code || `C-${String(index + 1).padStart(3, "0")}`,
    name: c.name || "Unnamed Guest",
    initials: c.initials || getInitials(c.name),
    tier,
    phone: c.phone || "—",
    email: c.email || "—",
    memberSince: c.memberSince || "15 Jan 2024",
    totalVisits,
    totalSpent,
    status,
    lastVisit: c.lastVisit || c.lastRoom || "Recently",
    spending: { rooms, fb, spa, bar },
    orders: c.orders || [
      {
        id: `ORD-${300 + index}`,
        date: c.lastVisit || "02 Jul 2026",
        items: "Chef Tasting Set & Refreshments",
        total: Math.max(45, Math.round(totalSpent * 0.04)),
        status: "Completed",
      },
    ],
    bookings: c.bookings || [
      {
        id: `BK-${100 + index}`,
        resource: c.lastRoom || "Deluxe 102",
        dates: c.lastVisit || "02 Jul 2026",
        amount: Math.max(120, Math.round(totalSpent * 0.12)),
        status: "Checked Out",
      },
    ],
  };
};

export const CustomersView = () => {
  const { customers: contextCustomers = [], addToast } = useApp();

  const [localAddedCustomers, setLocalAddedCustomers] = useState([]);
  const [removedIds, setRemovedIds] = useState([]);
  const [overridesById, setOverridesById] = useState({});

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTier, setSelectedTier] = useState("All Tiers");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  // Add Customer Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    tier: "Silver",
    status: "active",
    initialSpend: "",
    initialVisits: "1",
  });

  // Customer Detail Modal
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [detailTab, setDetailTab] = useState("profile"); // 'profile' | 'orders' | 'bookings'
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    phone: "",
    email: "",
    tier: "Platinum",
    status: "active",
  });

  const allCustomers = useMemo(() => {
    const base =
      contextCustomers.length > 0
        ? contextCustomers
        : DEFAULT_FALLBACK_CUSTOMERS;
    return [...localAddedCustomers, ...base]
      .filter((c) => !removedIds.includes(c.id))
      .map((c, idx) => {
        const merged = { ...c, ...(overridesById[c.id] || {}) };
        return normalizeCustomer(merged, idx);
      });
  }, [contextCustomers, localAddedCustomers, removedIds, overridesById]);

  const selectedCustomer = useMemo(
    () => allCustomers.find((c) => c.id === selectedCustomerId) || null,
    [allCustomers, selectedCustomerId],
  );

  const filteredCustomers = useMemo(() => {
    return allCustomers.filter((c) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q);

      const matchesTier =
        selectedTier === "All Tiers" ||
        c.tier.toLowerCase() === selectedTier.toLowerCase();

      const matchesStatus =
        selectedStatus === "All Status" ||
        c.status.toLowerCase() === selectedStatus.toLowerCase();

      return matchesSearch && matchesTier && matchesStatus;
    });
  }, [allCustomers, searchQuery, selectedTier, selectedStatus]);

  const totalCustomers = allCustomers.length;
  const platinumCount = allCustomers.filter(
    (c) => c.tier.toLowerCase() === "platinum",
  ).length;
  const activeCount = allCustomers.filter((c) => c.status === "active").length;
  const totalLifetimeRev = allCustomers.reduce(
    (sum, c) => sum + c.totalSpent,
    0,
  );

  const openCustomerModal = (customer) => {
    setSelectedCustomerId(customer.id);
    setDetailTab("profile");
    setIsEditingProfile(false);
    setEditForm({
      name: customer.name,
      phone: customer.phone === "—" ? "" : customer.phone,
      email: customer.email === "—" ? "" : customer.email,
      tier: customer.tier,
      status: customer.status,
    });
  };

  const closeCustomerModal = () => {
    setSelectedCustomerId(null);
    setIsEditingProfile(false);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedTier("All Tiers");
    setSelectedStatus("All Status");
  };

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      addToast?.(
        "Validation Error",
        "Please enter the guest full name.",
        "error",
      );
      return;
    }

    const spendNum = Math.max(0, Number(formData.initialSpend) || 0);
    const visitsNum = Math.max(1, Number(formData.initialVisits) || 1);
    const todayLabel = new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newCustomer = {
      id: `local-${Date.now()}`,
      code: `C-${String(allCustomers.length + 1).padStart(3, "0")}`,
      name: formData.name.trim(),
      initials: getInitials(formData.name),
      tier: formData.tier,
      phone: formData.phone.trim() || "—",
      email: formData.email.trim() || "—",
      memberSince: todayLabel,
      totalVisits: visitsNum,
      totalSpent: spendNum,
      status: formData.status,
      lastVisit: todayLabel,
      spending: {
        rooms: Math.round(spendNum * 0.7),
        fb: Math.round(spendNum * 0.18),
        spa: Math.round(spendNum * 0.08),
        bar: Math.max(
          0,
          spendNum -
            Math.round(spendNum * 0.7) -
            Math.round(spendNum * 0.18) -
            Math.round(spendNum * 0.08),
        ),
      },
      orders: [],
      bookings: [],
    };

    setLocalAddedCustomers((prev) => [newCustomer, ...prev]);
    addToast?.(
      "Customer Added",
      `${newCustomer.name} has been added to CRM.`,
      "success",
    );

    setFormData({
      name: "",
      phone: "",
      email: "",
      tier: "Silver",
      status: "active",
      initialSpend: "",
      initialVisits: "1",
    });
    setIsAddModalOpen(false);
  };

  const handleSaveEditProfile = (e) => {
    e.preventDefault();
    if (!selectedCustomer) return;

    const cleanName = editForm.name.trim() || selectedCustomer.name;
    setOverridesById((prev) => ({
      ...prev,
      [selectedCustomer.id]: {
        name: cleanName,
        initials: getInitials(cleanName),
        phone: editForm.phone.trim() || "—",
        email: editForm.email.trim() || "—",
        tier: editForm.tier,
        status: editForm.status,
      },
    }));

    setIsEditingProfile(false);
    addToast?.("Profile Updated", `Saved changes for ${cleanName}.`, "success");
  };

  const handleRemoveCustomer = () => {
    if (!selectedCustomer) return;
    const removedName = selectedCustomer.name;
    setRemovedIds((prev) => [...prev, selectedCustomer.id]);
    closeCustomerModal();
    addToast?.(
      "Customer Removed",
      `${removedName} was removed from the demo list.`,
      "info",
    );
  };

  const tierTabs = ["All Tiers", "Platinum", "Gold", "Silver"];
  const statusTabs = ["All Status", "Active", "Inactive"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Customers
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Guest profiles, loyalty tiers & lifetime spending
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 transition-colors w-fit">
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add Customer</span>
        </button>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#0F1412] border border-[#1E2A25] rounded-2xl p-5">
          <p className="text-xs text-gray-400">Total Customers</p>
          <p className="text-2xl font-bold text-white mt-2">{totalCustomers}</p>
        </div>
        <div className="bg-[#0F1412] border border-[#1E2A25] rounded-2xl p-5">
          <p className="text-xs text-gray-400">Platinum Members</p>
          <p className="text-2xl font-bold text-white mt-2">{platinumCount}</p>
        </div>
        <div className="bg-[#0F1412] border border-[#1E2A25] rounded-2xl p-5">
          <p className="text-xs text-gray-400">Active This Month</p>
          <p className="text-2xl font-bold text-[#00E599] mt-2">
            {activeCount}
          </p>
        </div>
        <div className="bg-[#0F1412] border border-[#1E2A25] rounded-2xl p-5">
          <p className="text-xs text-gray-400">Total Lifetime Rev</p>
          <p className="text-2xl font-bold text-[#00E599] mt-2">
            ${totalLifetimeRev.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[220px] max-w-xs">
          <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, phone..."
            className="w-full bg-[#0F1412] border border-[#1E2A25] focus:border-[#00E599]/60 rounded-xl pl-10 pr-3 py-2 text-xs text-white placeholder-gray-500 outline-none transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {tierTabs.map((tier) => {
            const active = selectedTier === tier;
            return (
              <button
                key={tier}
                onClick={() => setSelectedTier(tier)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? "bg-[#1D2623] text-white border-[#3B4C45]"
                    : "bg-[#0F1412] text-gray-400 border-[#1E2A25] hover:text-white"
                }`}>
                {tier}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {statusTabs.map((status) => {
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-[#00E599] text-black border-[#00E599]"
                    : "bg-[#0F1412] text-gray-400 border-[#1E2A25] hover:text-white"
                }`}>
                {status}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleClearFilters}
          className="px-3.5 py-1.5 rounded-full text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 transition-colors">
          Clear
        </button>
      </div>

      {/* Customer Cards Grid */}
      {filteredCustomers.length === 0 ? (
        <div className="bg-[#0F1412] border border-[#1E2A25] rounded-2xl p-10 text-center">
          <p className="text-sm text-gray-300 font-medium">
            No customers match your filters.
          </p>
          <button
            onClick={handleClearFilters}
            className="mt-3 text-xs text-[#00E599] hover:underline font-semibold">
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {filteredCustomers.map((c) => {
            const avgPerVisit =
              c.totalVisits > 0 ? Math.round(c.totalSpent / c.totalVisits) : 0;
            const breakdownMax = Math.max(c.totalSpent, 1);
            const bars = [
              {
                label: "Rooms",
                value: c.spending.rooms,
                color: "bg-[#00E599]",
              },
              { label: "F&B", value: c.spending.fb, color: "bg-amber-400" },
              { label: "Spa", value: c.spending.spa, color: "bg-purple-400" },
              { label: "Bar", value: c.spending.bar, color: "bg-cyan-400" },
            ];

            return (
              <div
                key={c.id}
                onClick={() => openCustomerModal(c)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openCustomerModal(c);
                  }
                }}
                className="bg-[#0F1412] border border-[#1E2A25] hover:border-[#00E599]/50 rounded-2xl p-5 transition-colors flex flex-col justify-between cursor-pointer">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="relative shrink-0">
                      <div className="w-11 h-11 rounded-full bg-[#1B2220] border border-[#2C3733] flex items-center justify-center text-xs font-bold text-white">
                        {c.initials}
                      </div>
                      {c.tier.toLowerCase() === "platinum" && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#0F1412] flex items-center justify-center">
                          <Gem className="w-3 h-3 text-sky-400" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-bold text-white truncate">
                          {c.name}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#1B2220] text-gray-200 border border-[#2E3B36]">
                          {c.tier}
                        </span>
                      </div>

                      <div className="mt-1.5 space-y-1 text-xs text-gray-400">
                        <p className="flex items-center gap-1.5 truncate">
                          <Phone className="w-3.5 h-3.5 shrink-0 text-gray-500" />
                          <span>{c.phone}</span>
                        </p>
                        <p className="flex items-center gap-1.5 truncate">
                          <Mail className="w-3.5 h-3.5 shrink-0 text-gray-500" />
                          <span className="truncate">{c.email}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-base font-bold text-[#00E599]">
                      ${c.totalSpent.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-gray-400">lifetime spend</p>
                    <p className="text-[11px] text-gray-300 mt-0.5">
                      {c.totalVisits} visits
                    </p>
                    <span
                      className={`inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold capitalize ${
                        c.status === "active"
                          ? "bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/30"
                          : "bg-gray-500/15 text-gray-400 border border-gray-500/30"
                      }`}>
                      {c.status}
                    </span>
                  </div>
                </div>

                <div className="border-t border-[#1A2420] my-4" />

                <div>
                  <div className="flex items-center justify-between text-[11px] mb-2.5">
                    <span className="uppercase tracking-wider text-gray-500 font-semibold">
                      Spending Breakdown
                    </span>
                    <span className="text-gray-400">
                      Avg ${avgPerVisit.toLocaleString()} / visit
                    </span>
                  </div>

                  <div className="space-y-2">
                    {bars.map((bar) => {
                      const pct = Math.min(
                        100,
                        Math.round((bar.value / breakdownMax) * 100),
                      );
                      return (
                        <div
                          key={bar.label}
                          className="grid grid-cols-[56px_1fr_48px] items-center gap-3">
                          <span className="text-xs text-gray-400">
                            {bar.label}
                          </span>
                          <div className="h-1.5 bg-[#1B2420] rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${bar.color}`}
                              style={{
                                width: `${Math.max(bar.value > 0 ? 4 : 0, pct)}%`,
                              }}
                            />
                          </div>
                          <span className="text-xs text-gray-200 font-medium text-right">
                            {formatCompactK(bar.value)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-2 flex items-center justify-between text-xs">
                  <span className="text-gray-500">
                    Last visit:{" "}
                    <span className="text-gray-200 font-medium">
                      {c.lastVisit}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={closeCustomerModal}>
          <div
            className="w-full max-w-2xl max-h-[90vh] bg-[#0B110E] border border-[#1B3328] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}>
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#172720]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00E599]/15 border border-[#00E599]/30 flex items-center justify-center">
                  <Crown className="w-5 h-5 text-[#00E599]" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white leading-tight">
                    {selectedCustomer.name}
                  </h2>
                  <p className="text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
                    <Gem className="w-3 h-3 text-sky-400" />
                    <span>{selectedCustomer.tier}</span>
                    <span>·</span>
                    <span>{selectedCustomer.code}</span>
                  </p>
                </div>
              </div>

              <button
                onClick={closeCustomerModal}
                className="w-8 h-8 rounded-lg bg-[#141E19] hover:bg-[#1D2B24] text-gray-300 flex items-center justify-center transition-colors"
                aria-label="Close customer details">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Segmented Tabs */}
            <div className="px-6 pt-4">
              <div className="grid grid-cols-3 bg-[#101814] border border-[#1B2B23] rounded-xl p-1 gap-1">
                <button
                  onClick={() => setDetailTab("profile")}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    detailTab === "profile"
                      ? "bg-[#00E599] text-black"
                      : "text-gray-400 hover:text-white"
                  }`}>
                  <Crown className="w-3.5 h-3.5" />
                  <span>Profile</span>
                </button>

                <button
                  onClick={() => setDetailTab("orders")}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    detailTab === "orders"
                      ? "bg-[#00E599] text-black"
                      : "text-gray-400 hover:text-white"
                  }`}>
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span>Orders</span>
                </button>

                <button
                  onClick={() => setDetailTab("bookings")}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    detailTab === "bookings"
                      ? "bg-[#00E599] text-black"
                      : "text-gray-400 hover:text-white"
                  }`}>
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>Bookings</span>
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="px-6 py-5 overflow-y-auto space-y-4 flex-1">
              {detailTab === "profile" && (
                <>
                  {/* Summary Banner */}
                  <div className="bg-[#101814] border border-[#1D2E26] rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-[#18241E] border border-[#2A3D33] flex items-center justify-center text-sm font-bold text-white shrink-0">
                        {selectedCustomer.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">
                          {selectedCustomer.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#18231E] text-gray-200 border border-[#2A3B33] flex items-center gap-1">
                            <Gem className="w-3 h-3 text-sky-400" />
                            {selectedCustomer.tier}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                              selectedCustomer.status === "active"
                                ? "bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/30"
                                : "bg-gray-500/15 text-gray-400 border border-gray-500/30"
                            }`}>
                            {selectedCustomer.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-xl font-bold text-[#00E599]">
                        ${selectedCustomer.totalSpent.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-400">Lifetime spend</p>
                    </div>
                  </div>

                  {/* Inline Edit Form when Edit Profile is active */}
                  {isEditingProfile ? (
                    <form
                      onSubmit={handleSaveEditProfile}
                      className="bg-[#101814] border border-[#00E599]/40 rounded-2xl p-4 space-y-3">
                      <p className="text-xs font-semibold text-[#00E599] uppercase tracking-wider">
                        Edit Customer Profile
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, name: e.target.value })
                          }
                          placeholder="Full Name"
                          className="bg-[#0B110E] border border-[#22352C] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#00E599]"
                        />
                        <input
                          type="text"
                          value={editForm.phone}
                          onChange={(e) =>
                            setEditForm({ ...editForm, phone: e.target.value })
                          }
                          placeholder="Phone"
                          className="bg-[#0B110E] border border-[#22352C] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#00E599]"
                        />
                        <input
                          type="email"
                          value={editForm.email}
                          onChange={(e) =>
                            setEditForm({ ...editForm, email: e.target.value })
                          }
                          placeholder="Email"
                          className="bg-[#0B110E] border border-[#22352C] rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#00E599]"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={editForm.tier}
                            onChange={(e) =>
                              setEditForm({ ...editForm, tier: e.target.value })
                            }
                            className="bg-[#0B110E] border border-[#22352C] rounded-xl px-2.5 py-2 text-xs text-white outline-none">
                            <option value="Platinum">Platinum</option>
                            <option value="Gold">Gold</option>
                            <option value="Silver">Silver</option>
                          </select>
                          <select
                            value={editForm.status}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                status: e.target.value,
                              })
                            }
                            className="bg-[#0B110E] border border-[#22352C] rounded-xl px-2.5 py-2 text-xs text-white outline-none">
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setIsEditingProfile(false)}
                          className="px-3 py-1.5 rounded-lg text-xs text-gray-300 bg-[#18231E] hover:bg-[#22322B]">
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-black bg-[#00E599] hover:bg-[#00C882] flex items-center gap-1.5">
                          <Save className="w-3.5 h-3.5" />
                          Save Changes
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* 2x3 Info Tiles */
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-[#101814] border border-[#1B2B23] rounded-xl p-3.5 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#00E599]/10 flex items-center justify-center shrink-0">
                          <Phone className="w-4 h-4 text-[#00E599]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-wider text-gray-400">
                            Phone
                          </p>
                          <p className="text-xs font-bold text-white truncate">
                            {selectedCustomer.phone}
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#101814] border border-[#1B2B23] rounded-xl p-3.5 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#00E599]/10 flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4 text-[#00E599]" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-wider text-gray-400">
                            Email
                          </p>
                          <p className="text-xs font-bold text-white truncate">
                            {selectedCustomer.email}
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#101814] border border-[#1B2B23] rounded-xl p-3.5 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#00E599]/10 flex items-center justify-center shrink-0">
                          <Calendar className="w-4 h-4 text-[#00E599]" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gray-400">
                            Member Since
                          </p>
                          <p className="text-xs font-bold text-white">
                            {selectedCustomer.memberSince}
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#101814] border border-[#1B2B23] rounded-xl p-3.5 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#00E599]/10 flex items-center justify-center shrink-0">
                          <Clock className="w-4 h-4 text-[#00E599]" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gray-400">
                            Last Visit
                          </p>
                          <p className="text-xs font-bold text-white">
                            {selectedCustomer.lastVisit}
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#101814] border border-[#1B2B23] rounded-xl p-3.5 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#00E599]/10 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-[#00E599]" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gray-400">
                            Total Visits
                          </p>
                          <p className="text-xs font-bold text-white">
                            {selectedCustomer.totalVisits} visits
                          </p>
                        </div>
                      </div>

                      <div className="bg-[#101814] border border-[#1B2B23] rounded-xl p-3.5 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#00E599]/10 flex items-center justify-center shrink-0">
                          <DollarSign className="w-4 h-4 text-[#00E599]" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-gray-400">
                            Avg Spend
                          </p>
                          <p className="text-xs font-bold text-white">
                            $
                            {Math.round(
                              selectedCustomer.totalSpent /
                                Math.max(1, selectedCustomer.totalVisits),
                            ).toLocaleString()}
                            /visit
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Spending Breakdown Section */}
                  <div className="bg-[#101814] border border-[#1B2B23] rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-white">
                        Spending Breakdown
                      </h3>
                      <span className="text-xs font-bold text-[#00E599]">
                        ${selectedCustomer.totalSpent.toLocaleString()} total
                      </span>
                    </div>

                    {[
                      {
                        label: "Rooms (Accommodation)",
                        value: selectedCustomer.spending.rooms,
                        color: "bg-[#00E599]",
                      },
                      {
                        label: "F&B (Restaurant)",
                        value: selectedCustomer.spending.fb,
                        color: "bg-amber-400",
                      },
                      {
                        label: "Spa & Wellness",
                        value: selectedCustomer.spending.spa,
                        color: "bg-purple-400",
                      },
                      {
                        label: "Bar & Lounge",
                        value: selectedCustomer.spending.bar,
                        color: "bg-cyan-400",
                      },
                    ].map((row) => {
                      const total = Math.max(1, selectedCustomer.totalSpent);
                      const pct = Math.min(
                        100,
                        Math.round((row.value / total) * 100),
                      );
                      return (
                        <div
                          key={row.label}
                          className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-300">{row.label}</span>
                            <span className="text-white font-semibold">
                              ${row.value.toLocaleString()}{" "}
                              <span className="text-gray-400 font-normal">
                                ({pct}%)
                              </span>
                            </span>
                          </div>
                          <div className="h-2 bg-[#1A2620] rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${row.color}`}
                              style={{
                                width: `${row.value > 0 ? Math.max(4, pct) : 0}%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {detailTab === "orders" && (
                <div className="space-y-3">
                  {selectedCustomer.orders.length === 0 ? (
                    <div className="bg-[#101814] border border-[#1B2B23] rounded-xl p-8 text-center text-xs text-gray-400">
                      No restaurant orders recorded yet.
                    </div>
                  ) : (
                    selectedCustomer.orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="bg-[#101814] border border-[#1B2B23] rounded-xl p-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-bold text-white">
                            {ord.id} ·{" "}
                            <span className="text-gray-400 font-normal">
                              {ord.date}
                            </span>
                          </p>
                          <p className="text-xs text-gray-300 mt-1">
                            {ord.items}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-[#00E599]">
                            ${ord.total}
                          </p>
                          <span className="text-[10px] text-gray-400">
                            {ord.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {detailTab === "bookings" && (
                <div className="space-y-3">
                  {selectedCustomer.bookings.length === 0 ? (
                    <div className="bg-[#101814] border border-[#1B2B23] rounded-xl p-8 text-center text-xs text-gray-400">
                      No room or table bookings recorded yet.
                    </div>
                  ) : (
                    selectedCustomer.bookings.map((bk) => (
                      <div
                        key={bk.id}
                        className="bg-[#101814] border border-[#1B2B23] rounded-xl p-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-bold text-white">
                            {bk.id} · {bk.resource}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {bk.dates}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-[#00E599]">
                            ${bk.amount}
                          </p>
                          <span className="text-[10px] text-gray-400">
                            {bk.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Footer Action Bar */}
            <div className="px-6 py-4 border-t border-[#172720] bg-[#0B110E] flex items-center gap-3">
              <button
                type="button"
                onClick={closeCustomerModal}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-gray-300 bg-[#131C18] hover:bg-[#1B2822] border border-[#22332B] transition-colors">
                Close
              </button>

              <button
                type="button"
                onClick={handleRemoveCustomer}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 flex items-center gap-1.5 transition-colors">
                <UserMinus className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDetailTab("profile");
                  setIsEditingProfile((prev) => !prev);
                }}
                className="flex-1 py-2.5 px-5 rounded-xl text-xs font-bold text-black bg-[#00E599] hover:bg-[#00C882] flex items-center justify-center gap-2 transition-colors">
                <Pencil className="w-3.5 h-3.5" />
                <span>
                  {isEditingProfile ? "Editing Profile" : "Edit Profile"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setIsAddModalOpen(false)}>
          <div
            className="w-full max-w-lg bg-[#0F1412] border border-[#1E2A25] rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1A2420]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#00E599]/15 border border-[#00E599]/30 flex items-center justify-center">
                  <UserPlus className="w-4 h-4 text-[#00E599]" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">
                    Add New Customer
                  </h2>
                  <p className="text-[11px] text-gray-400">
                    Create a guest profile & assign loyalty tier
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#1B2420] transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleAddCustomer}
              className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. Sophea Chann"
                  className="w-full bg-[#141B18] border border-[#23302A] focus:border-[#00E599] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+855 12 345 678"
                    className="w-full bg-[#141B18] border border-[#23302A] focus:border-[#00E599] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="guest@example.com"
                    className="w-full bg-[#141B18] border border-[#23302A] focus:border-[#00E599] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Loyalty Tier
                  </label>
                  <select
                    value={formData.tier}
                    onChange={(e) =>
                      setFormData({ ...formData, tier: e.target.value })
                    }
                    className="w-full bg-[#141B18] border border-[#23302A] focus:border-[#00E599] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none">
                    <option value="Platinum">Platinum</option>
                    <option value="Gold">Gold</option>
                    <option value="Silver">Silver</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full bg-[#141B18] border border-[#23302A] focus:border-[#00E599] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Initial Spend ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.initialSpend}
                    onChange={(e) =>
                      setFormData({ ...formData, initialSpend: e.target.value })
                    }
                    placeholder="0"
                    className="w-full bg-[#141B18] border border-[#23302A] focus:border-[#00E599] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">
                    Total Visits
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.initialVisits}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        initialVisits: e.target.value,
                      })
                    }
                    className="w-full bg-[#141B18] border border-[#23302A] focus:border-[#00E599] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#1A2420]">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-300 bg-[#1B2420] hover:bg-[#23302A] transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-black bg-[#00E599] hover:bg-[#00C882] transition-colors">
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
