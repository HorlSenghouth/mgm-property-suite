import React, { useMemo, useState } from "react";

const INITIAL_STAFF = [
  {
    id: 1,
    name: "Kin Rothana",
    initials: "KR",
    role: "General Manager",
    department: "Management",
    status: "Active",
    checkIn: "08:00",
    rating: 5,
    baseSalary: 3200,
    paid: false,
  },
  {
    id: 2,
    name: "Dara Chheang",
    initials: "DC",
    role: "Head Chef",
    department: "Kitchen",
    status: "Active",
    checkIn: "07:30",
    rating: 4,
    baseSalary: 2100,
    paid: false,
  },
  {
    id: 3,
    name: "Sophea Mao",
    initials: "SM",
    role: "Receptionist",
    department: "Front Desk",
    status: "Active",
    checkIn: "08:00",
    rating: 4,
    baseSalary: 950,
    paid: false,
  },
  {
    id: 4,
    name: "Mony Vann",
    initials: "MV",
    role: "Waiter",
    department: "Restaurant",
    status: "Active",
    checkIn: "10:00",
    rating: 4,
    baseSalary: 750,
    paid: false,
  },
  {
    id: 5,
    name: "Lina Chhun",
    initials: "LC",
    role: "Housekeeper",
    department: "Housekeeping",
    status: "Leave",
    checkIn: "—",
    rating: 4,
    baseSalary: 680,
    paid: false,
  },
  {
    id: 6,
    name: "Rithy Keo",
    initials: "RK",
    role: "Bartender",
    department: "Bar",
    status: "Active",
    checkIn: "14:00",
    rating: 4,
    baseSalary: 820,
    paid: false,
  },
  {
    id: 7,
    name: "Chanthy Ros",
    initials: "CR",
    role: "Security Guard",
    department: "Security",
    status: "Active",
    checkIn: "06:00",
    rating: 4,
    baseSalary: 700,
    paid: false,
  },
  {
    id: 8,
    name: "Vanna Seng",
    initials: "VS",
    role: "Accountant",
    department: "Finance",
    status: "Active",
    checkIn: "08:30",
    rating: 5,
    baseSalary: 1350,
    paid: false,
  },
];

const SERVICE_CHARGE_RATE = 0.1;

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

