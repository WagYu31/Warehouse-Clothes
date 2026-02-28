// Product Categories
export const categories = [
  { id: 'apparel', name: 'Apparel', count: 12 },
  { id: 'accessories', name: 'Accessories', count: 8 },
  { id: 'footwear', name: 'Footwear', count: 6 },
  { id: 'outerwear', name: 'Outerwear', count: 5 },
  { id: 'bags', name: 'Bags & Luggage', count: 4 },
  { id: 'electronics', name: 'Electronics', count: 3 },
];

// Products / SKUs
export const products = [
  { id: 1, name: 'Premium Oversized Hoodie — Midnight', sku: 'APR-HOD-001', category: 'apparel', price: 485000, originalPrice: 650000, stock: 234, minStock: 50, image: '🧥', location: 'A1-R3', lot: 'LOT-2026-0142', fifoDate: '2026-01-15', status: 'in-stock' },
  { id: 2, name: 'Vintage Wash Cargo Pants', sku: 'APR-CRG-002', category: 'apparel', price: 399000, stock: 56, minStock: 30, image: '👖', location: 'A1-R5', lot: 'LOT-2026-0143', fifoDate: '2026-01-18', status: 'in-stock' },
  { id: 3, name: 'Tech-Fleece Joggers — Slate', sku: 'APR-JOG-003', category: 'apparel', price: 349000, stock: 18, minStock: 25, image: '🏃', location: 'A2-R1', lot: 'LOT-2026-0144', fifoDate: '2026-01-20', status: 'low-stock' },
  { id: 4, name: 'Graphic Tee — "WAREHOUSE" Edition', sku: 'APR-TEE-004', category: 'apparel', price: 189000, stock: 412, minStock: 100, image: '👕', location: 'A1-R2', lot: 'LOT-2026-0145', fifoDate: '2026-02-01', status: 'in-stock' },
  { id: 5, name: 'Canvas Backpack — Tactical', sku: 'BAG-BKP-005', category: 'bags', price: 579000, stock: 67, minStock: 20, image: '🎒', location: 'B1-R1', lot: 'LOT-2026-0146', fifoDate: '2026-02-03', status: 'in-stock' },
  { id: 6, name: 'Leather Crossbody Bag', sku: 'BAG-CRS-006', category: 'bags', price: 459000, originalPrice: 599000, stock: 8, minStock: 15, image: '👜', location: 'B1-R2', lot: 'LOT-2026-0147', fifoDate: '2026-02-05', status: 'low-stock' },
  { id: 7, name: 'Retro Sneakers — Cloud White', sku: 'FTW-SNK-007', category: 'footwear', price: 899000, stock: 145, minStock: 40, image: '👟', location: 'C1-R1', lot: 'LOT-2026-0148', fifoDate: '2026-02-08', status: 'in-stock' },
  { id: 8, name: 'High-Top Boots — Obsidian', sku: 'FTW-BOT-008', category: 'footwear', price: 1250000, stock: 0, minStock: 10, image: '🥾', location: 'C1-R3', lot: 'LOT-2026-0149', fifoDate: '2026-02-10', status: 'out-of-stock' },
  { id: 9, name: 'Windbreaker Jacket — Forest', sku: 'OUT-WBR-009', category: 'outerwear', price: 729000, stock: 89, minStock: 20, image: '🧥', location: 'D1-R1', lot: 'LOT-2026-0150', fifoDate: '2026-02-12', status: 'in-stock' },
  { id: 10, name: 'Puffer Vest — Arctic', sku: 'OUT-PFR-010', category: 'outerwear', price: 659000, originalPrice: 849000, stock: 34, minStock: 15, image: '🦺', location: 'D1-R2', lot: 'LOT-2026-0151', fifoDate: '2026-02-14', status: 'in-stock' },
  { id: 11, name: 'Beanie Cap — Charcoal', sku: 'ACC-BNE-011', category: 'accessories', price: 129000, stock: 567, minStock: 100, image: '🧢', location: 'E1-R1', lot: 'LOT-2026-0152', fifoDate: '2026-02-15', status: 'in-stock' },
  { id: 12, name: 'Stainless Steel Watch — Noir', sku: 'ACC-WCH-012', category: 'accessories', price: 1459000, stock: 12, minStock: 10, image: '⌚', location: 'E2-R1', lot: 'LOT-2026-0153', fifoDate: '2026-02-16', status: 'low-stock' },
  { id: 13, name: 'Polarized Sunglasses — Matte', sku: 'ACC-SNG-013', category: 'accessories', price: 349000, stock: 198, minStock: 50, image: '🕶️', location: 'E1-R3', lot: 'LOT-2026-0154', fifoDate: '2026-02-18', status: 'in-stock' },
  { id: 14, name: 'Denim Trucker Jacket', sku: 'OUT-DNM-014', category: 'outerwear', price: 549000, stock: 42, minStock: 20, image: '🧥', location: 'D2-R1', lot: 'LOT-2026-0155', fifoDate: '2026-02-20', status: 'in-stock' },
  { id: 15, name: 'Premium Belt — Cognac Leather', sku: 'ACC-BLT-015', category: 'accessories', price: 279000, stock: 0, minStock: 30, image: '👔', location: 'E1-R4', lot: 'LOT-2026-0156', fifoDate: '2026-02-22', status: 'out-of-stock' },
  { id: 16, name: 'Wireless Earbuds — Pro Series', sku: 'ELC-EBD-016', category: 'electronics', price: 899000, stock: 78, minStock: 20, image: '🎧', location: 'F1-R1', lot: 'LOT-2026-0157', fifoDate: '2026-02-24', status: 'in-stock' },
  { id: 17, name: 'Smart Fitness Tracker', sku: 'ELC-FIT-017', category: 'electronics', price: 649000, stock: 45, minStock: 15, image: '📱', location: 'F1-R2', lot: 'LOT-2026-0158', fifoDate: '2026-02-25', status: 'in-stock' },
  { id: 18, name: 'Slip-On Loafers — Tan', sku: 'FTW-LFR-018', category: 'footwear', price: 599000, stock: 23, minStock: 20, image: '👞', location: 'C2-R1', lot: 'LOT-2026-0159', fifoDate: '2026-02-26', status: 'low-stock' },
  { id: 19, name: 'Oversized Flannel Shirt', sku: 'APR-FLN-019', category: 'apparel', price: 329000, stock: 167, minStock: 40, image: '👔', location: 'A3-R1', lot: 'LOT-2026-0160', fifoDate: '2026-02-27', status: 'in-stock' },
  { id: 20, name: 'Duffle Bag — Weekend', sku: 'BAG-DFL-020', category: 'bags', price: 789000, stock: 31, minStock: 10, image: '💼', location: 'B2-R1', lot: 'LOT-2026-0161', fifoDate: '2026-02-28', status: 'in-stock' },
  { id: 21, name: 'Minimalist Wallet — RFID Block', sku: 'ACC-WLT-021', category: 'accessories', price: 199000, stock: 289, minStock: 60, image: '👛', location: 'E2-R2', lot: 'LOT-2026-0162', fifoDate: '2026-03-01', status: 'in-stock' },
  { id: 22, name: 'Running Shoes — Neon Volt', sku: 'FTW-RUN-022', category: 'footwear', price: 1099000, stock: 56, minStock: 25, image: '👟', location: 'C2-R2', lot: 'LOT-2026-0163', fifoDate: '2026-03-02', status: 'in-stock' },
  { id: 23, name: 'Bomber Jacket — Olive', sku: 'OUT-BMB-023', category: 'outerwear', price: 699000, stock: 5, minStock: 15, image: '🧥', location: 'D2-R2', lot: 'LOT-2026-0164', fifoDate: '2026-03-03', status: 'low-stock' },
  { id: 24, name: 'Portable Speaker — Bass Pro', sku: 'ELC-SPK-024', category: 'electronics', price: 1299000, stock: 29, minStock: 10, image: '🔊', location: 'F2-R1', lot: 'LOT-2026-0165', fifoDate: '2026-03-04', status: 'in-stock' },
];

