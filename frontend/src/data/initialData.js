export const initialRooms = [
  // Floor 1
  { id: '101', number: '101', type: 'Standard', floor: 1, price: 85, status: 'available', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0 },
  { id: '102', number: '102', type: 'Deluxe', floor: 1, price: 145, status: 'occupied', guest: 'Sophea Chann', phone: '+855 12 345 678', email: 'sophea.chann@gmail.com', dates: '04 Jul 2026 → 08 Jul 2026', checkIn: '2026-07-04', checkOut: '2026-07-08', deposit: 336, total: 560, paymentMethod: 'Visa / Card' },
  { id: '103', number: '103', type: 'Standard', floor: 1, price: 85, status: 'reserved', guest: 'Maly Ros', phone: '+855 98 765 432', email: 'maly.ros@outlook.com', dates: '05 Jul 2026 → 07 Jul 2026', checkIn: '2026-07-05', checkOut: '2026-07-07', deposit: 51, total: 170, paymentMethod: 'Cash' },
  { id: '104', number: '104', type: 'Suite', floor: 1, price: 280, status: 'occupied', guest: 'David Nguyen', phone: '+84 90 123 4567', email: 'david.nguyen@techcorp.com', dates: '03 Jul 2026 → 06 Jul 2026', checkIn: '2026-07-03', checkOut: '2026-07-06', deposit: 252, total: 840, paymentMethod: 'Bank Transfer' },
  { id: '105', number: '105', type: 'Standard', floor: 1, price: 85, status: 'available', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0 },
  { id: '106', number: '106', type: 'Deluxe', floor: 1, price: 145, status: 'maintenance', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0, notes: 'AC overhaul & filter maintenance' },

  // Floor 2
  { id: '201', number: '201', type: 'Deluxe', floor: 2, price: 145, status: 'occupied', guest: 'James Holt', phone: '+1 415 555 0123', email: 'james.holt@traveler.io', dates: '06 Jul 2026 → 10 Jul 2026', checkIn: '2026-07-06', checkOut: '2026-07-10', deposit: 174, total: 580, paymentMethod: 'Visa / Card' },
  { id: '202', number: '202', type: 'Standard', floor: 2, price: 85, status: 'available', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0 },
  { id: '203', number: '203', type: 'Standard', floor: 2, price: 85, status: 'reserved', guest: 'Maly Ros', phone: '+855 98 765 432', email: 'maly.ros@outlook.com', dates: '05 Jul 2026 → 07 Jul 2026', checkIn: '2026-07-05', checkOut: '2026-07-07', deposit: 51, total: 170, paymentMethod: 'Cash' },
  { id: '204', number: '204', type: 'Suite', floor: 2, price: 280, status: 'occupied', guest: 'Vannak Pich', phone: '+855 70 456 789', email: 'vannak.pich@investments.kh', dates: '02 Jul 2026 → 05 Jul 2026', checkIn: '2026-07-02', checkOut: '2026-07-05', deposit: 252, total: 840, paymentMethod: 'Cash' },
  { id: '205', number: '205', type: 'Deluxe', floor: 2, price: 145, status: 'available', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0 },
  { id: '206', number: '206', type: 'Standard', floor: 2, price: 85, status: 'occupied', guest: 'Elena Rostova', phone: '+855 92 114 477', email: 'elena.rostova@gmail.com', dates: '02 Jul 2026 → 07 Jul 2026', checkIn: '2026-07-02', checkOut: '2026-07-07', deposit: 127.5, total: 425, paymentMethod: 'Visa / Card' },

  // Floor 3
  { id: '301', number: '301', type: 'Standard', floor: 3, price: 85, status: 'reserved', guest: 'Dara Sam', phone: '+855 89 443 322', email: 'dara.sam@fintech.kh', dates: '09 Jul 2026 → 14 Jul 2026', checkIn: '2026-07-09', checkOut: '2026-07-14', deposit: 127.5, total: 425, paymentMethod: 'Bank Transfer' },
  { id: '302', number: '302', type: 'Standard', floor: 3, price: 85, status: 'available', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0 },
  { id: '303', number: '303', type: 'Deluxe', floor: 3, price: 145, status: 'occupied', guest: 'Kosal Chea', phone: '+855 77 665 544', email: 'kosal.chea@trade.kh', dates: '01 Jul 2026 → 06 Jul 2026', checkIn: '2026-07-01', checkOut: '2026-07-06', deposit: 217.5, total: 725, paymentMethod: 'Visa / Card' },
  { id: '304', number: '304', type: 'Suite', floor: 3, price: 280, status: 'maintenance', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0, notes: 'Jacuzzi pipe inspection & valve check' },
  { id: '305', number: '305', type: 'Standard', floor: 3, price: 85, status: 'available', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0 },
  { id: '306', number: '306', type: 'Deluxe', floor: 3, price: 145, status: 'reserved', guest: 'Mealea Heng', phone: '+855 10 332 211', email: 'mealea.heng@design.kh', dates: '10 Jul 2026 → 15 Jul 2026', checkIn: '2026-07-10', checkOut: '2026-07-15', deposit: 217.5, total: 725, paymentMethod: 'Bank Transfer' },

  // Floor 4
  { id: '401', number: '401', type: 'Suite', floor: 4, price: 280, status: 'occupied', guest: 'Michael Chang', phone: '+855 93 887 766', email: 'm.chang@singapore.sg', dates: '04 Jul 2026 → 09 Jul 2026', checkIn: '2026-07-04', checkOut: '2026-07-09', deposit: 420, total: 1400, paymentMethod: 'Visa / Card' },
  { id: '402', number: '402', type: 'Deluxe', floor: 4, price: 145, status: 'available', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0 },
  { id: '403', number: '403', type: 'Suite', floor: 4, price: 280, status: 'occupied', guest: 'Rath Sreypov', phone: '+855 12 998 877', email: 'sreypov.rath@art.kh', dates: '03 Jul 2026 → 08 Jul 2026', checkIn: '2026-07-03', checkOut: '2026-07-08', deposit: 420, total: 1400, paymentMethod: 'Visa / Card' },
  { id: '404', number: '404', type: 'Standard', floor: 4, price: 85, status: 'available', guest: null, phone: '', email: '', dates: '', checkIn: '', checkOut: '', deposit: 0 },
  { id: '405', number: '405', type: 'Deluxe', floor: 4, price: 145, status: 'reserved', guest: 'Thierry Laurent', phone: '+855 85 441 122', email: 't.laurent@paris.fr', dates: '07 Jul 2026 → 12 Jul 2026', checkIn: '2026-07-07', checkOut: '2026-07-12', deposit: 217.5, total: 725, paymentMethod: 'Bank Transfer' },
  { id: '406', number: '406', type: 'Suite', floor: 4, price: 280, status: 'occupied', guest: 'Socheata Kim', phone: '+855 16 778 899', email: 'socheata.kim@law.kh', dates: '02 Jul 2026 → 06 Jul 2026', checkIn: '2026-07-02', checkOut: '2026-07-06', deposit: 336, total: 1120, paymentMethod: 'Cash' },
];

