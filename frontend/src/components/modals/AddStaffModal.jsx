import React, { useState } from 'react';
import { Users, X, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AddStaffModal = () => {
  const { isAddStaffOpen, setIsAddStaffOpen, addStaffMember } = useApp();

  const [name, setName] = useState('');
  const [role, setRole] = useState('Front Desk Associate');
  const [dept, setDept] = useState('Front Desk');
  const [shift, setShift] = useState('In: 08:00');
  const [salary, setSalary] = useState('900');

  if (!isAddStaffOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !salary) {
      alert('Please fill staff name and compensation');
      return;
    }
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'ST';
    addStaffMember({
      initials,
      name,
      role: `${role} · ${dept}`,
      rating: 5,
      status: 'Active',
      shift,
      salary: Number(salary)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#11171A] border border-[#222E34] rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        <div className="p-4 px-6 border-b border-[#1E282D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Add Staff Member</h2>
              <p className="text-xs text-gray-400">Onboard employee into team roster</p>
            </div>
          </div>

          <button 
            onClick={() => setIsAddStaffOpen(false)}
            className="w-8 h-8 rounded-full bg-[#182126] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">FULL NAME</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sambo Kim"
              className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">ROLE</label>
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Concierge"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">DEPARTMENT</label>
              <select
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              >
                <option value="Front Desk">Front Desk</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Restaurant">Restaurant</option>
                <option value="Housekeeping">Housekeeping</option>
                <option value="Bar">Bar</option>
                <option value="Security">Security</option>
                <option value="Finance">Finance</option>
                <option value="Management">Management</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">SHIFT (TIME)</label>
              <input
                type="text"
                value={shift}
                onChange={(e) => setShift(e.target.value)}
                placeholder="In: 08:00"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">MONTHLY SALARY ($)</label>
              <input
                type="number"
                required
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="1000"
                className="w-full h-10 mt-1 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#1E282D]">
            <button
              type="button"
              onClick={() => setIsAddStaffOpen(false)}
              className="px-5 py-2 text-xs font-semibold text-gray-400 hover:text-white rounded-xl"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-2 shadow-glow-brand"
            >
              <Check className="w-4 h-4" />
              Add Staff
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