// Revenue data for charts
export const revenueData = [
  { month: 'Aug', revenue: 42000000, orders: 156 },
  { month: 'Sep', revenue: 38000000, orders: 142 },
  { month: 'Oct', revenue: 55000000, orders: 198 },
  { month: 'Nov', revenue: 67000000, orders: 234 },
  { month: 'Dec', revenue: 89000000, orders: 312 },
  { month: 'Jan', revenue: 72000000, orders: 267 },
  { month: 'Feb', revenue: 81000000, orders: 289 },
];

// Inventory movement data
export const inventoryMovement = [
  { day: 'Mon', inbound: 450, outbound: 380 },
  { day: 'Tue', inbound: 320, outbound: 410 },
  { day: 'Wed', inbound: 580, outbound: 490 },
  { day: 'Thu', inbound: 410, outbound: 350 },
  { day: 'Fri', inbound: 690, outbound: 620 },
  { day: 'Sat', inbound: 280, outbound: 340 },
  { day: 'Sun', inbound: 150, outbound: 180 },
];

// Stock distribution for donut chart
export const stockDistribution = [
  { name: 'In Stock', value: 18, color: '#10b981' },
  { name: 'Low Stock', value: 5, color: '#f59e0b' },
  { name: 'Out of Stock', value: 2, color: '#f43f5e' },
];