function getCurrentTimeHHMM() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes()
  ).padStart(2, "0")}`;
}

function getBonus(salary) {
  return Math.round(Number(salary || 0) * SERVICE_CHARGE_RATE);
}

function formatMoney(value, withComma = true) {
  const num = Number(value || 0);
  return withComma ? `$${num.toLocaleString()}` : `$${num}`;
}

function getPayPeriodLabel() {
  return new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function StarRating({ rating, onChange }) {
  return (
    <div className="sp-stars" role="group" aria-label={`Rating ${rating} of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`sp-star-btn ${star <= rating ? "is-filled" : ""}`}
          onClick={(e) => {
            if (!onChange) return;
            e.stopPropagation();
            onChange(star);
          }}
          disabled={!onChange}
          aria-label={`Set rating to ${star}`}
          title={onChange ? `Set rating to ${star}` : `${rating}/5`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

const EMPTY_FORM = {
  name: "",
  role: "",
  department: "",
  status: "Active",
  checkIn: "08:00",
  baseSalary: "",
  rating: 4,
};

export function StaffPayrollView({ initialStaff = INITIAL_STAFF } = {}) {
  const [staff, setStaff] = useState(initialStaff);
  const [activeTab, setActiveTab] = useState("roster"); // "roster" | "payroll"
  const [statusFilter, setStatusFilter] = useState("All"); // "All" | "Active" | "Leave"
  const [selectedIds, setSelectedIds] = useState([]);

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [activeStaffId, setActiveStaffId] = useState(null);
  const [slipStaffId, setSlipStaffId] = useState(null);

  // Toast feedback
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__spToastTimer);
    window.__spToastTimer = window.setTimeout(() => setToast(""), 2600);
  };

  const totals = useMemo(() => {
    const totalStaff = staff.length;
    const onDuty = staff.filter((m) => m.status === "Active").length;
    const onLeave = staff.filter((m) => m.status === "Leave").length;
    const monthlyPayroll = staff.reduce(
      (sum, m) => sum + Number(m.baseSalary || 0),
      0
    );
    return { totalStaff, onDuty, onLeave, monthlyPayroll };
  }, [staff]);

  const filteredStaff = useMemo(() => {
    if (statusFilter === "All") return staff;
    return staff.filter((m) => m.status === statusFilter);
  }, [staff, statusFilter]);

  const activeStaff = useMemo(
    () => staff.find((m) => m.id === activeStaffId) || null,
    [staff, activeStaffId]
  );

  const slipStaff = useMemo(
    () => staff.find((m) => m.id === slipStaffId) || null,
    [staff, slipStaffId]
  );

  const allFilteredSelected =
    filteredStaff.length > 0 &&
    filteredStaff.every((m) => selectedIds.includes(m.id));

  const selectedNetTotal = useMemo(() => {
    return staff
      .filter((m) => selectedIds.includes(m.id))
      .reduce((sum, m) => sum + m.baseSalary + getBonus(m.baseSalary), 0);
  }, [staff, selectedIds]);

  const toggleStatus = (id) => {
    const member = staff.find((m) => m.id === id);
    if (!member) return;
    const nextStatus = member.status === "Active" ? "Leave" : "Active";
    const nextCheckIn =
      nextStatus === "Active"
        ? member.checkIn === "—"
          ? getCurrentTimeHHMM()
          : member.checkIn
        : "—";

    setStaff((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: nextStatus, checkIn: nextCheckIn } : m
      )
    );
    showToast(`${member.name} marked as ${nextStatus}`);
  };

  const updateRating = (id, rating) => {
    setStaff((prev) =>
      prev.map((m) => (m.id === id ? { ...m, rating } : m))
    );
  };

  const togglePaid = (id) => {
    const member = staff.find((m) => m.id === id);
    if (!member) return;
    const nextPaid = !member.paid;

    setStaff((prev) =>
      prev.map((m) => (m.id === id ? { ...m, paid: nextPaid } : m))
    );
    showToast(
      nextPaid
        ? `Marked ${member.name} as Paid`
        : `Unmarked ${member.name} as Paid`
    );
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      const visibleIds = new Set(filteredStaff.map((m) => m.id));
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.has(id)));
    } else {
      const merged = new Set([
        ...selectedIds,
        ...filteredStaff.map((m) => m.id),
      ]);
      setSelectedIds(Array.from(merged));
    }
  };

  const bulkSetPaid = (paidValue) => {
    if (selectedIds.length === 0) return;
    const idSet = new Set(selectedIds);
    setStaff((prev) =>
      prev.map((m) => (idSet.has(m.id) ? { ...m, paid: paidValue } : m))
    );
    showToast(
      `${selectedIds.length} staff marked as ${paidValue ? "Paid" : "Unpaid"}`
    );
    setSelectedIds([]);
  };

  const handleOpenAdd = () => {
    setForm({ ...EMPTY_FORM, checkIn: getCurrentTimeHHMM() });
    setFormError("");
    setIsAddOpen(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const role = form.role.trim();
    const department = form.department.trim();
    const salary = Number(form.baseSalary);

    if (!name || !role || !department) {
      setFormError("Please fill in name, role, and department.");
      return;
    }
    if (!Number.isFinite(salary) || salary <= 0) {
      setFormError("Please enter a valid base salary.");
      return;
    }

    const newMember = {
      id: Date.now(),
      name,
      initials: getInitials(name),
      role,
      department,
      status: form.status,
      checkIn: form.status === "Active" ? form.checkIn || getCurrentTimeHHMM() : "—",
      rating: Number(form.rating) || 4,
      baseSalary: Math.round(salary),
      paid: false,
    };

    setStaff((prev) => [...prev, newMember]);
    setIsAddOpen(false);
    setForm(EMPTY_FORM);
    setFormError("");
    showToast(`Added ${newMember.name}`);
  };

  const handleRemoveStaff = (id) => {
    const member = staff.find((m) => m.id === id);
    if (!member) return;
    setStaff((prev) => prev.filter((m) => m.id !== id));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    if (activeStaffId === id) setActiveStaffId(null);
    if (slipStaffId === id) setSlipStaffId(null);
    showToast(`Removed ${member.name}`);
  };

  const handleCheckInNow = (id) => {
    const time = getCurrentTimeHHMM();
    setStaff((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: "Active", checkIn: time } : m
      )
    );
    showToast(`Checked in at ${time}`);
  };

  return (
    <div className="sp-root">
      <style>{styles}</style>

      {/* Header */}
      <div className="sp-header">
        <div>
          <h1 className="sp-title">Staff &amp; Payroll</h1>
          <p className="sp-subtitle">
            Team roster, attendance &amp; compensation
          </p>
        </div>

        <div className="sp-header-actions">
          <div className="sp-tabs" role="tablist" aria-label="View switch">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "roster"}
              className={`sp-tab-btn ${activeTab === "roster" ? "is-active" : ""}`}
              onClick={() => setActiveTab("roster")}
            >
              Team Roster
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "payroll"}
              className={`sp-tab-btn ${activeTab === "payroll" ? "is-active" : ""}`}
              onClick={() => setActiveTab("payroll")}
            >
              Payroll
            </button>
          </div>

          <button
            type="button"
            className="sp-add-btn"
            onClick={handleOpenAdd}
          >
            + Add Staff
          </button>
        </div>
      </div>

      {/* KPI Cards (clickable to filter / navigate) */}
      <div className="sp-kpi-grid">
        <button
          type="button"
          className={`sp-kpi-card ${statusFilter === "All" ? "is-selected" : ""}`}
          onClick={() => setStatusFilter("All")}
        >
          <span className="sp-kpi-label">Total Staff</span>
          <span className="sp-kpi-value">{totals.totalStaff}</span>
        </button>

        <button
          type="button"
          className={`sp-kpi-card ${statusFilter === "Active" ? "is-selected" : ""}`}
          onClick={() => setStatusFilter("Active")}
        >
          <span className="sp-kpi-label">On Duty</span>
          <span className="sp-kpi-value sp-green">{totals.onDuty}</span>
        </button>

        <button
          type="button"
          className={`sp-kpi-card ${statusFilter === "Leave" ? "is-selected" : ""}`}
          onClick={() => setStatusFilter("Leave")}
        >
          <span className="sp-kpi-label">On Leave</span>
          <span className="sp-kpi-value sp-amber">{totals.onLeave}</span>
        </button>

        <button
          type="button"
          className="sp-kpi-card"
          onClick={() => setActiveTab("payroll")}
        >
          <span className="sp-kpi-label">Monthly Payroll</span>
          <span className="sp-kpi-value sp-green">
            {formatMoney(totals.monthlyPayroll)}
          </span>
        </button>
      </div>

      {/* Active filter hint */}
      {statusFilter !== "All" && (
        <div className="sp-filter-bar">
          <span>
            Showing <strong>{filteredStaff.length}</strong> staff with status{" "}
            <strong>{statusFilter}</strong>
          </span>
          <button
            type="button"
            className="sp-link-btn"
            onClick={() => setStatusFilter("All")}
          >
            Show All
          </button>
        </div>
      )}

      {/* Team Roster View */}
      {activeTab === "roster" && (
        <div className="sp-roster-grid">
          {filteredStaff.map((member) => (
            <div
              key={member.id}
              className="sp-staff-card"
              role="button"
              tabIndex={0}
              onClick={() => setActiveStaffId(member.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveStaffId(member.id);
                }
              }}
            >
              <div className="sp-card-left">
                <div className="sp-avatar">{member.initials}</div>
                <div className="sp-staff-info">
                  <div className="sp-staff-name">{member.name}</div>
                  <div className="sp-staff-role">
                    {member.role} · {member.department}
                  </div>
                  <StarRating
                    rating={member.rating}
                    onChange={(r) => updateRating(member.id, r)}
                  />
                </div>
              </div>

              <div className="sp-card-right">
                <button
                  type="button"
                  className={`sp-badge ${
                    member.status === "Active" ? "is-active" : "is-leave"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStatus(member.id);
                  }}
                  title="Click to toggle Active / Leave"
                >
                  {member.status}
                </button>
                <div className="sp-checkin">In: {member.checkIn}</div>
                <div className="sp-salary">{formatMoney(member.baseSalary)}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Payroll View */}
      {activeTab === "payroll" && (
        <>
          {selectedIds.length > 0 && (
            <div className="sp-bulk-bar">
              <span>
                <strong>{selectedIds.length}</strong> selected · Net Total:{" "}
                <strong className="sp-green">
                  {formatMoney(selectedNetTotal)}
                </strong>
              </span>
              <div className="sp-bulk-actions">
                <button
                  type="button"
                  className="sp-btn-primary-sm"
                  onClick={() => bulkSetPaid(true)}
                >
                  ✓ Mark Checked Paid
                </button>
                <button
                  type="button"
                  className="sp-btn-ghost-sm"
                  onClick={() => bulkSetPaid(false)}
                >
                  Unmark Paid
                </button>
                <button
                  type="button"
                  className="sp-btn-ghost-sm"
                  onClick={() => setSelectedIds([])}
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th className="sp-col-check">
                    <input
                      type="checkbox"
                      className="sp-checkbox"
                      checked={allFilteredSelected}
                      onChange={toggleSelectAll}
                      aria-label="Select all visible employees"
                    />
                  </th>
                  <th>EMPLOYEE</th>
                  <th>DEPARTMENT / ROLE</th>
                  <th>STATUS</th>
                  <th>BASE SALARY</th>
                  <th>SERVICE CHARGE BONUS</th>
                  <th>NET PAYABLE</th>
                  <th>PAID</th>
                  <th className="sp-text-right">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredStaff.map((member) => {
                  const bonus = getBonus(member.baseSalary);
                  const net = member.baseSalary + bonus;
                  const isChecked = selectedIds.includes(member.id);

                  return (
                    <tr
                      key={member.id}
                      className={isChecked ? "is-checked" : ""}
                    >
                      <td className="sp-col-check">
                        <input
                          type="checkbox"
                          className="sp-checkbox"
                          checked={isChecked}
                          onChange={() => toggleSelectOne(member.id)}
                          aria-label={`Select ${member.name}`}
                        />
                      </td>
                      <td className="sp-emp-name">{member.name}</td>
                      <td className="sp-emp-role">
                        {member.role} · {member.department}
                      </td>
                      <td>
                        <button
                          type="button"
                          className={`sp-badge ${
                            member.status === "Active" ? "is-active" : "is-leave"
                          }`}
                          onClick={() => toggleStatus(member.id)}
                          title="Click to toggle status"
                        >
                          {member.status}
                        </button>
                      </td>
                      <td className="sp-num">
                        {formatMoney(member.baseSalary, false)}
                      </td>
                      <td className="sp-num sp-green">
                        +{formatMoney(bonus, false)}
                      </td>
                      <td className="sp-num sp-green sp-bold">
                        {formatMoney(net, false)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className={`sp-paid-btn ${
                            member.paid ? "is-paid" : ""
                          }`}
                          onClick={() => togglePaid(member.id)}
                        >
                          {member.paid ? "✓ Paid" : "Unpaid"}
                        </button>
                      </td>
                      <td className="sp-text-right">
                        <button
                          type="button"
                          className="sp-slip-btn"
                          onClick={() => setSlipStaffId(member.id)}
                        >
                          Generate Slip
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Add Staff Modal */}
      {isAddOpen && (
        <div
          className="sp-modal-backdrop"
          onClick={() => setIsAddOpen(false)}
        >
          <div className="sp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sp-modal-header">
              <h2>Add New Staff</h2>
              <button
                type="button"
                className="sp-close-btn"
                onClick={() => setIsAddOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="sp-form">
              <label className="sp-field">
                <span>Full Name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Sokha Lim"
                />
              </label>

              <div className="sp-form-row">
                <label className="sp-field">
                  <span>Role</span>
                  <input
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="e.g. Receptionist"
                  />
                </label>

                <label className="sp-field">
                  <span>Department</span>
                  <input
                    type="text"
                    value={form.department}
                    onChange={(e) =>
                      setForm({ ...form, department: e.target.value })
                    }
                    placeholder="e.g. Front Desk"
                  />
                </label>
              </div>

              <div className="sp-form-row">
                <label className="sp-field">
                  <span>Status</span>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option value="Active">Active</option>
                    <option value="Leave">Leave</option>
                  </select>
                </label>

                <label className="sp-field">
                  <span>Check-in Time</span>
                  <input
                    type="time"
                    value={form.checkIn}
                    disabled={form.status === "Leave"}
                    onChange={(e) =>
                      setForm({ ...form, checkIn: e.target.value })
                    }
                  />
                </label>
              </div>

              <div className="sp-form-row">
                <label className="sp-field">
                  <span>Base Salary ($)</span>
                  <input
                    type="number"
                    min="1"
                    value={form.baseSalary}
                    onChange={(e) =>
                      setForm({ ...form, baseSalary: e.target.value })
                    }
                    placeholder="e.g. 900"
                  />
                </label>

                <label className="sp-field">
                  <span>Rating</span>
                  <select
                    value={form.rating}
                    onChange={(e) =>
                      setForm({ ...form, rating: Number(e.target.value) })
                    }
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {formError && <div className="sp-error">{formError}</div>}

              <div className="sp-modal-actions">
                <button
                  type="button"
                  className="sp-btn-ghost"
                  onClick={() => setIsAddOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="sp-add-btn">
                  Save Staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Staff Detail Modal (from clicking a roster card) */}
      {activeStaff && (
        <div
          className="sp-modal-backdrop"
          onClick={() => setActiveStaffId(null)}
        >
          <div className="sp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sp-modal-header">
              <div className="sp-detail-head">
                <div className="sp-avatar sp-avatar-lg">
                  {activeStaff.initials}
                </div>
                <div>
                  <h2>{activeStaff.name}</h2>
                  <p className="sp-subtitle">
                    {activeStaff.role} · {activeStaff.department}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="sp-close-btn"
                onClick={() => setActiveStaffId(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="sp-detail-grid">
              <div className="sp-detail-item">
                <span>Status</span>
                <button
                  type="button"
                  className={`sp-badge ${
                    activeStaff.status === "Active" ? "is-active" : "is-leave"
                  }`}
                  onClick={() => toggleStatus(activeStaff.id)}
                >
                  {activeStaff.status}
                </button>
              </div>
              <div className="sp-detail-item">
                <span>Check-in</span>
                <strong>{activeStaff.checkIn}</strong>
              </div>
              <div className="sp-detail-item">
                <span>Base Salary</span>
                <strong className="sp-green">
                  {formatMoney(activeStaff.baseSalary)}
                </strong>
              </div>
              <div className="sp-detail-item">
                <span>Net Payable (+10%)</span>
                <strong className="sp-green">
                  {formatMoney(
                    activeStaff.baseSalary + getBonus(activeStaff.baseSalary)
                  )}
                </strong>
              </div>
            </div>

            <div className="sp-detail-rating">
              <span>Performance Rating (click star to update)</span>
              <StarRating
                rating={activeStaff.rating}
                onChange={(r) => updateRating(activeStaff.id, r)}
              />
            </div>

            <div className="sp-modal-actions sp-wrap-actions">
              <button
                type="button"
                className="sp-btn-ghost"
                onClick={() => handleCheckInNow(activeStaff.id)}
              >
                Check In Now
              </button>
              <button
                type="button"
                className="sp-btn-ghost"
                onClick={() => {
                  setActiveStaffId(null);
                  setSlipStaffId(activeStaff.id);
                }}
              >
                View Payslip
              </button>
              <button
                type="button"
                className="sp-btn-danger"
                onClick={() => handleRemoveStaff(activeStaff.id)}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payslip Modal (from clicking Generate Slip) */}
      {slipStaff && (
        <div
          className="sp-modal-backdrop"
          onClick={() => setSlipStaffId(null)}
        >
          <div
            className="sp-modal sp-slip-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sp-modal-header">
              <div>
                <h2>MGM Property Suite</h2>
                <p className="sp-subtitle">Payslip · {getPayPeriodLabel()}</p>
              </div>
              <button
                type="button"
                className="sp-close-btn"
                onClick={() => setSlipStaffId(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="sp-slip-box">
              <div className="sp-slip-row">
                <span>Employee</span>
                <strong>{slipStaff.name}</strong>
              </div>
              <div className="sp-slip-row">
                <span>Role / Department</span>
                <strong>
                  {slipStaff.role} · {slipStaff.department}
                </strong>
              </div>
              <div className="sp-slip-row">
                <span>Status</span>
                <span
                  className={`sp-badge ${
                    slipStaff.status === "Active" ? "is-active" : "is-leave"
                  }`}
                >
                  {slipStaff.status}
                </span>
              </div>

              <hr className="sp-divider" />

              <div className="sp-slip-row">
                <span>Base Salary</span>
                <span>{formatMoney(slipStaff.baseSalary)}</span>
              </div>
              <div className="sp-slip-row">
                <span>Service Charge Bonus (10%)</span>
                <span className="sp-green">
                  +{formatMoney(getBonus(slipStaff.baseSalary))}
                </span>
              </div>

              <hr className="sp-divider" />

              <div className="sp-slip-row sp-slip-total">
                <span>Net Payable</span>
                <span className="sp-green">
                  {formatMoney(
                    slipStaff.baseSalary + getBonus(slipStaff.baseSalary)
                  )}
                </span>
              </div>
            </div>

            <div className="sp-modal-actions">
              <button
                type="button"
                className="sp-btn-ghost"
                onClick={() => togglePaid(slipStaff.id)}
              >
                {slipStaff.paid ? "✓ Marked as Paid" : "Mark as Paid"}
              </button>
              <button
                type="button"
                className="sp-add-btn"
                onClick={() => window.print()}
              >
                Print Slip
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="sp-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

export default StaffPayrollView;

const styles = `
  .sp-root {
    min-height: 100%;
    padding: 24px 28px;
    background: #070d0c;
    color: #eef5f2;
    font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    box-sizing: border-box;
  }

  .sp-root *, .sp-root *::before, .sp-root *::after {
    box-sizing: border-box;
  }

  .sp-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 24px;
  }

  .sp-title {
    margin: 0;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #f4fbf8;
  }

  .sp-subtitle {
    margin: 4px 0 0;
    font-size: 13px;
    color: #8fa39b;
  }

  .sp-header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .sp-tabs {
    display: inline-flex;
    align-items: center;
    padding: 4px;
    border-radius: 999px;
    background: #101916;
    border: 1px solid #1c2c27;
  }

  .sp-tab-btn {
    border: none;
    background: transparent;
    color: #9cb0a8;
    font-size: 13px;
    font-weight: 600;
    padding: 8px 18px;
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .sp-tab-btn:hover {
    color: #e6f5ee;
  }

  .sp-tab-btn.is-active {
    background: #10e887;
    color: #04190f;
  }

  .sp-add-btn {
    border: none;
    background: #10e887;
    color: #04190f;
    font-size: 13px;
    font-weight: 700;
    padding: 11px 20px;
    border-radius: 999px;
    cursor: pointer;
    transition: filter 0.15s ease, transform 0.1s ease;
  }

  .sp-add-btn:hover {
    filter: brightness(1.08);
  }

  .sp-add-btn:active {
    transform: translateY(1px);
  }

  .sp-kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 20px;
  }

  @media (max-width: 960px) {
    .sp-kpi-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .sp-kpi-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 20px 22px;
    border-radius: 16px;
    background: #0f1715;
    border: 1px solid #1e2d28;
    color: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .sp-kpi-card:hover {
    border-color: #2f5446;
    background: #121c19;
  }

  .sp-kpi-card.is-selected {
    border-color: rgba(16, 232, 135, 0.5);
  }

  .sp-kpi-label {
    font-size: 13px;
    color: #8fa39b;
  }

  .sp-kpi-value {
    font-size: 28px;
    font-weight: 700;
    color: #f4fbf8;
    line-height: 1.1;
  }

  .sp-green {
    color: #10e887;
  }

  .sp-amber {
    color: #f59e0b;
  }

  .sp-bold {
    font-weight: 700;
  }

  .sp-filter-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    margin-bottom: 14px;
    border-radius: 10px;
    background: #101916;
    border: 1px solid #1e2d28;
    font-size: 13px;
    color: #b7cbc3;
  }

  .sp-link-btn {
    border: none;
    background: transparent;
    color: #10e887;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    padding: 0;
  }

  .sp-roster-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  @media (max-width: 900px) {
    .sp-roster-grid {
      grid-template-columns: 1fr;
    }
  }

  .sp-staff-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 16px 20px;
    border-radius: 14px;
    background: #0f1715;
    border: 1px solid #1e2d28;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .sp-staff-card:hover {
    border-color: #2f5446;
    background: #121c19;
  }

  .sp-card-left {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
  }

  .sp-avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #102a21;
    border: 1px solid #1f5c45;
    color: #10e887;
    font-size: 14px;
    font-weight: 700;
  }

  .sp-avatar-lg {
    width: 50px;
    height: 50px;
    font-size: 16px;
  }

  .sp-staff-info {
    min-width: 0;
  }

  .sp-staff-name {
    font-size: 15px;
    font-weight: 700;
    color: #f4fbf8;
  }

  .sp-staff-role {
    font-size: 12.5px;
    color: #8fa39b;
    margin-top: 2px;
  }

  .sp-stars {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-top: 6px;
  }

  .sp-star-btn {
    border: none;
    background: transparent;
    padding: 0 1px;
    font-size: 14px;
    line-height: 1;
    color: #364741;
    cursor: pointer;
    transition: transform 0.1s ease, color 0.1s ease;
  }

  .sp-star-btn.is-filled {
    color: #f5b935;
  }

  .sp-star-btn:hover:not(:disabled) {
    transform: scale(1.2);
  }

  .sp-card-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    flex-shrink: 0;
  }

  .sp-badge {
    border: none;
    border-radius: 999px;
    padding: 4px 12px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: filter 0.15s ease;
  }

  .sp-badge:hover {
    filter: brightness(1.15);
  }

  .sp-badge.is-active {
    background: rgba(16, 232, 135, 0.14);
    color: #10e887;
  }

  .sp-badge.is-leave {
    background: rgba(245, 158, 11, 0.16);
    color: #f59e0b;
  }

  .sp-checkin {
    font-size: 12.5px;
    color: #8fa39b;
  }

  .sp-salary {
    font-size: 14px;
    font-weight: 700;
    color: #10e887;
  }

  .sp-bulk-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    padding: 12px 16px;
    margin-bottom: 12px;
    border-radius: 12px;
    background: #10241d;
    border: 1px solid #1f5c45;
    font-size: 13px;
  }

  .sp-bulk-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .sp-table-wrap {
    width: 100%;
    overflow-x: auto;
    border-radius: 16px;
    background: #0f1715;
    border: 1px solid #1e2d28;
  }

  .sp-table {
    width: 100%;
    border-collapse: collapse;
    min-width: 820px;
  }

  .sp-table th {
    padding: 15px 18px;
    text-align: left;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.05em;
    color: #7f948c;
    border-bottom: 1px solid #1e2d28;
  }

  .sp-table td {
    padding: 15px 18px;
    font-size: 13.5px;
    border-bottom: 1px solid #17231f;
  }

  .sp-table tbody tr:last-child td {
    border-bottom: none;
  }

  .sp-table tbody tr:hover {
    background: #121c19;
  }

  .sp-table tbody tr.is-checked {
    background: rgba(16, 232, 135, 0.05);
  }

  .sp-col-check {
    width: 44px;
    padding-right: 4px !important;
  }

  .sp-checkbox {
    width: 16px;
    height: 16px;
    accent-color: #10e887;
    cursor: pointer;
  }

  .sp-emp-name {
    font-weight: 600;
    color: #f4fbf8;
  }

  .sp-emp-role {
    color: #8fa39b;
  }

  .sp-num {
    font-variant-numeric: tabular-nums;
  }

  .sp-text-right {
    text-align: right !important;
  }

  .sp-paid-btn {
    border: 1px solid #263932;
    background: transparent;
    color: #96aba2;
    font-size: 12px;
    font-weight: 600;
    padding: 5px 11px;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .sp-paid-btn:hover {
    border-color: #3f6d5b;
    color: #e6f5ee;
  }

  .sp-paid-btn.is-paid {
    background: rgba(16, 232, 135, 0.16);
    border-color: rgba(16, 232, 135, 0.35);
    color: #10e887;
  }

  .sp-slip-btn {
    border: none;
    background: transparent;
    color: #10e887;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 8px;
    transition: background 0.15s ease;
  }

  .sp-slip-btn:hover {
    background: rgba(16, 232, 135, 0.12);
  }

  .sp-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: rgba(3, 8, 6, 0.72);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }

  .sp-modal {
    width: 100%;
    max-width: 480px;
    border-radius: 18px;
    background: #0f1715;
    border: 1px solid #233831;
    padding: 22px 24px;
    color: #f4fbf8;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  }

  .sp-modal-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
  }

  .sp-modal-header h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
  }

  .sp-close-btn {
    border: none;
    background: #172420;
    color: #b7cbc3;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
  }

  .sp-close-btn:hover {
    color: #ffffff;
    background: #22352f;
  }

  .sp-form {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .sp-form-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .sp-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12.5px;
    color: #9cb0a8;
  }

  .sp-field input,
  .sp-field select {
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid #22352f;
    background: #09100e;
    color: #f4fbf8;
    font-size: 13.5px;
    outline: none;
  }

  .sp-field input:focus,
  .sp-field select:focus {
    border-color: #10e887;
  }

  .sp-error {
    font-size: 12.5px;
    color: #f87171;
  }

  .sp-modal-actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 18px;
  }

  .sp-wrap-actions {
    flex-wrap: wrap;
    justify-content: space-between;
  }

  .sp-btn-ghost {
    border: 1px solid #263932;
    background: #131e1b;
    color: #e2f0ea;
    font-size: 13px;
    font-weight: 600;
    padding: 10px 16px;
    border-radius: 999px;
    cursor: pointer;
  }

  .sp-btn-ghost:hover {
    background: #1a2924;
  }

  .sp-btn-primary-sm {
    border: none;
    background: #10e887;
    color: #04190f;
    font-size: 12px;
    font-weight: 700;
    padding: 7px 12px;
    border-radius: 999px;
    cursor: pointer;
  }

  .sp-btn-ghost-sm {
    border: 1px solid #2c463c;
    background: transparent;
    color: #d7e8e1;
    font-size: 12px;
    font-weight: 600;
    padding: 6px 12px;
    border-radius: 999px;
    cursor: pointer;
  }

  .sp-btn-danger {
    border: 1px solid rgba(248, 113, 113, 0.35);
    background: rgba(248, 113, 113, 0.1);
    color: #f87171;
    font-size: 13px;
    font-weight: 600;
    padding: 10px 16px;
    border-radius: 999px;
    cursor: pointer;
  }

  .sp-btn-danger:hover {
    background: rgba(248, 113, 113, 0.2);
  }

  .sp-detail-head {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .sp-detail-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .sp-detail-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    padding: 12px 14px;
    border-radius: 12px;
    background: #0a1210;
    border: 1px solid #1b2b25;
    font-size: 12px;
    color: #8fa39b;
  }

  .sp-detail-item strong {
    font-size: 15px;
    color: #f4fbf8;
  }

  .sp-detail-rating {
    margin-top: 14px;
    padding: 12px 14px;
    border-radius: 12px;
    background: #0a1210;
    border: 1px solid #1b2b25;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12.5px;
    color: #8fa39b;
  }

  .sp-slip-box {
    padding: 16px;
    border-radius: 12px;
    background: #0a1210;
    border: 1px solid #1b2b25;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 13.5px;
  }

  .sp-slip-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    color: #9cb0a8;
  }

  .sp-slip-row strong {
    color: #f4fbf8;
  }

  .sp-slip-total {
    font-size: 16px;
    font-weight: 700;
    color: #f4fbf8;
  }

  .sp-divider {
    border: none;
    border-top: 1px solid #1d2d28;
    margin: 4px 0;
  }

  .sp-toast {
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 1100;
    padding: 11px 16px;
    border-radius: 10px;
    background: #102a21;
    border: 1px solid #10e887;
    color: #eefaf4;
    font-size: 13px;
    font-weight: 600;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
  }
`;
