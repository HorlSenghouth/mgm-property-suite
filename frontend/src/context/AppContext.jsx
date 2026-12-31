import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import api from "../services/api";
import {
  initialRooms,
  initialOrders,
  initialLogs,
  initialRecentReservations,
  initialTables,
  initialKitchenQueueCards,
  initialMenuItems,
  initialVoidLogs,
  initialExpenses,
  initialInventory,
  initialStaff,
  customerList,
  revenueAnalyticsData,
} from "../data/initialData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [rooms, setRooms] = useState(initialRooms);
  const [reservations, setReservations] = useState(initialRecentReservations);
  const [orders, setOrders] = useState(initialOrders);
  const [tables, setTables] = useState(initialTables);
  const [kitchenCards, setKitchenCards] = useState(initialKitchenQueueCards);
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const [voidLogs, setVoidLogs] = useState(initialVoidLogs);
  const [expenses, setExpenses] = useState(initialExpenses);
  const [inventory, setInventory] = useState(initialInventory);
  const [staff, setStaff] = useState(initialStaff);
  const [logs, setLogs] = useState(initialLogs);
  const [customers, setCustomers] = useState(customerList);

  // Backend Connectivity Status
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const [isLoadingBackend, setIsLoadingBackend] = useState(true);

  // Active Order Cart (for Restaurant Order Builder)
  const [cartItems, setCartItems] = useState([]);
  const [cartTable, setCartTable] = useState("");
  const [orderType, setOrderType] = useState("Table Dining"); // 'Table Dining' | 'Takeaway'

  // Navigation & Tabs
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [roomManagementTab, setRoomManagementTab] = useState("grid"); // 'grid' | 'logs'
  const [restaurantTab, setRestaurantTab] = useState("builder"); // 'builder' | 'tables' | 'kitchen' | 'menu' | 'void' | 'expense'

  // Modals
  const [isNewBookingOpen, setIsNewBookingOpen] = useState(false);
  const [isAddRoomOpen, setIsAddRoomOpen] = useState(false);
  const [isAddMenuItemOpen, setIsAddMenuItemOpen] = useState(false);
  const [isAddTableOpen, setIsAddTableOpen] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isAddInventoryOpen, setIsAddInventoryOpen] = useState(false);
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [payingTable, setPayingTable] = useState(null);
  const [voidingTable, setVoidingTable] = useState(null);
  const [selectedRoomDetail, setSelectedRoomDetail] = useState(null);
  const [selectedReservationDetail, setSelectedReservationDetail] =
    useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isBotConnected, setIsBotConnected] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [toasts, setToasts] = useState([]);

  // Toast notification helper
  const addToast = (title, message = "", type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync / Refresh with Laravel Backend
  const refreshBackendData = useCallback(async (showToast = false) => {
    try {
      const health = await api.checkHealth();
      if (health && health.status === "ok") {
        setIsBackendConnected(true);

        const [
          roomsRes,
          resRes,
          tablesRes,
          menuRes,
          ordersRes,
          kitchenRes,
          voidRes,
          invRes,
          staffRes,
          custRes,
          expRes,
          logsRes,
        ] = await Promise.allSettled([
          api.getRooms(),
          api.getReservations(),
          api.getTables(),
          api.getMenuItems(),
          api.getOrders(),
          api.getKitchenCards(),
          api.getVoidLogs(),
          api.getInventory(),
          api.getStaff(),
          api.getCustomers(),
          api.getExpenses(),
          api.getLogs(),
        ]);

        if (
          roomsRes.status === "fulfilled" &&
          Array.isArray(roomsRes.value) &&
          roomsRes.value.length
        )
          setRooms(roomsRes.value);
        if (
          resRes.status === "fulfilled" &&
          Array.isArray(resRes.value) &&
          resRes.value.length
        )
          setReservations(resRes.value);
        if (
          tablesRes.status === "fulfilled" &&
          Array.isArray(tablesRes.value) &&
          tablesRes.value.length
        )
          setTables(tablesRes.value);
        if (
          menuRes.status === "fulfilled" &&
          Array.isArray(menuRes.value) &&
          menuRes.value.length
        )
          setMenuItems(menuRes.value);
        if (
          ordersRes.status === "fulfilled" &&
          Array.isArray(ordersRes.value) &&
          ordersRes.value.length
        )
          setOrders(ordersRes.value);
        if (
          kitchenRes.status === "fulfilled" &&
          Array.isArray(kitchenRes.value)
        )
          setKitchenCards(kitchenRes.value);
        if (voidRes.status === "fulfilled" && Array.isArray(voidRes.value))
          setVoidLogs(voidRes.value);
        if (
          invRes.status === "fulfilled" &&
          Array.isArray(invRes.value) &&
          invRes.value.length
        )
          setInventory(invRes.value);
        if (
          staffRes.status === "fulfilled" &&
          Array.isArray(staffRes.value) &&
          staffRes.value.length
        )
          setStaff(staffRes.value);
        if (
          custRes.status === "fulfilled" &&
          Array.isArray(custRes.value) &&
          custRes.value.length
        )
          setCustomers(custRes.value);
        if (expRes.status === "fulfilled" && Array.isArray(expRes.value))
          setExpenses(expRes.value);
        if (
          logsRes.status === "fulfilled" &&
          Array.isArray(logsRes.value) &&
          logsRes.value.length
        )
          setLogs(logsRes.value);

        if (showToast) {
          addToast(
            "Laravel API Synced",
            "Live state fetched from Laravel database.",
            "success",
          );
        }
      }
    } catch (e) {
      console.info(
        "[MGM Property Suite] Backend offline or unreachable. Using local store.",
        e.message,
      );
      setIsBackendConnected(false);
    } finally {
      setIsLoadingBackend(false);
    }
  }, []);

  useEffect(() => {
    refreshBackendData();
  }, [refreshBackendData]);

  // KPI Calculations
  const roomCounts = useMemo(() => {
    const total = rooms.length;
    const available = rooms.filter((r) => r.status === "available").length;
    const occupied = rooms.filter((r) => r.status === "occupied").length;
    const reserved = rooms.filter((r) => r.status === "reserved").length;
    const cleaning = rooms.filter((r) => r.status === "cleaning").length;
    const maint = rooms.filter((r) => r.status === "maintenance").length;
    return { total, available, occupied, reserved, cleaning, maint };
  }, [rooms]);

  const dashboardMetrics = useMemo(() => {
    const totalRevenue =
      72400 +
      reservations
        .filter((r) => r.status === "Confirmed")
        .reduce((acc, r) => acc + (Number(r.paid) || 0), 0);
    const activeOrdersCount = kitchenCards.length;
    const readyOrdersCount = orders.filter((o) => o.status === "ready").length;
    const pendingPaymentsCount = reservations.filter(
      (r) => r.status !== "Confirmed",
    ).length;
    const occupancyPercentage = Math.round(
      (roomCounts.occupied / (roomCounts.total || 1)) * 100,
    );

    return {
      revenue: `$${totalRevenue.toLocaleString()}`,
      revenueGrowth: "+12.4% This month",
      occupied: `${roomCounts.occupied}/${roomCounts.total}`,
      occupancyPercentage: `${occupancyPercentage}% Occupancy`,
      activeOrders: activeOrdersCount,
      readyOrdersText: `${readyOrdersCount} ready Kitchen queue`,
      pendingPayments: pendingPaymentsCount,
      pendingAlert: "Action needed Reservations",
    };
  }, [rooms, orders, kitchenCards, reservations, roomCounts]);

  // Inventory Handlers
  const addInventoryItem = async (item) => {
    const newItem = {
      id: "INV-00" + (inventory.length + 1),
      ...item,
    };
    setInventory((prev) => [...prev, newItem]);
    addToast(
      "Item Added to Inventory",
      `${item.name} added to stock.`,
      "success",
    );
    setIsAddInventoryOpen(false);

    if (isBackendConnected) {
      try {
        await api.createInventoryItem({
          name: item.name,
          category: item.category,
          qty: Number(item.qty),
          min_stock: item.minStock || item.min_stock || "10 units",
          unit_cost: Number(item.unitCost || item.unit_cost || 10),
          max_cap: Number(item.maxCap || item.max_cap || 50),
        });
      } catch (err) {
        console.warn("Failed to sync inventory to backend:", err);
      }
    }
  };

  const deleteInventoryItem = async (id) => {
    setInventory((prev) => prev.filter((i) => i.id !== id));
    addToast("Item Deleted", "Item removed from inventory directory.", "info");

    if (isBackendConnected) {
      try {
        await api.deleteInventoryItem(id);
      } catch (err) {
        console.warn("Failed to delete inventory from backend:", err);
      }
    }
  };

  // Staff Handlers
  const addStaffMember = async (member) => {
    const newStaff = {
      id: "st-" + (staff.length + 1),
      ...member,
    };
    setStaff((prev) => [...prev, newStaff]);
    addToast(
      "Staff Member Added",
      `${member.name} registered into active roster.`,
      "success",
    );
    setIsAddStaffOpen(false);

    if (isBackendConnected) {
      try {
        await api.createStaff({
          name: member.name,
          role: member.role,
          salary: Number(member.salary || 1000),
          shift: member.shift || "In: 08:00",
          status: member.status || "Active",
          rating: member.rating || 5,
        });
      } catch (err) {
        console.warn("Failed to sync staff to backend:", err);
      }
    }
  };

  // Reservation Actions
  const confirmReservation = async (id) => {
    setReservations((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          return { ...r, status: "Confirmed", paid: r.total };
        }
        return r;
      }),
    );
    addToast(
      "Reservation Confirmed",
      "Payment completed and booking confirmed.",
      "success",
    );

    if (isBackendConnected) {
      try {
        await api.updateReservation(id, { status: "Confirmed" });
      } catch (err) {
        console.warn(
          "Failed to sync reservation confirmation to backend:",
          err,
        );
      }
    }
  };

  const cancelReservation = async (id) => {
    const target = reservations.find((r) => r.id === id);

    const remainingReservations = reservations.filter((r) => r.id !== id);
    setReservations(remainingReservations);

    if (target) {
      const resourceText = String(target.resource || "");

      if (target.resourceType === "room") {
        const stillBooked = remainingReservations.some(
          (r) =>
            r.resourceType === "room" &&
            ((target.roomId && r.roomId === target.roomId) ||
              r.resource === target.resource),
        );

        if (!stillBooked) {
          setRooms((prev) =>
            prev.map((room) => {
              const matchesRoom =
                (target.roomId && String(room.id) === String(target.roomId)) ||
                resourceText.endsWith(` ${room.number}`) ||
                resourceText === String(room.number);

              if (!matchesRoom) return room;
              return {
                ...room,
                status: "available",
                guest: null,
                phone: "",
                email: "",
                dates: "",
                checkIn: "",
                checkOut: "",
                deposit: 0,
                notes: "",
              };
            }),
          );
        }
      } else if (target.resourceType === "table") {
        const stillBooked = remainingReservations.some(
          (r) =>
            r.resourceType === "table" &&
            ((target.tableId && r.tableId === target.tableId) ||
              r.resource === target.resource),
        );

        if (!stillBooked) {
          setTables((prev) =>
            prev.map((tbl) => {
              const tblKey = String(tbl.id ?? tbl.name);
              const matchesTable =
                (target.tableId && tblKey === String(target.tableId)) ||
                resourceText === `Table ${tbl.name}` ||
                resourceText === tblKey;

              if (!matchesTable) return tbl;
              return {
                ...tbl,
                status: "Available",
                guest: null,
                reservedFor: "",
                reservedTime: "",
                deposit: 0,
                paymentMethod: "",
                itemCount: 0,
                total: 0,
                items: [],
                billOpen: false,
              };
            }),
          );
        }
      }
    }
    addToast(
      "Reservation Cancelled",
      "Reservation removed from ledger.",
      "info",
    );

    if (isBackendConnected) {
      try {
        await api.deleteReservation(id);
      } catch (err) {
        console.warn("Failed to delete reservation from backend:", err);
      }
    }
  };

  // Cart operations
  const addToCart = (menuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === menuItem.id);
      if (existing) {
        return prev.map((item) =>
          item.id === menuItem.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...menuItem, qty: 1 }];
    });
    addToast("Item Added", `${menuItem.name} added to cart`, "success");
  };

  const updateCartQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const submitCartOrder = async () => {
    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }
    const tableIdentifier = cartTable || "T-01";
    const totalAmount = cartItems.reduce(
      (acc, item) => acc + item.price * item.qty,
      0,
    );

    // Add / Update Table
    setTables((prev) => {
      const exists = prev.find((t) => t.id === tableIdentifier);
      if (exists) {
        return prev.map((t) =>
          t.id === tableIdentifier
            ? {
                ...t,
                status: "Ordering",
                itemCount:
                  (t.itemCount || 0) + cartItems.reduce((a, b) => a + b.qty, 0),
                total: (t.total || 0) + totalAmount,
                items: [...(t.items || []), ...cartItems],
              }
            : t,
        );
      }
      return [
        ...prev,
        {
          id: tableIdentifier,
          name: tableIdentifier,
          server: "Dara",
          itemCount: cartItems.reduce((a, b) => a + b.qty, 0),
          total: totalAmount,
          status: "Ordering",
          billOpen: false,
          items: cartItems,
        },
      ];
    });

    // Add Kitchen Card
    setKitchenCards((prev) => [
      {
        tableId: tableIdentifier,
        server: "Dara",
        status: "Ordering",
        items: cartItems.map((i) => ({ qty: i.qty, name: i.name })),
      },
      ...prev,
    ]);

    // Update menu order counts
    setMenuItems((prev) =>
      prev.map((m) => {
        const found = cartItems.find((c) => c.name === m.name);
        if (found) {
          return {
            ...m,
            orders: m.orders + found.qty,
            revenue: m.revenue + m.price * found.qty,
          };
        }
        return m;
      }),
    );

    addToast(
      "Order Sent to Kitchen",
      `Ticket created for ${tableIdentifier}`,
      "success",
    );
    const orderItemsPayload = [...cartItems];
    clearCart();

    if (isBackendConnected) {
      try {
        await api.createOrder({
          table: tableIdentifier,
          items: orderItemsPayload,
        });
      } catch (err) {
        console.warn("Failed to sync restaurant order to backend:", err);
      }
    }
  };

  // Kitchen Chef Actions
  const confirmKitchenCard = (tableId) => {
    setKitchenCards((prev) =>
      prev.filter((c) => (c.tableId || c.table_id) !== tableId),
    );
    setTables((prev) =>
      prev.map((t) => (t.id === tableId ? { ...t, status: "Served" } : t)),
    );
    addToast(
      "Kitchen Order Prepared",
      `Dishes for ${tableId} marked ready & served!`,
      "success",
    );
  };

  const rejectKitchenCard = (tableId) => {
    setKitchenCards((prev) =>
      prev.filter((c) => (c.tableId || c.table_id) !== tableId),
    );
    addToast(
      "Kitchen Order Rejected",
      `Ticket for ${tableId} rejected by Chef.`,
      "info",
    );
  };

  // Table Settle & Void
  const settleTableBill = async (tableId, paymentMethod) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === tableId) {
          return {
            ...t,
            status: "Available",
            itemCount: 0,
            total: 0,
            items: [],
            billOpen: false,
          };
        }
        return t;
      }),
    );
    addToast(
      "Table Bill Paid",
      `Table ${tableId} bill settled with ${paymentMethod.toUpperCase()}.`,
      "success",
    );
    setPayingTable(null);

    if (isBackendConnected) {
      try {
        await api.settleTable(tableId);
      } catch (err) {
        console.warn("Failed to sync table settle to backend:", err);
      }
    }
  };

  const voidTableOrder = async (tableId, reason) => {
    const tableToVoid = tables.find((t) => t.id === tableId);
    if (tableToVoid) {
      setVoidLogs((prev) => [
        {
          id: "v-" + Date.now(),
          table: tableId,
          item:
            (tableToVoid.items || []).map((i) => i.name).join(", ") ||
            "All table orders",
          amount: `$${tableToVoid.total || 0}`,
          reason,
          server: tableToVoid.server || "Server",
          time:
            new Date().toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }) +
            ", " +
            new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }),
        },
        ...prev,
      ]);

      setTables((prev) =>
        prev.map((t) => {
          if (t.id === tableId) {
            return {
              ...t,
              status: "Available",
              itemCount: 0,
              total: 0,
              items: [],
              billOpen: false,
            };
          }
          return t;
        }),
      );

      setKitchenCards((prev) =>
        prev.filter((c) => (c.tableId || c.table_id) !== tableId),
      );
      addToast(
        "Order Voided",
        `Order for ${tableId} voided and logged.`,
        "info",
      );

      if (isBackendConnected) {
        try {
          await api.voidTable(tableId, { reason, server: tableToVoid.server });
        } catch (err) {
          console.warn("Failed to sync void order to backend:", err);
        }
      }
    }
    setVoidingTable(null);
  };

  // Add Table
  const addTable = async (tableData) => {
    const newTable = {
      id: tableData.name,
      name: tableData.name,
      server: tableData.server || "Dara",
      itemCount: 0,
      total: 0,
      status: "Available",
      billOpen: false,
      items: [],
    };
    setTables((prev) => [...prev, newTable]);
    addToast(
      "Table Added",
      `Table ${tableData.name} added to floor map.`,
      "success",
    );
    setIsAddTableOpen(false);

    if (isBackendConnected) {
      try {
        await api.createTable({
          id: tableData.name,
          name: tableData.name,
          server: tableData.server,
        });
      } catch (err) {
        console.warn("Failed to sync table to backend:", err);
      }
    }
  };

  const deleteTable = (tableId) => {
    setTables((prev) => prev.filter((t) => t.id !== tableId));
    addToast("Table Removed", `Table ${tableId} deleted.`, "info");
  };

  // Add Menu Item
  const addMenuItem = async (itemData) => {
    const newItem = {
      id: "m" + (menuItems.length + 1),
      name: itemData.name,
      category: itemData.category || "Mains",
      price: Number(itemData.price) || 20,
      orders: 0,
      revenue: 0,
      prepTime: itemData.prepTime || "15m",
    };
    setMenuItems((prev) => [...prev, newItem]);
    addToast(
      "Menu Item Created",
      `${itemData.name} added to menu directory.`,
      "success",
    );
    setIsAddMenuItemOpen(false);

    if (isBackendConnected) {
      try {
        await api.createMenuItem({
          name: itemData.name,
          category: itemData.category,
          price: Number(itemData.price),
          prep_time: itemData.prepTime,
        });
      } catch (err) {
        console.warn("Failed to sync menu item to backend:", err);
      }
    }
  };

  const deleteMenuItem = async (id) => {
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
    addToast("Menu Item Deleted", "Item removed from restaurant menu.", "info");

    if (isBackendConnected) {
      try {
        await api.deleteMenuItem(id);
      } catch (err) {
        console.warn("Failed to delete menu item from backend:", err);
      }
    }
  };

  // Add Expense
  const addExpense = async (expenseData) => {
    const newExpense = {
      id: "exp-" + Date.now(),
      title: expenseData.title,
      category: expenseData.category,
      amount: Number(expenseData.amount),
      date: expenseData.date || "05 Jul 2026",
      authorizedBy: expenseData.authorizedBy || "Kin Rothana",
    };
    setExpenses((prev) => [newExpense, ...prev]);
    addToast(
      "Expense Logged",
      `$${expenseData.amount} recorded for ${expenseData.title}`,
      "success",
    );
    setIsAddExpenseOpen(false);

    if (isBackendConnected) {
      try {
        await api.createExpense({
          title: expenseData.title,
          category: expenseData.category,
          amount: Number(expenseData.amount),
          date: expenseData.date,
          authorized_by: expenseData.authorizedBy,
        });
      } catch (err) {
        console.warn("Failed to sync expense to backend:", err);
      }
    }
  };

  // Room Status & Bookings
  const updateRoomStatus = async (roomId, newStatus, extraData = {}) => {
    let updatedRoomNumber = "";
    let guestName = "";

    setRooms((prev) =>
      prev.map((room) => {
        if (room.id === roomId) {
          updatedRoomNumber = room.number;
          guestName = extraData.guest || room.guest || "Guest";
          return {
            ...room,
            status: newStatus,
            guest:
              newStatus === "available"
                ? null
                : (extraData.guest ?? room.guest),
            dates:
              newStatus === "available" ? "" : (extraData.dates ?? room.dates),
            checkIn:
              newStatus === "available"
                ? ""
                : (extraData.checkIn ?? room.checkIn),
            checkOut:
              newStatus === "available"
                ? ""
                : (extraData.checkOut ?? room.checkOut),
            notes: extraData.notes ?? room.notes,
            phone: extraData.phone ?? room.phone,
            email: extraData.email ?? room.email,
          };
        }
        return room;
      }),
    );

    const now = new Date();
    const formattedDate =
      now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }) +
      ", " +
      now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

    let logTitle = "Room status updated";
    let iconType = "confirmed";
    if (newStatus === "occupied") {
      logTitle = "Guest checked in";
      iconType = "checkin";
    } else if (newStatus === "reserved") {
      logTitle = "Booking confirmed";
      iconType = "confirmed";
    } else if (newStatus === "available") {
      logTitle = "Guest checked out";
      iconType = "checkout";
    } else if (newStatus === "maintenance") {
      logTitle = "Marked for Maintenance";
      iconType = "maint";
    }

    const newLog = {
      id: "log-" + Date.now(),
      type: newStatus,
      title: logTitle,
      description: `${guestName} · Room ${updatedRoomNumber}`,
      timestamp: formattedDate,
      iconType,
    };

    setLogs((prev) => [newLog, ...prev]);
    addToast(
      `Room #${updatedRoomNumber} Updated`,
      `Status changed to ${newStatus.toUpperCase()}`,
      "success",
    );

    if (isBackendConnected) {
      try {
        if (newStatus === "available") {
          await api.checkoutRoom(roomId);
        } else if (newStatus === "maintenance") {
          await api.toggleMaintenance(roomId, extraData.notes || "");
        } else {
          await api.updateRoom(roomId, {
            status: newStatus,
            guest: extraData.guest,
            phone: extraData.phone,
            email: extraData.email,
            check_in: extraData.checkIn,
            check_out: extraData.checkOut,
            notes: extraData.notes,
          });
        }
      } catch (err) {
        console.warn("Failed to sync room update to backend:", err);
      }
    }
  };

  const addBooking = async (bookingData) => {
    const {
      roomId,
      tableId,
      resourceType,
      guestName,
      phone,
      email,
      checkIn,
      checkOut,
      reservationDate,
      reservationTime,
      paymentChannel,
      deposit,
      notes,
      allowOverwrite = false,
    } = bookingData;

    const now = new Date();
    const formattedDate =
      now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }) +
      ", " +
      now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

    const paymentLabel =
      paymentChannel === "cash"
        ? "Cash"
        : paymentChannel === "card"
          ? "Visa / Card"
          : "Bank Transfer";

    const guestInitials =
      (guestName || "GS")
        .split(" ")
        .filter(Boolean)
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase() || "GS";

    if (resourceType === "room" && roomId) {
      const selectedRoom = rooms.find((r) => r.id === roomId);
      const roomNum = selectedRoom ? selectedRoom.number : roomId;
      const roomType = selectedRoom ? selectedRoom.type : "Standard";

      if (
        selectedRoom &&
        ["occupied", "reserved"].includes(selectedRoom.status) &&
        !allowOverwrite
      ) {
        addToast(
          "Room Already Unavailable",
          `Room #${roomNum} is currently ${selectedRoom.status}. Choose an available room or enable overwrite.`,
          "error",
        );
        return false;
      }
      const formattedDates = `${checkIn} → ${checkOut}`;

      setRooms((prev) =>
        prev.map((r) => {
          if (r.id === roomId) {
            return {
              ...r,
              status: "reserved",
              guest: guestName,
              phone,
              email,
              dates: formattedDates,
              checkIn,
              checkOut,
              deposit: Number(deposit) || 0,
              notes,
            };
          }
          return r;
        }),
      );

      setReservations((prev) => [
        {
          id: "res-" + Date.now(),
          initials: guestInitials,
          guest: guestName,
          phone: phone || "+855 --",
          resourceType: "room",
          resource: `${roomType} ${roomNum}`,
          checkIn,
          checkOut,
          paid: Number(deposit) || 0,
          total: (Number(deposit) || 0) / 0.3,
          paymentMethod: paymentLabel,
          status: "Confirmed",
        },
        ...prev,
      ]);

      const now = new Date();
      const formattedDate =
        now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }) +
        ", " +
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });

      const newLog = {
        id: "log-" + Date.now(),
        type: "booking",
        title: allowOverwrite ? "Booking overwritten" : "Booking confirmed",
        description: `${guestName} · ${roomType} ${roomNum}`,
        timestamp: formattedDate,
        iconType: "confirmed",
      };

      setLogs((prev) => [newLog, ...prev]);
      addToast(
        "Booking Confirmed!",
        `Room #${roomNum} booked for ${guestName}`,
        "success",
      );

      if (isBackendConnected) {
        try {
          await api.createReservation({
            guest: guestName,
            phone,
            resource: `${roomType} ${roomNum}`,
            resource_type: "room",
            check_in: checkIn,
            check_out: checkOut,
            paid: Number(deposit) || 0,
            total: (Number(deposit) || 0) / 0.3,
            payment_method: paymentLabel,
            status: "Confirmed",
          });
        } catch (err) {
          console.warn("Failed to sync booking to backend:", err);
        }
      }
    } else {
      const selectedTable = tables.find((t) => (t.id ?? t.name) === tableId);
      const tableLabel = selectedTable?.name || tableId || "T-08";
      const bookingDate = reservationDate || checkIn || "";
      const depositAmount = Number(deposit) || 0;
      const paymentLabel =
        paymentChannel === "cash"
          ? "Cash"
          : paymentChannel === "card"
            ? "Visa / Card"
            : "Bank Transfer";
      setReservations((prev) => [
        {
          id: "res-" + Date.now(),
          initials: guestInitials,
          guest: guestName,
          phone: phone || "+855 --",
          resourceType: "table",
          resource: `Table ${tableLabel}`,
          checkIn: bookingDate,
          checkOut: reservationTime || "Same day",
          paid: depositAmount,
          total: depositAmount > 0 ? Math.round(depositAmount / 0.3) : 0,
          paymentMethod: paymentLabel,
          status: "Confirmed",
        },
        ...prev,
      ]);

      setTables((prev) =>
        prev.map((t) =>
          String(t.id ?? t.name) === String(tableId) ||
          String(t.name) === String(tableLabel)
            ? { ...t, status: "Reserved", guest: guestName }
            : t,
        ),
      );

      const newLog = {
        id: "log-" + Date.now(),
        type: "booking",
        title: "Table reserved",
        description: `${guestName} · Table ${tableLabel}${bookingDate ? ` (${bookingDate})` : ""}`,
        timestamp: formattedDate,
        iconType: "confirmed",
      };
      setLogs((prev) => [newLog, ...prev]);

      addToast(
        "Table Reservation Confirmed",
        `Table booked for ${guestName}`,
        "success",
      );
      if (isBackendConnected) {
        try {
          await api.createReservation({
            guest: guestName,
            phone,
            resource: `Table ${tableLabel}`,
            resource_type: "table",
            check_in: bookingDate,
            check_out: reservationTime || "Same day",
            paid: depositAmount,
            total: depositAmount > 0 ? Math.round(depositAmount / 0.3) : 0,
            payment_method: paymentLabel,
            status: "Confirmed",
          });
        } catch (err) {
          console.warn("Failed to sync table booking to backend:", err);
        }
      }
    }

    setIsNewBookingOpen(false);
    return true;
  };

  const addRoom = async (roomData) => {
    const newRoom = {
      id: String(roomData.number),
      number: String(roomData.number),
      type: roomData.type || "Standard",
      floor: Number(roomData.floor) || 1,
      price: Number(roomData.price) || 85,
      status: roomData.status || "available",
      guest: null,
      phone: "",
      email: "",
      dates: "",
      checkIn: "",
      checkOut: "",
      deposit: 0,
      notes: roomData.notes || "",
    };

    setRooms((prev) => [...prev, newRoom]);
    addToast(
      "Room Added",
      `Room #${roomData.number} added to floor ${roomData.floor}`,
      "success",
    );
    setIsAddRoomOpen(false);

    if (isBackendConnected) {
      try {
        await api.createRoom({
          number: String(roomData.number),
          type: roomData.type || "Standard",
          floor: Number(roomData.floor) || 1,
          price: Number(roomData.price) || 85,
          status: roomData.status || "available",
          notes: roomData.notes || "",
        });
      } catch (err) {
        console.warn("Failed to sync room creation to backend:", err);
      }
    }
  };

  const toggleOrderStatus = async (orderId) => {
    let nextStatus = "ready";
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          if (order.status === "cooking") {
            nextStatus = "ready";
            addToast(
              `Order ${order.id} is Ready!`,
              `${order.item} (${order.table})`,
              "success",
            );
            return { ...order, status: "ready", time: "Ready" };
          } else if (order.status === "ready") {
            nextStatus = "served";
            addToast(
              `Order ${order.id} Served`,
              `${order.item} served to ${order.table}`,
              "info",
            );
            return { ...order, status: "served", time: "Served" };
          } else {
            nextStatus = "cooking";
            return { ...order, status: "cooking", time: "10m" };
          }
        }
        return order;
      }),
    );

    if (isBackendConnected) {
      try {
        await api.updateOrderStatus(orderId, nextStatus);
      } catch (err) {
        console.warn("Failed to sync order status to backend:", err);
      }
    }
  };

  return (
    <AppContext.Provider
      value={{
        rooms,
        setRooms,
        reservations,
        setReservations,
        orders,
        setOrders,
        tables,
        setTables,
        kitchenCards,
        setKitchenCards,
        menuItems,
        setMenuItems,
        voidLogs,
        setVoidLogs,
        expenses,
        setExpenses,
        inventory,
        setInventory,
        staff,
        setStaff,
        logs,
        setLogs,
        customers,
        cartItems,
        cartTable,
        setCartTable,
        orderType,
        setOrderType,
        addToCart,
        updateCartQty,
        clearCart,
        submitCartOrder,
        confirmKitchenCard,
        rejectKitchenCard,
        settleTableBill,
        voidTableOrder,
        addTable,
        deleteTable,
        addMenuItem,
        deleteMenuItem,
        addExpense,
        addInventoryItem,
        deleteInventoryItem,
        addStaffMember,
        activeNav,
        setActiveNav,
        roomManagementTab,
        setRoomManagementTab,
        restaurantTab,
        setRestaurantTab,
        isNewBookingOpen,
        setIsNewBookingOpen,
        isAddRoomOpen,
        setIsAddRoomOpen,
        isAddMenuItemOpen,
        setIsAddMenuItemOpen,
        isAddTableOpen,
        setIsAddTableOpen,
        isAddExpenseOpen,
        setIsAddExpenseOpen,
        isAddInventoryOpen,
        setIsAddInventoryOpen,
        isAddStaffOpen,
        setIsAddStaffOpen,
        payingTable,
        setPayingTable,
        voidingTable,
        setVoidingTable,
        selectedRoomDetail,
        setSelectedRoomDetail,
        selectedReservationDetail,
        setSelectedReservationDetail,
        selectedOrder,
        setSelectedOrder,
        isProfileMenuOpen,
        setIsProfileMenuOpen,
        isNotificationOpen,
        setIsNotificationOpen,
        isBotConnected,
        setIsBotConnected,
        isBackendConnected,
        isLoadingBackend,
        refreshBackendData,
        searchQuery,
        setSearchQuery,
        toasts,
        addToast,
        removeToast,
        roomCounts,
        dashboardMetrics,
        confirmReservation,
        cancelReservation,
        updateRoomStatus,
        addBooking,
        addRoom,
        toggleOrderStatus,
        revenueAnalyticsData,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