// Recent activity
export const recentActivity = [
  { id: 1, type: 'inbound', message: 'Received 500 units of APR-TEE-004 from Supplier PT. Textile Indo', time: '5 min ago', icon: '📦' },
  { id: 2, type: 'outbound', message: 'Shipped Order #ORD-2026-1847 via JNE to Jakarta Selatan', time: '12 min ago', icon: '🚚' },
  { id: 3, type: 'alert', message: 'Low stock alert: FTW-BOT-008 has reached 0 units', time: '25 min ago', icon: '⚠️' },
  { id: 4, type: 'pos', message: 'POS Sale #TRX-5591 — 3 items totaling Rp 1,233,000', time: '32 min ago', icon: '💰' },
  { id: 5, type: 'return', message: 'Return processed: Order #ORD-2026-1790 — Reason: Size exchange', time: '1 hour ago', icon: '🔄' },
  { id: 6, type: 'procurement', message: 'PO-2026-089 sent to supplier CV. Leather Craft', time: '2 hours ago', icon: '📋' },
  { id: 7, type: 'stock', message: 'Stock adjustment: +15 units ACC-BNE-011 (stock count correction)', time: '3 hours ago', icon: '📊' },
  { id: 8, type: 'inbound', message: 'Quality check passed: 200 units OUT-WBR-009', time: '4 hours ago', icon: '✅' },
];

// Purchase Orders
export const purchaseOrders = [
  { id: 'PO-2026-089', supplier: 'CV. Leather Craft', items: 8, totalAmount: 12500000, status: 'sent', createdAt: '2026-02-25', expectedDelivery: '2026-03-10', leadTime: 14 },
  { id: 'PO-2026-088', supplier: 'PT. Textile Indo Makmur', items: 15, totalAmount: 34200000, status: 'partial', createdAt: '2026-02-20', expectedDelivery: '2026-03-05', leadTime: 14 },
  { id: 'PO-2026-087', supplier: 'PT. Global Footwear', items: 6, totalAmount: 18900000, status: 'received', createdAt: '2026-02-15', expectedDelivery: '2026-02-28', leadTime: 14 },
  { id: 'PO-2026-086', supplier: 'PT. Accessory World', items: 12, totalAmount: 8700000, status: 'received', createdAt: '2026-02-10', expectedDelivery: '2026-02-24', leadTime: 14 },
  { id: 'PO-2026-085', supplier: 'CV. Electronic Hub', items: 4, totalAmount: 22100000, status: 'sent', createdAt: '2026-02-08', expectedDelivery: '2026-03-01', leadTime: 21 },
  { id: 'PO-2026-084', supplier: 'PT. Fashion Forward', items: 20, totalAmount: 45600000, status: 'draft', createdAt: '2026-02-28', expectedDelivery: null, leadTime: 10 },
];

