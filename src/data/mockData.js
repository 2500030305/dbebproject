// Products data
export const products = [
  { id: 1, sku: 'NX-001', name: 'Quantum Processor X9', category: 'Electronics', quantity: 245, minStock: 50, price: 1299.99, supplier: 'TechCore Systems', status: 'In Stock', warehouse: 'A1', lastUpdated: '2024-02-15', image: '🔲' },
  { id: 2, sku: 'NX-002', name: 'Neural Interface Module', category: 'Electronics', quantity: 12, minStock: 30, price: 899.99, supplier: 'NeuroTech Ltd', status: 'Low Stock', warehouse: 'A2', lastUpdated: '2024-02-14', image: '🧠' },
  { id: 3, sku: 'NX-003', name: 'Holographic Display 8K', category: 'Displays', quantity: 0, minStock: 20, price: 2499.99, supplier: 'VisionCore Inc', status: 'Out of Stock', warehouse: 'B1', lastUpdated: '2024-02-13', image: '📺' },
  { id: 4, sku: 'NX-004', name: 'Plasma Arc Welder Pro', category: 'Industrial', quantity: 78, minStock: 15, price: 3299.99, supplier: 'IndustrialPlus', status: 'In Stock', warehouse: 'C3', lastUpdated: '2024-02-15', image: '⚡' },
  { id: 5, sku: 'NX-005', name: 'Quantum Memory Chip 1TB', category: 'Storage', quantity: 8, minStock: 25, price: 549.99, supplier: 'DataVault Corp', status: 'Low Stock', warehouse: 'A3', lastUpdated: '2024-02-12', image: '💾' },
  { id: 6, sku: 'NX-006', name: 'Carbon Fiber Exoframe', category: 'Hardware', quantity: 34, minStock: 10, price: 7899.99, supplier: 'AeroFrame Ltd', status: 'In Stock', warehouse: 'D1', lastUpdated: '2024-02-15', image: '🦾' },
  { id: 7, sku: 'NX-007', name: 'Photon Laser Array', category: 'Optics', quantity: 156, minStock: 30, price: 4599.99, supplier: 'LaserDyne Corp', status: 'In Stock', warehouse: 'B2', lastUpdated: '2024-02-11', image: '🔦' },
  { id: 8, sku: 'NX-008', name: 'Bio-Sensor Array 3D', category: 'Medical', quantity: 5, minStock: 20, price: 12499.99, supplier: 'MedTech Solutions', status: 'Low Stock', warehouse: 'E1', lastUpdated: '2024-02-10', image: '🩺' },
  { id: 9, sku: 'NX-009', name: 'Nano Coating Applicator', category: 'Industrial', quantity: 290, minStock: 40, price: 799.99, supplier: 'NanoSurface Co', status: 'Overstock', warehouse: 'C1', lastUpdated: '2024-02-14', image: '🧪' },
  { id: 10, sku: 'NX-010', name: 'Smart Grid Controller', category: 'Energy', quantity: 67, minStock: 15, price: 5999.99, supplier: 'PowerCore Inc', status: 'In Stock', warehouse: 'F2', lastUpdated: '2024-02-15', image: '⚙️' },
  { id: 11, sku: 'NX-011', name: 'Titanium Alloy Plating', category: 'Materials', quantity: 18, minStock: 50, price: 299.99, supplier: 'MetalWorks Pro', status: 'Low Stock', warehouse: 'G1', lastUpdated: '2024-02-09', image: '🔩' },
  { id: 12, sku: 'NX-012', name: 'Photovoltaic Cell Array', category: 'Energy', quantity: 112, minStock: 20, price: 1899.99, supplier: 'SolarMax Ltd', status: 'In Stock', warehouse: 'F1', lastUpdated: '2024-02-13', image: '☀️' },
];

