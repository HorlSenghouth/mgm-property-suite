import React, { useState } from 'react';
import { Users, Plus, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const StaffPayrollView = () => {
  const { staff, setIsAddStaffOpen, addToast } = useApp();
  const [tab, setTab] = useState('roster'); // 'roster' | 'payroll'

  const totalStaff = staff.length;
  const onDutyCount = staff.filter(s => s.status === 'Active').length;
  const onLeaveCount = staff.filter(s => s.status === 'Leave').length;
  const totalPayroll = staff.reduce((acc, s) => acc + (s.salary || 0), 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Staff & Payroll</h1>
          <p className="text-xs text-gray-400 mt-1">Team roster, attendance & compensation</p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Switcher: [ Team Roster ] | [ Payroll ] */}
          <div className="flex items-center bg-[#12181B] p-1 rounded-full border border-[#1E272C]">
            <button
              onClick={() => setTab('roster')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                tab === 'roster'
                  ? 'bg-[#00E599] text-black font-bold shadow-glow-brand-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Team Roster
            </button>
            <button
              onClick={() => setTab('payroll')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                tab === 'payroll'
                  ? 'bg-[#00E599] text-black font-bold shadow-glow-brand-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Payroll
            </button>
          </div>

          <button
            onClick={() => setIsAddStaffOpen(true)}
            className="px-4 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-full flex items-center gap-1.5 shadow-glow-brand transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Staff</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Summary Cards matching Screenshot 3 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-xs text-gray-400 font-medium">Total Staff</div>
          <div className="text-2xl font-bold text-white mt-1">{totalStaff}</div>
        </div>

        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-xs text-gray-400 font-medium">On Duty</div>
          <div className="text-2xl font-bold text-[#00E599] mt-1">{onDutyCount}</div>
        </div>

        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-xs text-gray-400 font-medium">On Leave</div>
          <div className="text-2xl font-bold text-[#F59E0B] mt-1">{onLeaveCount}</div>
        </div>

        <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl">
          <div className="text-xs text-gray-400 font-medium">Monthly Payroll</div>
          <div className="text-2xl font-bold text-[#00E599] mt-1">${totalPayroll.toLocaleString()}</div>
        </div>
      </div>

      {/* Staff Roster 2-Column Grid matching Screenshot 3 */}
      {tab === 'roster' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staff.map((member) => {
            const isActive = member.status === 'Active';

            return (
              <div
                key={member.id}
                className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-4.5 flex items-center justify-between hover:border-[#2C3B43] transition-all"
              >
                {/* Left Employee Info */}
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#0D2D20] text-[#00E599] font-bold text-xs flex items-center justify-center border border-[#14563E] shrink-0">
                    {member.initials}
                  </div>

                  <div>
                    <div className="text-sm font-bold text-white leading-tight">
                      {member.name}
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5 font-medium">
                      {member.role}
                    </div>
                    
                    {/* Star Rating */}
                    <div className="flex items-center gap-0.5 mt-1.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < member.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Shift & Salary */}
                <div className="text-right flex flex-col items-end gap-1">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? 'bg-[#0D2D20] text-[#00E599] border border-[#14563E]'
                      : 'bg-[#2E220D] text-[#FBBF24] border border-[#5B4011]'
                  }`}>
                    {member.status}
                  </span>

                  <div className="text-[11px] text-gray-400 mt-1 font-medium">
                    {member.shift}
                  </div>

                  <div className="text-xs font-bold text-[#00E599]">
                    ${member.salary.toLocaleString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Payroll Table */
        <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="text-gray-500 uppercase text-[10px] tracking-wider border-b border-[#1A2328] bg-[#0E1315]">
                <tr>
                  <th className="py-3 px-4">EMPLOYEE</th>
                  <th className="py-3 px-4">DEPARTMENT / ROLE</th>
                  <th className="py-3 px-4">STATUS</th>
                  <th className="py-3 px-4">BASE SALARY</th>
                  <th className="py-3 px-4">SERVICE CHARGE BONUS</th>
                  <th className="py-3 px-4">NET PAYABLE</th>
                  <th className="py-3 px-4 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A2328]">
                {staff.map(member => (
                  <tr key={member.id} className="hover:bg-[#151D21] transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">{member.name}</td>
                    <td className="py-3.5 px-4 text-gray-400">{member.role}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0D2D20] text-[#00E599]">
                        {member.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-200">${member.salary}</td>
                    <td className="py-3.5 px-4 font-medium text-[#00E599]">+${Math.round(member.salary * 0.1)}</td>
                    <td className="py-3.5 px-4 font-bold text-[#00E599]">${Math.round(member.salary * 1.1)}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => addToast('Payslip Issued', `Payslip generated for ${member.name}`, 'success')}
                        className="text-xs text-[#00E599] hover:underline font-semibold"
                      >
                        Generate Slip
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