// Suppliers
export const suppliers = [
  { id: 1, name: 'PT. Textile Indo Makmur', category: 'Apparel', rating: 4.8, onTimeRate: 95, avgLeadTime: 12, totalOrders: 45, contact: 'vendor@textileindo.co.id' },
  { id: 2, name: 'PT. Global Footwear', category: 'Footwear', rating: 4.5, onTimeRate: 88, avgLeadTime: 14, totalOrders: 23, contact: 'sales@globalfootwear.com' },
  { id: 3, name: 'CV. Leather Craft', category: 'Bags & Leather', rating: 4.7, onTimeRate: 92, avgLeadTime: 10, totalOrders: 34, contact: 'hello@leathercraft.id' },
  { id: 4, name: 'PT. Accessory World', category: 'Accessories', rating: 4.3, onTimeRate: 85, avgLeadTime: 8, totalOrders: 56, contact: 'info@accworld.co.id' },
  { id: 5, name: 'CV. Electronic Hub', category: 'Electronics', rating: 4.6, onTimeRate: 90, avgLeadTime: 18, totalOrders: 12, contact: 'order@electronichub.com' },
];

// Orders for fulfillment
export const orders = [
  { id: 'ORD-2026-1852', customer: 'Budi Santoso', items: 3, total: 1233000, status: 'new', channel: 'Website', courier: null, date: '2026-02-28' },
  { id: 'ORD-2026-1851', customer: 'Siti Rahayu', items: 1, total: 899000, status: 'new', channel: 'Shopee', courier: null, date: '2026-02-28' },
  { id: 'ORD-2026-1850', customer: 'Agus Pratama', items: 2, total: 548000, status: 'processing', channel: 'Tokopedia', courier: 'JNE', date: '2026-02-28' },
  { id: 'ORD-2026-1849', customer: 'Dewi Lestari', items: 4, total: 1876000, status: 'processing', channel: 'Website', courier: 'SiCepat', date: '2026-02-27' },
  { id: 'ORD-2026-1848', customer: 'Rudi Hermawan', items: 1, total: 485000, status: 'packed', channel: 'Instagram', courier: 'J&T', date: '2026-02-27' },
  { id: 'ORD-2026-1847', customer: 'Maya Indah', items: 2, total: 738000, status: 'shipped', channel: 'Website', courier: 'JNE', date: '2026-02-26' },
  { id: 'ORD-2026-1846', customer: 'Hendra Wijaya', items: 5, total: 2340000, status: 'shipped', channel: 'Shopee', courier: 'AnterAja', date: '2026-02-26' },
  { id: 'ORD-2026-1845', customer: 'Rina Susanti', items: 1, total: 1250000, status: 'delivered', channel: 'Tokopedia', courier: 'SiCepat', date: '2026-02-25' },
  { id: 'ORD-2026-1844', customer: 'Doni Saputra', items: 3, total: 927000, status: 'delivered', channel: 'Website', courier: 'JNE', date: '2026-02-25' },
  { id: 'ORD-2026-1843', customer: 'Linda Permata', items: 2, total: 1558000, status: 'delivered', channel: 'Shopee', courier: 'J&T', date: '2026-02-24' },
];

// Warehouse zones
export const warehouseZones = [
  { id: 'A1', name: 'Zone A1', type: 'Apparel', capacity: 1000, used: 850, level: 'high' },
  { id: 'A2', name: 'Zone A2', type: 'Apparel', capacity: 800, used: 320, level: 'medium' },
  { id: 'A3', name: 'Zone A3', type: 'Apparel', capacity: 600, used: 167, level: 'low' },
  { id: 'B1', name: 'Zone B1', type: 'Bags', capacity: 400, used: 310, level: 'high' },
  { id: 'B2', name: 'Zone B2', type: 'Bags', capacity: 300, used: 90, level: 'low' },
  { id: 'C1', name: 'Zone C1', type: 'Footwear', capacity: 500, used: 400, level: 'high' },
  { id: 'C2', name: 'Zone C2', type: 'Footwear', capacity: 500, used: 200, level: 'medium' },
  { id: 'D1', name: 'Zone D1', type: 'Outerwear', capacity: 600, used: 450, level: 'high' },
  { id: 'D2', name: 'Zone D2', type: 'Outerwear', capacity: 400, used: 100, level: 'low' },
  { id: 'E1', name: 'Zone E1', type: 'Accessories', capacity: 1200, used: 900, level: 'high' },
  { id: 'E2', name: 'Zone E2', type: 'Accessories', capacity: 800, used: 350, level: 'medium' },
  { id: 'F1', name: 'Zone F1', type: 'Electronics', capacity: 300, used: 180, level: 'medium' },
];