// Orders data
export const orders = [
  { id: 'ORD-2401', product: 'Quantum Processor X9', customer: 'Axiom Robotics', quantity: 25, total: 32499.75, status: 'Pending', date: '2024-02-15', priority: 'High' },
  { id: 'ORD-2402', product: 'Neural Interface Module', customer: 'CyberMed Corp', quantity: 10, total: 8999.90, status: 'Processing', date: '2024-02-15', priority: 'Critical' },
  { id: 'ORD-2403', product: 'Holographic Display 8K', customer: 'VR Worlds Inc', quantity: 5, total: 12499.95, status: 'Shipped', date: '2024-02-14', priority: 'Medium' },
  { id: 'ORD-2404', product: 'Plasma Arc Welder Pro', customer: 'Industrial Hub', quantity: 3, total: 9899.97, status: 'Delivered', date: '2024-02-13', priority: 'Low' },
  { id: 'ORD-2405', product: 'Quantum Memory Chip 1TB', customer: 'DataCenter Pro', quantity: 50, total: 27499.50, status: 'Pending', date: '2024-02-15', priority: 'High' },
  { id: 'ORD-2406', product: 'Smart Grid Controller', customer: 'PowerGrid Solutions', quantity: 8, total: 47999.92, status: 'Processing', date: '2024-02-14', priority: 'Critical' },
  { id: 'ORD-2407', product: 'Photon Laser Array', customer: 'OpticsLab Inc', quantity: 15, total: 68999.85, status: 'Shipped', date: '2024-02-12', priority: 'Medium' },
  { id: 'ORD-2408', product: 'Carbon Fiber Exoframe', customer: 'AeroSpace Corp', quantity: 2, total: 15799.98, status: 'Delivered', date: '2024-02-11', priority: 'Low' },
];

// Suppliers data
export const suppliers = [
  { id: 1, name: 'TechCore Systems', contact: 'Alex Mercer', email: 'alex@techcore.io', phone: '+1-555-0101', country: 'USA', rating: 4.8, status: 'Active', products: 34, onTime: 96 },
  { id: 2, name: 'NeuroTech Ltd', contact: 'Sarah Chen', email: 'sarah@neurotech.com', phone: '+1-555-0102', country: 'Singapore', rating: 4.5, status: 'Active', products: 18, onTime: 89 },
  { id: 3, name: 'VisionCore Inc', contact: 'Marcus Webb', email: 'marcus@visioncore.net', phone: '+1-555-0103', country: 'Germany', rating: 4.2, status: 'Active', products: 22, onTime: 82 },
  { id: 4, name: 'IndustrialPlus', contact: 'Diana Ross', email: 'diana@indplus.com', phone: '+1-555-0104', country: 'Japan', rating: 4.9, status: 'Active', products: 45, onTime: 97 },
  { id: 5, name: 'DataVault Corp', contact: 'James Liu', email: 'james@datavault.io', phone: '+1-555-0105', country: 'Canada', rating: 3.8, status: 'Inactive', products: 12, onTime: 74 },
  { id: 6, name: 'AeroFrame Ltd', contact: 'Emma Kraft', email: 'emma@aeroframe.de', phone: '+1-555-0106', country: 'UK', rating: 4.7, status: 'Active', products: 9, onTime: 93 },
];

// Analytics data
export const monthlyRevenue = [
  { month: 'Aug', revenue: 482000, target: 450000, profit: 142000 },
  { month: 'Sep', revenue: 521000, target: 480000, profit: 158000 },
  { month: 'Oct', revenue: 498000, target: 500000, profit: 147000 },
  { month: 'Nov', revenue: 643000, target: 550000, profit: 201000 },
  { month: 'Dec', revenue: 789000, target: 600000, profit: 265000 },
  { month: 'Jan', revenue: 612000, target: 620000, profit: 188000 },
  { month: 'Feb', revenue: 731000, target: 650000, profit: 234000 },
];

export const stockMovement = [
  { day: 'Mon', inbound: 120, outbound: 85, returns: 12 },
  { day: 'Tue', inbound: 98, outbound: 142, returns: 8 },
  { day: 'Wed', inbound: 205, outbound: 160, returns: 22 },
  { day: 'Thu', inbound: 175, outbound: 198, returns: 15 },
  { day: 'Fri', inbound: 340, outbound: 290, returns: 31 },
  { day: 'Sat', inbound: 89, outbound: 95, returns: 7 },
  { day: 'Sun', inbound: 45, outbound: 38, returns: 4 },
];