export const initialRecentReservations = [
  { id: 'res-1', initials: 'SC', guest: 'Sophea Chann', phone: '+855 12 345 678', resourceType: 'room', resource: 'Deluxe 102', checkIn: '04 Jul 2026', checkOut: '08 Jul 2026', paid: 336, total: 560, paymentMethod: 'Visa / Card', status: 'Confirmed' },
  { id: 'res-2', initials: 'MR', guest: 'Maly Ros', phone: '+855 98 765 432', resourceType: 'room', resource: 'Standard 203', checkIn: '05 Jul 2026', checkOut: '07 Jul 2026', paid: 51, total: 170, paymentMethod: 'Cash', status: 'Pending Deposit' },
  { id: 'res-3', initials: 'DN', guest: 'David Nguyen', phone: '+84 90 123 4567', resourceType: 'room', resource: 'Suite 104', checkIn: '03 Jul 2026', checkOut: '06 Jul 2026', paid: 252, total: 840, paymentMethod: 'Bank Transfer', status: 'Overdue' },
  { id: 'res-4', initials: 'LK', guest: 'Lina Keo', phone: '+855 17 234 567', resourceType: 'table', resource: 'Table T-08', checkIn: '04 Jul 2026', checkOut: 'Same day', paid: 97, total: 97, paymentMethod: 'Visa / Card', status: 'Confirmed' },
  { id: 'res-5', initials: 'JH', guest: 'James Holt', phone: '+1 415 555 0123', resourceType: 'room', resource: 'Deluxe 201', checkIn: '06 Jul 2026', checkOut: '10 Jul 2026', paid: 174, total: 580, paymentMethod: 'Visa / Card', status: 'Pending Deposit' },
  { id: 'res-6', initials: 'VP', guest: 'Vannak Pich', phone: '+855 70 456 789', resourceType: 'room', resource: 'Suite 204', checkIn: '02 Jul 2026', checkOut: '05 Jul 2026', paid: 252, total: 840, paymentMethod: 'Cash', status: 'Overdue' }
];