// Inbound shipments
export const inboundShipments = [
  { id: 'INB-2026-234', poRef: 'PO-2026-088', supplier: 'PT. Textile Indo Makmur', items: 8, stage: 'receiving', eta: '2026-03-01', notes: 'Partial shipment — remaining 7 items pending' },
  { id: 'INB-2026-233', poRef: 'PO-2026-085', supplier: 'CV. Electronic Hub', items: 4, stage: 'quality-check', eta: '2026-02-28', notes: 'QC in progress — 2 of 4 items passed' },
  { id: 'INB-2026-232', poRef: 'PO-2026-089', supplier: 'CV. Leather Craft', items: 3, stage: 'pending', eta: '2026-03-10', notes: 'Shipment not yet dispatched' },
  { id: 'INB-2026-231', poRef: 'PO-2026-087', supplier: 'PT. Global Footwear', items: 6, stage: 'put-away', eta: '2026-02-27', notes: 'Assigning to Zone C1 & C2' },
];

// Outbound shipments
export const outboundShipments = [
  { id: 'OUT-2026-891', orderRef: 'ORD-2026-1850', customer: 'Agus Pratama', items: 2, stage: 'pick', courier: 'JNE', est: '2026-03-02' },
  { id: 'OUT-2026-890', orderRef: 'ORD-2026-1849', customer: 'Dewi Lestari', items: 4, stage: 'pack', courier: 'SiCepat', est: '2026-03-01' },
  { id: 'OUT-2026-889', orderRef: 'ORD-2026-1848', customer: 'Rudi Hermawan', items: 1, stage: 'ship', courier: 'J&T', est: '2026-03-01' },
  { id: 'OUT-2026-888', orderRef: 'ORD-2026-1847', customer: 'Maya Indah', items: 2, stage: 'ship', courier: 'JNE', est: '2026-02-28' },
];

// Supply chain pipeline data
export const supplyChainData = {
  stages: [
    { name: 'Suppliers', count: 5, active: 3, value: '87.5M' },
    { name: 'In Transit', count: 12, active: 8, value: '34.2M' },
    { name: 'Warehouse', count: 24, active: 24, value: '156.8M' },
    { name: 'Distribution', count: 18, active: 14, value: '42.1M' },
    { name: 'Customers', count: 289, active: 267, value: '81.0M' },
  ],
  metrics: {
    fillRate: 94.2,
    onTimeDelivery: 91.8,
    avgCycleTime: 3.2,
    returnRate: 2.1,
    orderAccuracy: 98.7,
    inventoryTurnover: 8.4,
  },
  inTransit: [
    { id: 'SHP-001', from: 'PT. Textile Indo', to: 'Main Warehouse', items: 500, status: 'On Track', eta: '2026-03-02', progress: 65 },
    { id: 'SHP-002', from: 'CV. Electronic Hub', to: 'Main Warehouse', items: 120, status: 'Delayed', eta: '2026-03-04', progress: 35 },
    { id: 'SHP-003', from: 'Main Warehouse', to: 'Jakarta Hub', items: 45, status: 'On Track', eta: '2026-03-01', progress: 80 },
    { id: 'SHP-004', from: 'Main Warehouse', to: 'Surabaya Hub', items: 78, status: 'On Track', eta: '2026-03-03', progress: 45 },
  ],
};

// Format currency
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

// Format number
export const formatNumber = (value) => {
  return new Intl.NumberFormat('id-ID').format(value);
};
