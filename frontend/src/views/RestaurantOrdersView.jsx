import React, { useState } from 'react';
import { 
  UtensilsCrossed, 
  Plus, 
  Flame, 
  Clock, 
  ShoppingCart, 
  CreditCard, 
  Trash2, 
  RotateCcw, 
  Check, 
  X, 
  Receipt, 
  DollarSign, 
  AlertCircle,
  FileText,
  CheckCircle2,
  Tag,
  ShoppingBag
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const RestaurantOrdersView = () => {
  const { 
    tables, 
    kitchenCards, 
    menuItems, 
    voidLogs, 
    expenses,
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
    setPayingTable,
    setVoidingTable,
    deleteTable,
    deleteMenuItem,
    setIsAddMenuItemOpen,
    setIsAddTableOpen,
    setIsAddExpenseOpen,
    restaurantTab,
    setRestaurantTab
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

  const filteredMenu = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(m => m.category.toLowerCase() === selectedCategory.toLowerCase());

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="space-y-5">
      {/* Top Header & Sub-Navigation Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Restaurant Orders</h1>
          <p className="text-xs text-gray-400 mt-1">Live table management, order builder & kitchen</p>
        </div>

        {/* 6 View Switcher Pills */}
        <div className="flex items-center gap-2 bg-[#12181B] p-1.5 rounded-full border border-[#1E272C] overflow-x-auto custom-scrollbar">
          {/* Expense Button */}
          <button
            onClick={() => setIsAddExpenseOpen(true)}
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-400 bg-[#261E10] border border-[#523A16] hover:bg-[#382B17] flex items-center gap-1.5 transition-all"
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>Expense</span>
          </button>

          <button
            onClick={() => setRestaurantTab('builder')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              restaurantTab === 'builder'
                ? 'bg-[#00E599] text-black font-bold shadow-glow-brand-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Order Builder
          </button>

          <button
            onClick={() => setRestaurantTab('tables')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              restaurantTab === 'tables'
                ? 'bg-[#00E599] text-black font-bold shadow-glow-brand-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Tables
          </button>

          <button
            onClick={() => setRestaurantTab('kitchen')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              restaurantTab === 'kitchen'
                ? 'bg-[#00E599] text-black font-bold shadow-glow-brand-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Kitchen
          </button>

          <button
            onClick={() => setRestaurantTab('menu')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              restaurantTab === 'menu'
                ? 'bg-[#00E599] text-black font-bold shadow-glow-brand-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Menu
          </button>

          <button
            onClick={() => setRestaurantTab('void')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              restaurantTab === 'void'
                ? 'bg-[#00E599] text-black font-bold shadow-glow-brand-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Void Log
          </button>
        </div>
      </div>

      {/* ============================================================
          TAB 1: ORDER BUILDER (Matching Image 2)
      ============================================================ */}
      {restaurantTab === 'builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Order Setup & Menu Grid */}
          <div className="lg:col-span-2 space-y-4">
            {/* Top Order Type & Table Selector */}
            <div className="p-4 bg-[#12181B] border border-[#1E272C] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
                  ORDER TYPE
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setOrderType('Table Dining')}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                      orderType === 'Table Dining'
                        ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]'
                        : 'bg-[#151C20] border-[#222D33] text-gray-400'
                    }`}
                  >
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                    Table Dining
                  </button>

                  <button
                    onClick={() => setOrderType('Takeaway')}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                      orderType === 'Takeaway'
                        ? 'bg-[#0E2D22] border-[#00E599] text-[#00E599]'
                        : 'bg-[#151C20] border-[#222D33] text-gray-400'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Takeaway
                  </button>
                </div>
              </div>

              <div className="flex-1 w-full">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
                  ASSIGN TO TABLE
                </label>
                <select
                  value={cartTable}
                  onChange={(e) => setCartTable(e.target.value)}
                  className="w-full h-9 bg-[#151C20] text-xs text-white px-3 rounded-xl border border-[#222D33] focus:outline-none focus:border-[#00E599]"
                >
                  <option value="">— Select table —</option>
                  {tables.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.status}) {t.server ? `· ${t.server}` : ''}
                    </option>
                  ))}
                  <option value="Room 102">Room 102 (Sophea Chann)</option>
                  <option value="Room 104">Room 104 (David Nguyen)</option>
                  <option value="Room 201">Room 201 (James Holt)</option>
                  <option value="Room 204">Room 204 (Vannak Pich)</option>
                </select>
              </div>
            </div>

            {/* Menu Categories Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#00E599] text-black shadow-glow-brand-sm'
                        : 'bg-[#12181B] text-gray-400 hover:text-white border border-[#1E272C]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setIsAddMenuItemOpen(true)}
                className="px-3.5 py-1.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-glow-brand-sm"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>Add Item</span>
              </button>
            </div>

            {/* 3-Column Menu Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-4 flex flex-col justify-between hover:border-[#2C3B43] transition-all group relative min-h-[120px]"
                >
                  <div>
                    <div className="w-7 h-7 rounded-full bg-[#0E3524] text-[#00E599] flex items-center justify-center border border-[#16553B] mb-2.5">
                      <UtensilsCrossed className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-sm font-bold text-white group-hover:text-[#00E599] transition-colors">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-gray-500 mt-0.5">{item.category}</div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#00E599]">${item.price}</span>

                    <button
                      onClick={() => addToCart(item)}
                      className="px-3 py-1 bg-[#0E2D22] hover:bg-[#00E599] hover:text-black text-[#00E599] border border-[#14563E] rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add to Order</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Active Order Cart (Matching Screenshot 2) */}
          <div className="space-y-4">
            <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 flex flex-col justify-between min-h-[500px]">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#1B2327]">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4 text-[#00E599]" />
                    <h2 className="text-sm font-bold text-white">Active Order</h2>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0D2D20] text-[#00E599] border border-[#14563E]">
                    {cartTable || 'No table'}
                  </span>
                </div>

                {/* Cart Items List */}
                {cartItems.length === 0 ? (
                  <div className="py-20 text-center flex flex-col items-center justify-center text-gray-500 space-y-2">
                    <ShoppingCart className="w-8 h-8 stroke-1 text-gray-600" />
                    <span className="text-xs">Click menu items to add</span>
                  </div>
                ) : (
                  <div className="mt-3 space-y-2.5 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
                    {cartItems.map(item => (
                      <div key={item.id} className="p-3 bg-[#151C20] border border-[#202B31] rounded-xl flex items-center justify-between">
                        <div className="flex-1 min-w-0 pr-2">
                          <div className="text-xs font-semibold text-white truncate">{item.name}</div>
                          <div className="text-[11px] text-gray-400">${item.price} each</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateCartQty(item.id, -1)}
                            className="w-6 h-6 rounded-lg bg-[#1D262C] text-gray-300 hover:text-white flex items-center justify-center text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold text-white w-4 text-center">{item.qty}</span>
                          <button
                            onClick={() => updateCartQty(item.id, 1)}
                            className="w-6 h-6 rounded-lg bg-[#1D262C] text-gray-300 hover:text-white flex items-center justify-center text-xs font-bold"
                          >
                            +
                          </button>
                          <span className="text-xs font-bold text-[#00E599] ml-2 w-10 text-right">
                            ${item.price * item.qty}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Summary & Actions */}
              {cartItems.length > 0 && (
                <div className="pt-4 border-t border-[#1B2327] space-y-3">
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span className="text-white font-semibold">${cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Service Charge (5%)</span>
                      <span className="text-gray-300">${Math.round(cartTotal * 0.05)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-white pt-1 border-t border-[#1F2A30]">
                      <span>Total Amount</span>
                      <span className="text-[#00E599] font-black">${Math.round(cartTotal * 1.05)}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={clearCart}
                      className="px-3 py-2 bg-[#1C1518] hover:bg-[#2A161A] text-rose-400 border border-rose-900/40 rounded-xl text-xs font-semibold transition-colors"
                    >
                      Clear
                    </button>

                    <button
                      onClick={submitCartOrder}
                      className="px-3 py-2 bg-[#00E599] hover:bg-[#00C882] text-black rounded-xl text-xs font-bold shadow-glow-brand flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>Send to Kitchen</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 2: TABLES (Matching Image 3)
      ============================================================ */}
      {restaurantTab === 'tables' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400 font-medium">6 active · 1 pay later</span>

            <button
              onClick={() => setIsAddTableOpen(true)}
              className="px-4 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-full flex items-center gap-1.5 shadow-glow-brand"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>New Table</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {tables.map((tbl) => {
              const isAvailable = tbl.status === 'Available';
              const isOrdering = tbl.status === 'Ordering';
              const isCooking = tbl.status === 'Cooking';
              const isPayLater = tbl.status === 'Pay Later';
              const isServed = tbl.status === 'Served';
              const isReadyBill = tbl.status === 'Ready Bill';

              return (
                <div
                  key={tbl.id}
                  className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-4 flex flex-col justify-between hover:border-[#2C3B43] transition-all min-h-[160px]"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="text-base font-bold text-white">{tbl.name}</div>
                      
                      {/* Status Badges matching Screenshot 3 */}
                      <div>
                        {isOrdering && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#2E220D] text-[#FBBF24] border border-[#5B4011]">
                            Ordering
                          </span>
                        )}
                        {isCooking && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#331D0E] text-amber-500 border border-[#663A1C]">
                            Cooking
                          </span>
                        )}
                        {isPayLater && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0F2A38] text-cyan-400 border border-[#16485E]">
                            Pay Later
                          </span>
                        )}
                        {isServed && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#142B23] text-emerald-400 border border-[#1E5240]">
                            Served
                          </span>
                        )}
                        {isReadyBill && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#291838] text-purple-400 border border-[#502B73]">
                            Ready Bill
                          </span>
                        )}
                        {isAvailable && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0D2D20] text-[#00E599] border border-[#14563E]">
                            Available
                          </span>
                        )}
                      </div>
                    </div>

                    {isAvailable ? (
                      <div className="mt-3 text-xs text-gray-500">No active orders</div>
                    ) : (
                      <div className="mt-2 space-y-1">
                        <div className="text-xs text-gray-400">
                          {tbl.itemCount} item(s) · {tbl.server}
                        </div>
                        <div className="text-lg font-bold text-[#00E599]">${tbl.total}</div>
                        {tbl.billOpen && (
                          <div className="inline-flex items-center gap-1 px-2 py-0.2 rounded-md bg-[#0F2A38] text-cyan-400 text-[10px] font-semibold">
                            ● Bill open
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions matching Screenshot 3 */}
                  <div className="mt-4 pt-3 border-t border-[#1B2327] flex items-center justify-between">
                    {isAvailable ? (
                      <button
                        onClick={() => deleteTable(tbl.id)}
                        className="p-1.5 text-rose-500 hover:text-rose-400 hover:bg-[#201518] rounded-lg transition-colors ml-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 w-full">
                        <button
                          onClick={() => setPayingTable(tbl)}
                          className="flex-1 py-1.5 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl transition-all text-center"
                        >
                          Pay Now
                        </button>

                        <button
                          onClick={() => setVoidingTable(tbl)}
                          className="px-2.5 py-1.5 bg-[#2E220D] hover:bg-[#453313] text-amber-400 border border-[#5B4011] rounded-xl text-xs font-semibold flex items-center gap-1 transition-all"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Void</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 3: KITCHEN CHEF VIEW (Matching Image 4)
      ============================================================ */}
      {restaurantTab === 'kitchen' && (
        <div className="space-y-4">
          {/* Top Chef Notice Banner */}
          <div className="p-3.5 px-4 bg-[#23180D] border border-[#593914] rounded-2xl flex items-center justify-between text-amber-400 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Kitchen View — Chef only. Confirm when ready, Reject if unable to prepare.</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#3B2610] text-amber-300 text-[11px] font-bold">
              {kitchenCards.length} active
            </span>
          </div>

          {/* Kitchen Order Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kitchenCards.map((card) => (
              <div
                key={card.tableId}
                className="bg-[#12181B] border border-[#1E272C] rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-[#2C3B43] transition-all"
              >
                <div>
                  <div className="flex items-start justify-between pb-3 border-b border-[#1B2327]">
                    <div>
                      <div className="text-lg font-bold text-white">{card.tableId}</div>
                      <div className="text-xs text-gray-400 mt-0.5">Server: {card.server}</div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#2E220D] text-[#FBBF24] border border-[#5B4011]">
                      {card.status}
                    </span>
                  </div>

                  {/* Order Items List */}
                  <div className="space-y-2 mt-4">
                    {card.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-[#151C20] border border-[#202B31] rounded-xl flex items-center gap-3 text-sm font-semibold text-white"
                      >
                        <span className="w-6 h-6 rounded-lg bg-[#243138] text-amber-400 text-xs font-black flex items-center justify-center">
                          {item.qty}
                        </span>
                        <span>{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Big Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => confirmKitchenCard(card.tableId)}
                    className="py-3 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-xl shadow-glow-brand flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Confirm</span>
                  </button>

                  <button
                    onClick={() => rejectKitchenCard(card.tableId)}
                    className="py-3 bg-[#241518] hover:bg-[#381B20] text-rose-400 border border-rose-900/60 font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {kitchenCards.length === 0 && (
            <div className="py-20 text-center bg-[#12181B] rounded-2xl border border-[#1E272C] text-gray-400 text-xs">
              All kitchen orders prepared and served! No tickets pending.
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          TAB 4: MENU MANAGEMENT (Matching Image 5)
      ============================================================ */}
      {restaurantTab === 'menu' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400 font-medium">{menuItems.length} items</span>

            <button
              onClick={() => setIsAddMenuItemOpen(true)}
              className="px-4 py-2 bg-[#00E599] hover:bg-[#00C882] text-black font-bold text-xs rounded-full flex items-center gap-1.5 shadow-glow-brand"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Item</span>
            </button>
          </div>

          {/* Menu Table */}
          <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="text-gray-500 uppercase text-[10px] tracking-wider border-b border-[#1A2328] bg-[#0E1315]">
                  <tr>
                    <th className="py-3 px-4">ITEM</th>
                    <th className="py-3 px-4">CATEGORY</th>
                    <th className="py-3 px-4">PRICE</th>
                    <th className="py-3 px-4">ORDERS</th>
                    <th className="py-3 px-4">REVENUE</th>
                    <th className="py-3 px-4 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A2328]">
                  {menuItems.map(item => (
                    <tr key={item.id} className="hover:bg-[#151D21] transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-white">{item.name}</td>
                      <td className="py-3.5 px-4 text-gray-400">{item.category}</td>
                      <td className="py-3.5 px-4 font-bold text-[#00E599]">${item.price}</td>
                      <td className="py-3.5 px-4 font-semibold text-gray-200">{item.orders}</td>
                      <td className="py-3.5 px-4 font-bold text-[#00E599]">${item.revenue.toLocaleString()}</td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => deleteMenuItem(item.id)}
                          className="p-1 text-rose-500 hover:text-rose-400 hover:bg-[#201518] rounded-lg transition-colors"
                          title="Delete Item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          TAB 5: VOID LOG
      ============================================================ */}
      {restaurantTab === 'void' && (
        <div className="space-y-4">
          <div className="bg-[#12181B] border border-[#1E272C] rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-[#1A2328] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Void Order Audit Log</h2>
              <span className="text-xs text-gray-400">{voidLogs.length} records</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="text-gray-500 uppercase text-[10px] tracking-wider border-b border-[#1A2328] bg-[#0E1315]">
                  <tr>
                    <th className="py-3 px-4">TABLE</th>
                    <th className="py-3 px-4">ITEMS VOIDED</th>
                    <th className="py-3 px-4">AMOUNT</th>
                    <th className="py-3 px-4">REASON</th>
                    <th className="py-3 px-4">SERVER</th>
                    <th className="py-3 px-4">TIMESTAMP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A2328]">
                  {voidLogs.map(log => (
                    <tr key={log.id} className="hover:bg-[#151D21] transition-colors">
                      <td className="py-3 px-4 font-bold text-amber-400">{log.table}</td>
                      <td className="py-3 px-4 font-medium text-white">{log.item}</td>
                      <td className="py-3 px-4 font-bold text-rose-400">{log.amount}</td>
                      <td className="py-3 px-4 text-gray-300 italic">{log.reason}</td>
                      <td className="py-3 px-4 text-gray-400">{log.server}</td>
                      <td className="py-3 px-4 text-gray-500 text-[11px]">{log.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