export const categoryData = [
  { name: 'Electronics', value: 35, color: '#00f5ff' },
  { name: 'Industrial', value: 25, color: '#00ff88' },
  { name: 'Energy', value: 18, color: '#8b00ff' },
  { name: 'Materials', value: 12, color: '#ff8800' },
  { name: 'Medical', value: 10, color: '#ff0080' },
];

export const demandForecast = [
  { week: 'W1', actual: 320, predicted: 310, confidence: 92 },
  { week: 'W2', actual: 445, predicted: 430, confidence: 88 },
  { week: 'W3', actual: 380, predicted: 395, confidence: 85 },
  { week: 'W4', actual: 512, predicted: 498, confidence: 90 },
  { week: 'W5', actual: null, predicted: 540, confidence: 78 },
  { week: 'W6', actual: null, predicted: 580, confidence: 72 },
  { week: 'W7', actual: null, predicted: 495, confidence: 68 },
  { week: 'W8', actual: null, predicted: 620, confidence: 65 },
];

export const supplierPerformance = [
  { supplier: 'TechCore', delivery: 96, quality: 98, cost: 85 },
  { supplier: 'NeuroTech', delivery: 89, quality: 92, cost: 78 },
  { supplier: 'VisionCore', delivery: 82, quality: 87, cost: 90 },
  { supplier: 'IndustrialPlus', delivery: 97, quality: 95, cost: 72 },
  { supplier: 'AeroFrame', delivery: 93, quality: 96, cost: 68 },
];

export const heatmapData = [
  { hour: '00-04', Mon: 12, Tue: 8, Wed: 15, Thu: 10, Fri: 18, Sat: 5, Sun: 3 },
  { hour: '04-08', Mon: 45, Tue: 52, Wed: 48, Thu: 61, Fri: 55, Sat: 20, Sun: 12 },
  { hour: '08-12', Mon: 120, Tue: 145, Wed: 132, Thu: 158, Fri: 175, Sat: 65, Sun: 42 },
  { hour: '12-16', Mon: 98, Tue: 112, Wed: 125, Thu: 143, Fri: 162, Sat: 78, Sun: 55 },
  { hour: '16-20', Mon: 145, Tue: 168, Wed: 155, Thu: 182, Fri: 210, Sat: 92, Sun: 68 },
  { hour: '20-24', Mon: 67, Tue: 72, Wed: 80, Thu: 88, Fri: 95, Sat: 45, Sun: 30 },
];

export const alerts = [
  { id: 1, type: 'low_stock', product: 'Neural Interface Module', sku: 'NX-002', current: 12, minimum: 30, severity: 'critical', time: '2 hours ago' },
  { id: 2, type: 'low_stock', product: 'Quantum Memory Chip 1TB', sku: 'NX-005', current: 8, minimum: 25, severity: 'critical', time: '3 hours ago' },
  { id: 3, type: 'low_stock', product: 'Bio-Sensor Array 3D', sku: 'NX-008', current: 5, minimum: 20, severity: 'critical', time: '5 hours ago' },
  { id: 4, type: 'low_stock', product: 'Titanium Alloy Plating', sku: 'NX-011', current: 18, minimum: 50, severity: 'high', time: '6 hours ago' },
  { id: 5, type: 'out_of_stock', product: 'Holographic Display 8K', sku: 'NX-003', current: 0, minimum: 20, severity: 'critical', time: '1 day ago' },
  { id: 6, type: 'overstock', product: 'Nano Coating Applicator', sku: 'NX-009', current: 290, minimum: 40, severity: 'warning', time: '12 hours ago' },
  { id: 7, type: 'expiry', product: 'Bio-Sensor Array 3D', sku: 'NX-008', current: 5, minimum: 20, severity: 'high', time: '1 day ago', expiry: '2024-03-01' },
  { id: 8, type: 'order_delayed', product: 'Quantum Processor X9', sku: 'NX-001', orderId: 'ORD-2401', severity: 'medium', time: '4 hours ago' },
];

