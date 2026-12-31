export const createNormalizedBooking = ({
  id,
  type, // 'room' | 'table'
  resourceId, // e.g. '404' or 'T-11'
  guestName,
  guestPhone = "",
  guestEmail = "",
  checkIn,
  checkOut,
  nights = 1,
  totalAmount = 0,
  depositAmount = 0,
  paymentMethod = "Cash",
  overwrite = false,
  status = "Confirmed",
}) => ({
  id: id || `BK-${Date.now()}`,
  type,
  resourceId: String(resourceId),
  resourceLabel:
    type === "table" ? `Table ${resourceId}` : `Room ${resourceId}`,
  guestName: guestName?.trim() || "Walk-in Guest",
  guestPhone,
  guestEmail,
  checkIn: checkIn || new Date().toISOString().slice(0, 10),
  checkOut: checkOut || new Date().toISOString().slice(0, 10),
  nights: type === "room" ? Math.max(1, Number(nights) || 1) : 0,
  totalAmount: Number(totalAmount) || 0,
  depositAmount: Number(depositAmount) || 0,
  paymentMethod,
  overwritten: Boolean(overwrite),
  status,
  createdAt: new Date().toISOString(),
});

export const hasRoomConflict = (room, bookings, checkIn, checkOut) => {
  const isOccupiedStatus = ["occupied", "busy", "reserved"].includes(
    String(room?.status || "").toLowerCase(),
  );

  const hasDateOverlap = (bookings || []).some((b) => {
    if (b.type !== "room" || String(b.resourceId) !== String(room?.id))
      return false;
    if (
      ["cancelled", "checked-out"].includes(
        String(b.status || "").toLowerCase(),
      )
    ) {
      return false;
    }
    if (!checkIn || !checkOut || !b.checkIn || !b.checkOut) return true;
    return checkIn < b.checkOut && checkOut > b.checkIn;
  });

  return isOccupiedStatus || hasDateOverlap;
};
