import React, { useState, useMemo, useEffect } from "react";
import {
  BedDouble,
  Utensils,
  Calendar,
  CreditCard,
  Banknote,
  Landmark,
  X,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { useApp } from "../../context/AppContext";

const FALLBACK_TABLES = [
  { id: "T-01", name: "T-01", status: "busy", price: 97 },
  { id: "T-03", name: "T-03", status: "busy", price: 97 },
  { id: "T-05", name: "T-05", status: "busy", price: 97 },
  { id: "T-07", name: "T-07", status: "busy", price: 97 },
  { id: "T-09", name: "T-09", status: "busy", price: 97 },
  { id: "T-11", name: "T-11", status: "open", price: 97 },
  { id: "T-12", name: "T-12", status: "busy", price: 97 },
  { id: "T-14", name: "T-14", status: "open", price: 97 },
];

export const NewBookingModal = () => {
  const {
    isNewBookingOpen,
    setIsNewBookingOpen,
    rooms = [],
    tables = [],
    reservations = [],
    addBooking,
  } = useApp();

  const [resourceType, setResourceType] = useState("room"); // 'room' | 'table'
  const [selectedRoomId, setSelectedRoomId] = useState("");
  const [selectedTableId, setSelectedTableId] = useState("T-11");
  const [checkInDate, setCheckInDate] = useState("2026-07-10");
  const [checkOutDate, setCheckOutDate] = useState("2026-07-13");
  const [paymentChannel, setPaymentChannel] = useState("cash"); // 'cash' | 'card' | 'bank'
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("+855 ");
  const [email, setEmail] = useState("guest@email.com");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const tableList = tables.length > 0 ? tables : FALLBACK_TABLES;

  const isRoomAvailable = (room) =>
    String(room?.status || "").toLowerCase() === "available";

  const isTableBusy = (table) => {
    const s = String(table?.status || "").toLowerCase();
    return (
      s === "busy" || s === "occupied" || s === "ordering" || s === "reserved"
    );
  };

  const isRoomBookedForDates = (roomId, startStr, endStr) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    if (isNaN(start) || isNaN(end)) return false;

    return reservations.some((b) => {
      if (b.resourceType !== "room") return false;
      if (String(b.roomId) !== String(roomId)) return false;
      if (b.status === "cancelled" || b.status === "checked-out") return false;
      const bStart = new Date(b.checkIn);
      const bEnd = new Date(b.checkOut);
      if (isNaN(bStart) || isNaN(bEnd)) return false;
      return start < bEnd && end > bStart;
    });
  };

  useEffect(() => {
    if (rooms.length === 0) return;
    const current = rooms.find((r) => String(r.id) === String(selectedRoomId));
    if (
      !current ||
      !isRoomAvailable(current) ||
      isRoomBookedForDates(current.id, checkInDate, checkOutDate)
    ) {
      const firstAvail = rooms.find(
        (r) =>
          isRoomAvailable(r) &&
          !isRoomBookedForDates(r.id, checkInDate, checkOutDate),
      );
      setSelectedRoomId(firstAvail ? firstAvail.id : "");
    }
  }, [
    rooms,
    reservations,
    checkInDate,
    checkOutDate,
    selectedRoomId,
    isNewBookingOpen,
  ]);

  useEffect(() => {
    if (tableList.length === 0) return;
    const current = tableList.find(
      (t) => String(t.id ?? t.name) === String(selectedTableId),
    );
    if (!current || isTableBusy(current)) {
      const firstOpen = tableList.find((t) => !isTableBusy(t));
      setSelectedTableId(firstOpen ? (firstOpen.id ?? firstOpen.name) : "");
    }
  }, [tableList, selectedTableId, isNewBookingOpen]);

  const selectedRoom = rooms.find(
    (r) => String(r.id) === String(selectedRoomId),
  );
  const selectedTable = tableList.find(
    (t) => String(t.id ?? t.name) === String(selectedTableId),
  );

  const hasConflict = useMemo(() => {
    if (
      resourceType !== "room" ||
      !selectedRoomId ||
      !checkInDate ||
      !checkOutDate
    ) {
      return false;
    }
    const room = rooms.find((r) => String(r.id) === String(selectedRoomId));
    if (!room) return false;
    if (!isRoomAvailable(room)) return true;
    return isRoomBookedForDates(selectedRoomId, checkInDate, checkOutDate);
  }, [
    resourceType,
    selectedRoomId,
    checkInDate,
    checkOutDate,
    rooms,
    reservations,
  ]);

  const calculation = useMemo(() => {
    if (resourceType === "room" && selectedRoom) {
      const start = new Date(checkInDate);
      const end = new Date(checkOutDate);
      const diffTime = (end - start) / (1000 * 60 * 60 * 24);
      const nights =
        isNaN(diffTime) || diffTime <= 0 ? 1 : Math.round(diffTime);
      const total = Math.round(Number(selectedRoom.price) * nights);
      const deposit = Math.round(total * 0.3);
      const balance = total - deposit;
      return { nights, total, deposit, balance };
    }

    if (
      resourceType === "table" &&
      selectedTable &&
      !isTableBusy(selectedTable)
    ) {
      const total = Math.round(Number(selectedTable.price) || 97);
      const deposit = Math.round(total * 0.3);
      const balance = total - deposit;
      return { nights: 1, total, deposit, balance };
    }

    return null;
  }, [resourceType, selectedRoom, selectedTable, checkInDate, checkOutDate]);

  if (!isNewBookingOpen) return null;

  const canSubmit =
    !isSubmitting &&
    (resourceType === "room"
      ? Boolean(selectedRoom && isRoomAvailable(selectedRoom) && !hasConflict)
      : Boolean(selectedTable && !isTableBusy(selectedTable)));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isSubmitting) return;

    if (!guestName.trim()) {
      setError("Please enter guest name.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (resourceType === "room") {
        if (!selectedRoom || !isRoomAvailable(selectedRoom)) {
          setError("Please select an available room.");
          return;
        }

        if (new Date(checkOutDate) <= new Date(checkInDate)) {
          setError("Check-out date must be after check-in date.");
          return;
        }

        if (hasConflict) {
          setError(
            `Room ${selectedRoom.number} is already booked or unavailable for these dates.`,
          );
          return;
        }

        const isExactDuplicate = reservations.some(
          (b) =>
            b.resourceType === "room" &&
            String(b.roomId) === String(selectedRoom.id) &&
            b.checkIn === checkInDate &&
            String(b.guest || b.guestName || "")
              .trim()
              .toLowerCase() === guestName.trim().toLowerCase() &&
            b.status !== "cancelled",
        );

        if (isExactDuplicate) {
          setError("This exact booking already exists.");
          return;
        }

        const roomTotal = calculation ? Math.round(calculation.total) : 0;
        const roomDeposit = calculation ? Math.round(calculation.deposit) : 0;

        const ok = await addBooking({
          resourceType: "room",
          roomId: selectedRoom.id,
          guestName: guestName.trim(),
          phone,
          email,
          checkIn: checkInDate,
          checkOut: checkOutDate,
          paymentChannel,
          deposit: roomDeposit,
          total: roomTotal,
          notes,
          allowOverwrite: false,
        });

        if (ok === false) return;
      } else {
        if (!selectedTable || isTableBusy(selectedTable)) {
          setError("Please select an open table.");
          return;
        }

        const tableTotal = calculation ? Math.round(calculation.total) : 0;
        const tableDeposit = calculation ? Math.round(calculation.deposit) : 0;

        const ok = await addBooking({
          resourceType: "table",
          tableId: selectedTable.id ?? selectedTable.name,
          checkIn: checkInDate,
          checkOut: "Same day",
          guestName: guestName.trim(),
          phone,
          email,
          paymentChannel,
          deposit: tableDeposit,
          total: tableTotal,
          notes,
        });

        if (ok === false) return;
      }

      setGuestName("");
      setNotes("");
      setSelectedRoomId("");
      setIsNewBookingOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
              {resourceType === "room" ? (
                <BedDouble className="w-5 h-5" />
              ) : (
                <Utensils className="w-5 h-5" />
              )}
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">
                New Booking
              </h2>
              <p className="text-xs text-gray-400">MGM Hotel & Resort</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsNewBookingOpen(false)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-6 overflow-y-auto space-y-5 custom-scrollbar flex-1">
          {error && (
            <div className="p-3 rounded-xl bg-[#331518] border border-[#581C23] text-rose-400 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {resourceType === "room" ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                    RESOURCE TYPE
                  </label>
                  <div className="grid grid-cols-2 gap-2 mt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setResourceType("room");
                        setError("");
                      }}
                      className="h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border bg-[#0E2D22] border-[#00E599] text-[#00E599]">
                      <BedDouble className="w-4 h-4" />
                      Room
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResourceType("table");
                        setError("");
                      }}
                      className="h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white">
                      <Utensils className="w-4 h-4" />
                      Table
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                      CHECK-IN
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        type="date"
                        value={checkInDate}
                        onChange={(e) => {
                          setCheckInDate(e.target.value);
                          setError("");
                        }}
                        className="w-full h-10 bg-[#151C20] text-xs text-white px-3 pr-8 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                      />
                      <Calendar className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-3 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                      CHECK-OUT
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        type="date"
                        value={checkOutDate}
                        min={checkInDate}
                        onChange={(e) => {
                          setCheckOutDate(e.target.value);
                          setError("");
                        }}
                        className="w-full h-10 bg-[#151C20] text-xs text-white px-3 pr-8 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                      />
                      <Calendar className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-3 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Room Middle Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                    SELECT ROOM
                  </label>
                  <div className="mt-1.5 max-h-48 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar border border-[#222D33] rounded-xl p-1.5 bg-[#0D1214]">
                    {rooms.map((room) => {
                      const isDateBooked = isRoomBookedForDates(
                        room.id,
                        checkInDate,
                        checkOutDate,
                      );
                      const isAvail = isRoomAvailable(room) && !isDateBooked;
                      const isSelected =
                        String(selectedRoomId) === String(room.id) && isAvail;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          disabled={!isAvail}
                          onClick={() => {
                            if (!isAvail) return;
                            setSelectedRoomId(room.id);
                            setError("");
                          }}
                          className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                            !isAvail
                              ? "bg-[#111518] border-[#1D2428] text-gray-500 opacity-60 cursor-not-allowed"
                              : isSelected
                                ? "bg-[#152520] border-[#00E599] text-white shadow-sm"
                                : "bg-[#141B1F] border-[#1F292E] text-gray-300 hover:bg-[#192228]"
                          }`}>
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center ${
                                isAvail
                                  ? "bg-[#0E3524] text-[#00E599]"
                                  : "bg-[#2E1618] text-rose-400"
                              }`}>
                              {room.number}
                            </span>
                            <div>
                              <div className="text-xs font-semibold leading-tight text-white">
                                {room.type} Room · Floor {room.floor}
                              </div>
                              <div className="text-[11px] text-gray-400 mt-0.5">
                                ${room.price}/night
                              </div>
                            </div>
                          </div>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-bold capitalize ${
                              isAvail
                                ? "bg-[#0E2D22] text-[#00E599] border border-[#16553B]"
                                : room.status === "occupied"
                                  ? "bg-[#331518] text-rose-400 border border-[#581C23]"
                                  : room.status === "reserved" || isDateBooked
                                    ? "bg-[#2E220D] text-amber-400 border border-[#5A3F11]"
                                    : "bg-[#1C2329] text-gray-400 border border-[#313F48]"
                            }`}>
                            {isAvail
                              ? "Available"
                              : room.status === "occupied"
                                ? "Occupied"
                                : room.status === "reserved" || isDateBooked
                                  ? "Booked"
                                  : "Maint."}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                      PAYMENT CHANNEL
                    </label>
                    <div className="grid grid-cols-3 gap-2 mt-1.5">
                      <button
                        type="button"
                        onClick={() => setPaymentChannel("cash")}
                        className={`h-12 rounded-xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1 border ${
                          paymentChannel === "cash"
                            ? "bg-[#0E2D22] border-[#00E599] text-[#00E599]"
                            : "bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white"
                        }`}>
                        <Banknote className="w-4 h-4" />
                        Cash
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentChannel("card")}
                        className={`h-12 rounded-xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1 border ${
                          paymentChannel === "card"
                            ? "bg-[#0E2D22] border-[#00E599] text-[#00E599]"
                            : "bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white"
                        }`}>
                        <CreditCard className="w-4 h-4" />
                        Visa / Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentChannel("bank")}
                        className={`h-12 rounded-xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1 border ${
                          paymentChannel === "bank"
                            ? "bg-[#0E2D22] border-[#00E599] text-[#00E599]"
                            : "bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white"
                        }`}>
                        <Landmark className="w-4 h-4" />
                        Bank Transfer
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                      AMOUNT PAID (DEPOSIT)
                    </label>
                    <div className="h-10 mt-1.5 px-3 bg-[#151C20] rounded-xl border border-[#222D33] flex items-center justify-between text-xs font-bold text-[#00E599]">
                      <span>$ {calculation ? calculation.deposit : 0}</span>
                      <span className="text-gray-400 text-[11px] font-normal">
                        (30% deposit)
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-[#0D1214] rounded-xl border border-[#1E282D] text-xs space-y-1">
                    {calculation ? (
                      <>
                        <div className="flex justify-between text-gray-400 text-[11px]">
                          <span>
                            {calculation.nights} night(s) × $
                            {selectedRoom.price}
                          </span>
                          <span className="text-white font-semibold">
                            ${calculation.total}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-400 text-[11px]">
                          <span>Required Deposit (30%)</span>
                          <span className="text-[#00E599] font-semibold">
                            ${calculation.deposit}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-400 text-[11px] pt-1 border-t border-[#1C252A]">
                          <span>Balance on Check-in</span>
                          <span className="text-gray-300 font-semibold">
                            ${calculation.balance}
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="text-gray-400 flex items-center justify-center gap-2 py-2">
                        <BedDouble className="w-4 h-4" />
                        Select an available room to see pricing
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Table Mode Layout */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                    RESOURCE TYPE
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 mt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setResourceType("room");
                        setError("");
                      }}
                      className="h-11 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 border bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white">
                      <BedDouble className="w-4 h-4" />
                      Room
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResourceType("table");
                        setError("");
                      }}
                      className="h-11 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 border bg-[#0D261D] border-[#00E599] text-[#00E599]">
                      <Utensils className="w-4 h-4" />
                      Table
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                    SELECT TABLE
                  </label>
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {tableList.map((table) => {
                      const tableKey = table.id ?? table.name;
                      const busy = isTableBusy(table);
                      const isSelected =
                        String(selectedTableId) === String(tableKey) && !busy;

                      return (
                        <button
                          key={tableKey}
                          type="button"
                          disabled={busy}
                          onClick={() => {
                            setSelectedTableId(tableKey);
                            setError("");
                          }}
                          className={`h-16 rounded-2xl border flex flex-col items-center justify-center transition-all ${
                            busy
                              ? "bg-[#121618] border-[#1D2427] text-gray-600 cursor-not-allowed"
                              : isSelected
                                ? "bg-[#14201C] border-[#00E599] text-white"
                                : "bg-[#151C20] border-[#222D33] text-white hover:border-[#00E599]/60"
                          }`}>
                          <span className="text-xs font-bold leading-tight">
                            {table.name}
                          </span>
                          <span
                            className={`text-[10px] mt-0.5 font-medium ${
                              busy ? "text-gray-600" : "text-[#00E599]"
                            }`}>
                            {busy ? "Busy" : "Open"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                    PAYMENT CHANNEL
                  </label>
                  <div className="grid grid-cols-3 gap-2 mt-1.5">
                    <button
                      type="button"
                      onClick={() => setPaymentChannel("cash")}
                      className={`h-16 rounded-2xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1.5 border ${
                        paymentChannel === "cash"
                          ? "bg-[#0D261D] border-[#00E599] text-[#00E599]"
                          : "bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white"
                      }`}>
                      <Banknote className="w-4 h-4" />
                      Cash
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentChannel("card")}
                      className={`h-16 rounded-2xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1.5 border ${
                        paymentChannel === "card"
                          ? "bg-[#0D261D] border-[#00E599] text-[#00E599]"
                          : "bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white"
                      }`}>
                      <CreditCard className="w-4 h-4" />
                      Visa / Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentChannel("bank")}
                      className={`h-16 rounded-2xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1.5 border ${
                        paymentChannel === "bank"
                          ? "bg-[#0D261D] border-[#00E599] text-[#00E599]"
                          : "bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white"
                      }`}>
                      <Landmark className="w-4 h-4" />
                      Bank Transfer
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                    AMOUNT PAID (DEPOSIT)
                  </label>
                  <div className="h-12 mt-1.5 px-4 bg-[#151C20] rounded-2xl border border-[#222D33] flex items-center justify-between text-xs font-bold text-[#00E599]">
                    <span>$ {calculation ? calculation.deposit : 0}</span>
                    <span className="font-semibold text-gray-400">
                      (30% deposit)
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-[#0D1214] rounded-xl border border-[#1E282D] text-xs space-y-1">
                  {calculation && selectedTable ? (
                    <>
                      <div className="flex justify-between text-gray-400 text-[11px]">
                        <span>Table {selectedTable.name} · Same day</span>
                        <span className="text-white font-semibold">
                          ${calculation.total}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-400 text-[11px]">
                        <span>Required Deposit (30%)</span>
                        <span className="text-[#00E599] font-semibold">
                          ${calculation.deposit}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-400 text-[11px] pt-1 border-t border-[#1C252A]">
                        <span>Balance at Dining</span>
                        <span className="text-gray-300 font-semibold">
                          ${calculation.balance}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="text-gray-400 flex items-center justify-center gap-2 py-2">
                      <Utensils className="w-4 h-4" />
                      Select an open table to see pricing
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Guest Inputs */}
          <div className="space-y-3 pt-2 border-t border-[#1E282D]">
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                GUEST NAME *
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  setError("");
                }}
                placeholder="Full name"
                className="w-full h-11 mt-1 bg-[#151C20] text-xs text-white px-3.5 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                  PHONE
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+855 ..."
                  className="w-full h-11 mt-1 bg-[#151C20] text-xs text-white px-3.5 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                  EMAIL
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="guest@email.com"
                  className="w-full h-11 mt-1 bg-[#151C20] text-xs text-white px-3.5 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                NOTES
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Special requests, late arrival..."
                className="w-full mt-1 bg-[#151C20] text-xs text-white p-3.5 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599] resize-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D] gap-3">
            <button
              type="button"
              onClick={() => setIsNewBookingOpen(false)}
              className="flex-1 h-11 text-xs font-semibold text-gray-400 hover:text-white rounded-2xl border border-[#222D33] bg-[#141A1D] hover:bg-[#182126] transition-colors">
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className={`flex-1 h-11 font-bold text-xs rounded-2xl flex items-center justify-center gap-2 transition-all ${
                canSubmit
                  ? "bg-[#00E599] hover:bg-[#00C882] text-black shadow-glow-brand cursor-pointer"
                  : "bg-[#1B2420] text-gray-500 border border-[#26332D] cursor-not-allowed"
              }`}>
              <CheckCircle className="w-4 h-4" />
              {isSubmitting ? "Saving..." : "Confirm Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
