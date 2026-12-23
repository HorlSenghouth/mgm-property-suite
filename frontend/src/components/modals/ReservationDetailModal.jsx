import React from 'react';
import { BedDouble, Utensils, X, User, Calendar, Phone, DollarSign, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ReservationDetailModal = () => {
  const { selectedReservationDetail, setSelectedReservationDetail, confirmReservation } = useApp();

  if (!selectedReservationDetail) return null;
  const res = selectedReservationDetail;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
              {res.resourceType === 'room' ? <BedDouble className="w-5 h-5" /> : <Utensils className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Reservation Details</h2>
              <p className="text-xs text-gray-400">{res.resource}</p>
            </div>
          </div>

          <button 
            onClick={() => setSelectedReservationDetail(null)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-4 bg-[#0D1214] rounded-2xl border border-[#1E282D] space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="text-base font-bold text-white">{res.guest}</div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0D2D20] text-[#00E599] border border-[#14563E]">
                {res.status}
              </span>
            </div>
            <div className="text-xs text-gray-400 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-gray-500" />
              {res.phone}
            </div>
            <div className="text-xs text-gray-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gray-500" />
              {res.checkIn} → {res.checkOut}
            </div>
            <div className="pt-2 border-t border-[#1C252A] flex justify-between text-xs font-semibold">
              <span className="text-gray-400">Paid: ${res.paid} of ${res.total}</span>
              <span className="text-[#00E599]">{res.paymentMethod}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setSelectedReservationDetail(null)}
              className="px-5 py-2 text-xs font-semibold text-gray-400 hover:text-white rounded-xl"
            >
              Close
            </button>

            {res.status !== 'Confirmed' && (
              <button
                onClick={() => {
                  confirmReservation(res.id);
                  setSelectedReservationDetail(null);
                }}
                className="px-5 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-glow-brand"
              >
                <CheckCircle2 className="w-4 h-4" />
                Confirm Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
