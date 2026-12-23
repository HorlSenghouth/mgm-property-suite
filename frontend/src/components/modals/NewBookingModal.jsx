import React, { useState, useMemo } from 'react';
import { BedDouble, Utensils, Calendar, CreditCard, Banknote, Landmark, X, CheckCircle, User, Phone, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NewBookingModal = () => {
  const { isNewBookingOpen, setIsNewBookingOpen, rooms, addBooking } = useApp();

  const [resourceType, setResourceType] = useState('room'); // 'room' | 'table'
  const [selectedRoomId, setSelectedRoomId] = useState('101');
  const [checkInDate, setCheckInDate] = useState('2026-07-10');
  const [checkOutDate, setCheckOutDate] = useState('2026-07-13');
  const [paymentChannel, setPaymentChannel] = useState('cash'); // 'cash' | 'card' | 'bank'
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('+855 ');
  const [email, setEmail] = useState('guest@email.com');
  const [notes, setNotes] = useState('');

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);

  // Price calculations
  const calculation = useMemo(() => {
    if (!selectedRoom) return null;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diffTime = Math.max(1, (end - start) / (1000 * 60 * 60 * 24));
    const nights = isNaN(diffTime) || diffTime <= 0 ? 1 : Math.round(diffTime);
    const total = selectedRoom.price * nights;
    const deposit = Math.round(total * 0.3);
    const balance = total - deposit;
    return { nights, total, deposit, balance };
  }, [selectedRoom, checkInDate, checkOutDate]);

  if (!isNewBookingOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      alert('Please enter guest name');
      return;
    }

    addBooking({
      resourceType,
      roomId: selectedRoomId,
      guestName,
      phone,
      email,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      paymentChannel,
      deposit: calculation ? calculation.deposit : 0,
      notes
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
              <BedDouble className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white leading-tight">New Booking</h2>
              <p className="text-xs text-gray-400">MGM Hotel & Resort</p>
            </div>
          </div>

          <button 
            onClick={() => setIsNewBookingOpen(false)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 custom-scrollbar flex-1">
          {/* Top Row: Resource Type & Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Resource Type */}
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">RESOURCE TYPE</label>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                <button
                  type="button"
                  onClick={() => setResourceType('room')}
                  className={`h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all ${
                    resourceType === 'room'
                      ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]'
                      : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                  }`}
                >
                  <BedDouble className="w-4 h-4" />
                  Room
                </button>

                <button
                  type="button"
                  onClick={() => setResourceType('table')}
                  className={`h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all ${
                    resourceType === 'table'
                      ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]'
                      : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                  }`}
                >
                  <Utensils className="w-4 h-4" />
                  Table
                </button>
              </div>
            </div>

            {/* Check-In & Check-Out */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">CHECK-IN</label>
                <div className="relative mt-1.5">
                  <input
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full h-10 bg-[#151C20] text-xs text-white px-3 pr-8 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                  <Calendar className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-3 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">CHECK-OUT</label>
                <div className="relative mt-1.5">
                  <input
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full h-10 bg-[#151C20] text-xs text-white px-3 pr-8 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                  />
                  <Calendar className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-3 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Middle Row: Select Room & Payment Channel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Select Room */}
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">SELECT ROOM</label>
              <div className="mt-1.5 max-h-48 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar border border-[#222D33] rounded-xl p-1.5 bg-[#0D1214]">
                {rooms.map(room => {
                  const isSelected = selectedRoomId === room.id;
                  const isAvail = room.status === 'available';

                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                        isSelected 
                          ? 'bg-[#152520] border-[#00E599] text-white shadow-sm' 
                          : 'bg-[#141B1F] border-[#1F292E] text-gray-300 hover:bg-[#192228]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center ${
                          isAvail ? 'bg-[#0E3524] text-[#00E599]' : 'bg-[#2E1618] text-rose-400'
                        }`}>
                          {room.number}
                        </span>
                        <div>
                          <div className="text-xs font-semibold leading-tight text-white">{room.type} Room · Floor {room.floor}</div>
                          <div className="text-[11px] text-gray-400 mt-0.5">${room.price}/night</div>
                        </div>
                      </div>

                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold capitalize ${
                        room.status === 'available' ? 'bg-[#0E2D22] text-[#00E599] border border-[#16553B]' :
                        room.status === 'occupied' ? 'bg-[#331518] text-rose-400 border border-[#581C23]' :
                        room.status === 'reserved' ? 'bg-[#2E220D] text-amber-400 border border-[#5A3F11]' :
                        'bg-[#1C2329] text-gray-400 border border-[#313F48]'
                      }`}>
                        {room.status === 'available' ? 'Available' : room.status === 'occupied' ? 'Occupied' : room.status === 'reserved' ? 'Booked' : 'Maint.'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment Channel & Deposit */}
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">PAYMENT CHANNEL</label>
                <div className="grid grid-cols-3 gap-2 mt-1.5">
                  <button
                    type="button"
                    onClick={() => setPaymentChannel('cash')}
                    className={`h-12 rounded-xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1 border transition-all ${
                      paymentChannel === 'cash'
                        ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]'
                        : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                    }`}
                  >
                    <Banknote className="w-4 h-4" />
                    Cash
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentChannel('card')}
                    className={`h-12 rounded-xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1 border transition-all ${
                      paymentChannel === 'card'
                        ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]'
                        : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    Visa / Card
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentChannel('bank')}
                    className={`h-12 rounded-xl text-[11px] font-semibold flex flex-col items-center justify-center gap-1 border transition-all ${
                      paymentChannel === 'bank'
                        ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]'
                        : 'bg-[#151C20] border-[#222D33] text-gray-400 hover:text-white'
                    }`}
                  >
                    <Landmark className="w-4 h-4" />
                    Bank Transfer
                  </button>
                </div>
              </div>

              {/* Amount Paid / Deposit Box */}
              <div>
                <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">AMOUNT PAID (DEPOSIT)</label>
                <div className="h-10 mt-1.5 px-3 bg-[#151C20] rounded-xl border border-[#222D33] flex items-center justify-between text-xs font-bold text-[#00E599]">
                  <span>$ {calculation ? calculation.deposit : 0}</span>
                  <span className="text-gray-400 text-[11px] font-normal">(30% deposit)</span>
                </div>
              </div>

              {/* Price Details Card */}
              <div className="p-3 bg-[#0D1214] rounded-xl border border-[#1E282D] text-xs space-y-1">
                {calculation ? (
                  <>
                    <div className="flex justify-between text-gray-400 text-[11px]">
                      <span>{calculation.nights} night(s) × ${selectedRoom.price}</span>
                      <span className="text-white font-semibold">${calculation.total}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 text-[11px]">
                      <span>Required Deposit (30%)</span>
                      <span className="text-[#00E599] font-semibold">${calculation.deposit}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 text-[11px] pt-1 border-t border-[#1C252A]">
                      <span>Balance on Check-in</span>
                      <span className="text-gray-300 font-semibold">${calculation.balance}</span>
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

          {/* Bottom Guest Inputs */}
          <div className="space-y-3 pt-2 border-t border-[#1E282D]">
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">GUEST NAME *</label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Full name"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">PHONE</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+855 12 345 678"
                  className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">EMAIL</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="guest@email.com"
                  className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">NOTES</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Special requests, dietary preferences, arrival time..."
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setIsNewBookingOpen(false)}
              className="px-6 py-2.5 text-xs font-semibold text-gray-400 hover:text-white rounded-xl hover:bg-[#182126] transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand transition-all cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" />
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