export const recentActivity = [
  { id: 1, action: 'Stock Updated', detail: 'Quantum Processor X9 +50 units', user: 'System', time: '2 min ago', type: 'update' },
  { id: 2, action: 'Order Placed', detail: 'ORD-2408 by AeroSpace Corp', user: 'admin@inventory.com', time: '18 min ago', type: 'order' },
  { id: 3, action: 'Low Stock Alert', detail: 'Neural Interface Module below threshold', user: 'System', time: '2 hrs ago', type: 'alert' },
  { id: 4, action: 'Supplier Updated', detail: 'DataVault Corp status changed to Inactive', user: 'admin@inventory.com', time: '3 hrs ago', type: 'update' },
  { id: 5, action: 'Product Added', detail: 'Smart Grid Controller added to inventory', user: 'admin@inventory.com', time: '5 hrs ago', type: 'add' },
  { id: 6, action: 'Order Shipped', detail: 'ORD-2407 dispatched via FedEx', user: 'System', time: '8 hrs ago', type: 'order' },
];

export const warehouseData = [
  { id: 'A', name: 'Electronics Bay', used: 78, total: 100, items: 456 },
  { id: 'B', name: 'Optics & Displays', used: 45, total: 100, items: 234 },
  { id: 'C', name: 'Industrial Zone', used: 92, total: 100, items: 678 },
  { id: 'D', name: 'Hardware Storage', used: 34, total: 100, items: 123 },
  { id: 'E', name: 'Medical Grade', used: 25, total: 100, items: 89 },
  { id: 'F', name: 'Energy Systems', used: 61, total: 100, items: 312 },
];

export const userRequests = [
  { id: 'REQ-001', product: 'Quantum Processor X9', quantity: 5, status: 'Approved', date: '2024-02-15', urgency: 'High' },
  { id: 'REQ-002', product: 'Neural Interface Module', quantity: 2, status: 'Pending', date: '2024-02-14', urgency: 'Medium' },
  { id: 'REQ-003', product: 'Holographic Display 8K', quantity: 1, status: 'Rejected', date: '2024-02-13', urgency: 'Low' },
  { id: 'REQ-004', product: 'Quantum Memory Chip 1TB', quantity: 10, status: 'Approved', date: '2024-02-12', urgency: 'Critical' },
  { id: 'REQ-005', product: 'Smart Grid Controller', quantity: 3, status: 'Pending', date: '2024-02-11', urgency: 'High' },
];

export const topProducts = [
  { name: 'Quantum Processor X9', sales: 892, revenue: 1159100, growth: 12.5 },
  { name: 'Plasma Arc Welder Pro', sales: 654, revenue: 2157746, growth: 8.2 },
  { name: 'Photon Laser Array', sales: 521, revenue: 2396279, growth: 15.8 },
  { name: 'Smart Grid Controller', sales: 298, revenue: 1787702, growth: -3.2 },
  { name: 'Carbon Fiber Exoframe', sales: 187, revenue: 1477213, growth: 22.4 },
];

export const aiInsights = [
  { id: 1, title: 'Demand Spike Predicted', detail: 'Neural Interface Module demand expected to increase 340% in next 2 weeks based on industry trends.', action: 'Reorder Now', severity: 'critical' },
  { id: 2, title: 'Overstock Risk Detected', detail: 'Nano Coating Applicator has 290 units — 6.25x above minimum. Consider liquidation.', action: 'View Report', severity: 'warning' },
  { id: 3, title: 'Supplier Performance Drop', detail: 'DataVault Corp on-time delivery dropped to 74%. Consider alternative suppliers.', action: 'Evaluate', severity: 'high' },
  { id: 4, title: 'Revenue Optimization', detail: 'Photon Laser Array showing 15.8% growth — consider increasing inventory allocation.', action: 'Optimize', severity: 'info' },
];