export const initialOrders = [
  { id: 'K-041', item: 'Grilled Sea Bass', table: 'T-07', time: '8m', status: 'cooking', price: 28, notes: 'Medium rare, lemon butter sauce on side' },
  { id: 'K-042', item: 'Beef Tenderloin', table: 'T-12', time: '12m', status: 'cooking', price: 45, notes: 'Medium, truffle mashed potatoes' },
  { id: 'K-043', item: 'Mushroom Risotto', table: 'T-03', time: 'Ready', status: 'ready', price: 22, notes: 'Extra parmesan' },
  { id: 'K-044', item: 'Caesar Salad', table: 'T-09', time: 'Ready', status: 'ready', price: 14, notes: 'Anchovies included' },
  { id: 'K-045', item: 'Lobster Bisque', table: 'T-05', time: '5m', status: 'cooking', price: 18, notes: 'Warm sourdough' },
  { id: 'K-046', item: 'Choc. Fondant', table: 'T-11', time: 'Ready', status: 'ready', price: 12, notes: 'Vanilla bean gelato' },
];

export const initialTables = [
  { id: 'T-01', name: 'T-01', server: 'Dara', itemCount: 3, total: 70, status: 'Ordering', billOpen: false, items: [{ name: 'Caesar Salad', qty: 1, price: 14 }, { name: 'Lobster Bisque', qty: 1, price: 18 }, { name: 'House Red Wine', qty: 1, price: 38 }] },
  { id: 'T-03', name: 'T-03', server: 'Sophea', itemCount: 2, total: 50, status: 'Cooking', billOpen: false, items: [{ name: 'Grilled Sea Bass', qty: 1, price: 28 }, { name: 'Mushroom Risotto', qty: 1, price: 22 }] },
  { id: 'T-05', name: 'T-05', server: 'Mony', itemCount: 2, total: 121, status: 'Pay Later', billOpen: true, items: [{ name: 'Beef Tenderloin', qty: 2, price: 45 }, { name: 'House Red Wine', qty: 1, price: 31 }] },
  { id: 'T-07', name: 'T-07', server: 'Dara', itemCount: 4, total: 129, status: 'Served', billOpen: false, items: [{ name: 'Grilled Sea Bass', qty: 2, price: 28 }, { name: 'Lobster Bisque', qty: 2, price: 18 }, { name: 'Mango Juice', qty: 3, price: 7 }, { name: 'Choc. Fondant', qty: 1, price: 12 }] },
  { id: 'T-09', name: 'T-09', server: 'Lina', itemCount: 3, total: 53, status: 'Ready Bill', billOpen: false, items: [{ name: 'Caesar Salad', qty: 2, price: 14 }, { name: 'Lobster Bisque', qty: 1, price: 18 }, { name: 'Mango Juice', qty: 1, price: 7 }] },
  { id: 'T-11', name: 'T-11', server: 'Unassigned', itemCount: 0, total: 0, status: 'Available', billOpen: false, items: [] },
  { id: 'T-12', name: 'T-12', server: 'Mony', itemCount: 1, total: 45, status: 'Ordering', billOpen: false, items: [{ name: 'Beef Tenderloin', qty: 1, price: 45 }] },
  { id: 'T-14', name: 'T-14', server: 'Unassigned', itemCount: 0, total: 0, status: 'Available', billOpen: false, items: [] }
];

export const initialKitchenQueueCards = [
  { tableId: 'T-01', server: 'Dara', status: 'Ordering', items: [{ qty: 1, name: 'Caesar Salad' }, { qty: 1, name: 'Lobster Bisque' }, { qty: 1, name: 'House Red Wine' }] },
  { tableId: 'T-03', server: 'Sophea', status: 'Cooking', items: [{ qty: 1, name: 'Grilled Sea Bass' }, { qty: 1, name: 'Mushroom Risotto' }] },
  { tableId: 'T-12', server: 'Mony', status: 'Ordering', items: [{ qty: 1, name: 'Beef Tenderloin' }] }
];

export const initialMenuItems = [
  { id: 'm1', name: 'Grilled Sea Bass', category: 'Mains', price: 28, orders: 14, revenue: 392, prepTime: '15m' },
  { id: 'm2', name: 'Beef Tenderloin', category: 'Mains', price: 45, orders: 9, revenue: 405, prepTime: '20m' },
  { id: 'm3', name: 'Mushroom Risotto', category: 'Mains', price: 22, orders: 17, revenue: 374, prepTime: '18m' },
  { id: 'm4', name: 'Caesar Salad', category: 'Starters', price: 14, orders: 23, revenue: 322, prepTime: '8m' },
  { id: 'm5', name: 'Lobster Bisque', category: 'Starters', price: 18, orders: 11, revenue: 198, prepTime: '12m' },
  { id: 'm6', name: 'Choc. Fondant', category: 'Desserts', price: 12, orders: 19, revenue: 228, prepTime: '14m' },
  { id: 'm7', name: 'House Red Wine', category: 'Drinks', price: 38, orders: 31, revenue: 1178, prepTime: '3m' },
  { id: 'm8', name: 'Mango Juice', category: 'Drinks', price: 7, orders: 28, revenue: 196, prepTime: '4m' },
];

export const initialVoidLogs = [
  { id: 'v-1', table: 'T-02', item: 'Kampot Pepper Crab', amount: '$52', reason: 'Customer changed mind before preparation', server: 'Dara', time: '05 Jul 2026, 12:30' },
  { id: 'v-2', table: 'T-08', item: 'Champagne Flute', amount: '$26', reason: 'Order duplicate entry by staff', server: 'Lina', time: '05 Jul 2026, 14:15' },
];

export const initialExpenses = [
  { id: 'exp-1', title: 'Fresh Seafood Catch (Kampot Sea Bass & Crab)', category: 'Ingredients', amount: 480, date: '05 Jul 2026', authorizedBy: 'Chef Dara' },
  { id: 'exp-2', title: 'Wine & Spirits Restock (Domaine Baron)', category: 'Bar', amount: 1250, date: '04 Jul 2026', authorizedBy: 'Kin Rothana' },
  { id: 'exp-3', title: 'Organic Farm Vegetables & Truffles', category: 'Kitchen', amount: 320, date: '04 Jul 2026', authorizedBy: 'Chef Dara' },
];

// INVENTORY matching Screenshot 1 exactly
export const initialInventory = [
  { id: 'INV-001', name: 'Premium Bed Linen Set', category: 'Housekeeping', qty: 48, minStock: '20 sets', unitCost: 45, status: 'In Stock', maxCap: 50 },
  { id: 'INV-002', name: 'Shampoo (500ml)', category: 'Toiletries', qty: 12, minStock: '50 bottles', unitCost: 4.5, status: 'Low Stock', maxCap: 60 },
  { id: 'INV-003', name: 'Towels — Bath', category: 'Housekeeping', qty: 95, minStock: '40 pcs', unitCost: 18, status: 'In Stock', maxCap: 100 },
  { id: 'INV-004', name: 'Cooking Oil (5L)', category: 'Kitchen', qty: 6, minStock: '15 cans', unitCost: 22, status: 'Critical', maxCap: 20 },
  { id: 'INV-005', name: 'Basmati Rice (25kg)', category: 'Kitchen', qty: 3, minStock: '10 bags', unitCost: 38, status: 'Critical', maxCap: 15 },
  { id: 'INV-006', name: 'Red Wine — House', category: 'Bar', qty: 24, minStock: '12 bottles', unitCost: 28, status: 'In Stock', maxCap: 30 },
  { id: 'INV-007', name: 'Espresso Beans (1kg)', category: 'Bar', qty: 8, minStock: '10 bags', unitCost: 32, status: 'Low Stock', maxCap: 15 },
  { id: 'INV-008', name: 'Cleaning Detergent', category: 'Housekeeping', qty: 30, minStock: '20 bottles', unitCost: 8, status: 'In Stock', maxCap: 35 },
];

// STAFF matching Screenshot 3 exactly
export const initialStaff = [
  { id: 'st-1', initials: 'KR', name: 'Kin Rothana', role: 'General Manager · Management', rating: 5, status: 'Active', shift: 'In: 08:00', salary: 3200 },
  { id: 'st-2', initials: 'DC', name: 'Dara Chheang', role: 'Head Chef · Kitchen', rating: 5, status: 'Active', shift: 'In: 07:30', salary: 2100 },
  { id: 'st-3', initials: 'SM', name: 'Sophea Mao', role: 'Receptionist · Front Desk', rating: 4, status: 'Active', shift: 'In: 08:00', salary: 950 },
  { id: 'st-4', initials: 'MV', name: 'Mony Vann', role: 'Waiter · Restaurant', rating: 4, status: 'Active', shift: 'In: 10:00', salary: 750 },
  { id: 'st-5', initials: 'LC', name: 'Lina Chhun', role: 'Housekeeper · Housekeeping', rating: 4, status: 'Leave', shift: 'In: —', salary: 680 },
  { id: 'st-6', initials: 'RK', name: 'Rithy Keo', role: 'Bartender · Bar', rating: 4, status: 'Active', shift: 'In: 14:00', salary: 820 },
  { id: 'st-7', initials: 'CR', name: 'Chanthy Ros', role: 'Security Guard · Security', rating: 4, status: 'Active', shift: 'In: 06:00', salary: 700 },
  { id: 'st-8', initials: 'VS', name: 'Vanna Seng', role: 'Accountant · Finance', rating: 5, status: 'Active', shift: 'In: 08:30', salary: 1350 },
];

export const initialLogs = [
  { id: 'log-1', type: 'booking', title: 'Booking confirmed', description: 'Vannak Pich · Suite 204', timestamp: '30 Jun 2026, 10:00', iconType: 'confirmed' },
  { id: 'log-2', type: 'booking', title: 'Booking confirmed', description: 'David Nguyen · Suite 104', timestamp: '29 Jun 2026, 16:00', iconType: 'confirmed' },
  { id: 'log-3', type: 'checkin', title: 'Guest checked in', description: 'Sophea Chann · Deluxe 102', timestamp: '04 Jul 2026, 14:00', iconType: 'checkin' },
  { id: 'log-4', type: 'booking', title: 'Booking confirmed', description: 'James Holt · Deluxe 201', timestamp: '04 Jul 2026, 11:20', iconType: 'confirmed' },
  { id: 'log-5', type: 'checkin', title: 'Guest checked in', description: 'David Nguyen · Suite 104', timestamp: '03 Jul 2026, 15:00', iconType: 'checkin' },
  { id: 'log-6', type: 'booking', title: 'Booking confirmed', description: 'Maly Ros · Standard 103', timestamp: '03 Jul 2026, 12:00', iconType: 'confirmed' },
];

export const revenueAnalyticsData = [
  { month: 'Jan', income: 48000, expenses: 28000 },
  { month: 'Feb', income: 54000, expenses: 31000 },
  { month: 'Mar', income: 61000, expenses: 34000 },
  { month: 'Apr', income: 59000, expenses: 33000 },
  { month: 'May', income: 67000, expenses: 36000 },
  { month: 'Jun', income: 78000, expenses: 41000 },
  { month: 'Jul', income: 72400, expenses: 38500 },
];

export const customerList = [
  { id: 'c-1', name: 'Sophea Chann', email: 'sophea.chann@gmail.com', phone: '+855 12 345 678', vip: true, totalVisits: 6, totalSpent: '$4,280', lastRoom: 'Deluxe 102' },
  { id: 'c-2', name: 'David Nguyen', email: 'david.nguyen@techcorp.com', phone: '+84 90 123 4567', vip: true, totalVisits: 9, totalSpent: '$8,940', lastRoom: 'Suite 104' },
  { id: 'c-3', name: 'James Holt', email: 'james.holt@traveler.io', phone: '+1 415 555 0123', vip: false, totalVisits: 2, totalSpent: '$1,160', lastRoom: 'Deluxe 201' },
  { id: 'c-4', name: 'Maly Ros', email: 'maly.ros@outlook.com', phone: '+855 98 765 432', vip: false, totalVisits: 3, totalSpent: '$850', lastRoom: 'Standard 203' },
  { id: 'c-5', name: 'Vannak Pich', email: 'vannak.pich@investments.kh', phone: '+855 70 456 789', vip: true, totalVisits: 12, totalSpent: '$14,600', lastRoom: 'Suite 204' },
  { id: 'c-6', name: 'Lina Keo', email: 'lina.keo@gmail.com', phone: '+855 17 234 567', vip: false, totalVisits: 4, totalSpent: '$980', lastRoom: 'Table T-08' },
];
