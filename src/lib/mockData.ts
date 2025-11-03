import { Contract, OrderItem } from './types'

export const MOCK_CATALOG: Array<{
  name: string
  sku: string
  category: string
  unitPrice: number
}> = [
  { name: 'Ergonomic Chair', sku: 'FURN-001', category: 'Furniture', unitPrice: 245 },
  { name: 'Standing Desk', sku: 'FURN-002', category: 'Furniture', unitPrice: 580 },
  { name: 'Laptop Dell XPS 15', sku: 'IT-001', category: 'IT Equipment', unitPrice: 1450 },
  { name: 'Monitor 27" 4K', sku: 'IT-002', category: 'IT Equipment', unitPrice: 420 },
  { name: 'Wireless Keyboard', sku: 'IT-003', category: 'IT Equipment', unitPrice: 85 },
  { name: 'Wireless Mouse', sku: 'IT-004', category: 'IT Equipment', unitPrice: 55 },
  { name: 'Printer Paper A4 (Box)', sku: 'SUPP-001', category: 'Office Supplies', unitPrice: 28 },
  { name: 'Pens Black (Pack of 50)', sku: 'SUPP-002', category: 'Office Supplies', unitPrice: 12 },
  { name: 'Notebooks (Pack of 10)', sku: 'SUPP-003', category: 'Office Supplies', unitPrice: 15 },
  { name: 'Cleaning Supplies Kit', sku: 'FAC-001', category: 'Facilities', unitPrice: 65 },
  { name: 'Coffee Machine', sku: 'FAC-002', category: 'Facilities', unitPrice: 320 },
  { name: 'Water Cooler', sku: 'FAC-003', category: 'Facilities', unitPrice: 180 },
]

export const MOCK_CONTRACTS: Contract[] = [
  {
    id: 'C-001',
    supplier: 'Office Furniture Direct',
    item: 'Ergonomic Chair',
    sku: 'FURN-001',
    negotiatedPrice: 245,
    contractExpires: '2025-12-31',
    performanceScore: 9.2,
    deliveryDays: 7,
    inStock: true,
  },
  {
    id: 'C-002',
    supplier: 'Workspace Solutions Ltd',
    item: 'Ergonomic Chair',
    sku: 'FURN-001',
    negotiatedPrice: 240,
    contractExpires: '2026-03-31',
    performanceScore: 8.8,
    deliveryDays: 10,
    inStock: true,
  },
  {
    id: 'C-003',
    supplier: 'Office Furniture Direct',
    item: 'Standing Desk',
    sku: 'FURN-002',
    negotiatedPrice: 580,
    contractExpires: '2025-12-31',
    performanceScore: 9.2,
    deliveryDays: 7,
    inStock: true,
  },
  {
    id: 'C-004',
    supplier: 'Tech Solutions Ltd',
    item: 'Laptop Dell XPS 15',
    sku: 'IT-001',
    negotiatedPrice: 1450,
    contractExpires: '2026-06-30',
    performanceScore: 9.5,
    deliveryDays: 5,
    inStock: true,
  },
  {
    id: 'C-005',
    supplier: 'IT Hardware Pro',
    item: 'Laptop Dell XPS 15',
    sku: 'IT-001',
    negotiatedPrice: 1480,
    contractExpires: '2025-09-30',
    performanceScore: 8.9,
    deliveryDays: 3,
    inStock: true,
  },
  {
    id: 'C-006',
    supplier: 'Tech Solutions Ltd',
    item: 'Monitor 27" 4K',
    sku: 'IT-002',
    negotiatedPrice: 420,
    contractExpires: '2026-06-30',
    performanceScore: 9.5,
    deliveryDays: 5,
    inStock: true,
  },
  {
    id: 'C-007',
    supplier: 'Display Experts',
    item: 'Monitor 27" 4K',
    sku: 'IT-002',
    negotiatedPrice: 410,
    contractExpires: '2026-01-31',
    performanceScore: 9.0,
    deliveryDays: 7,
    inStock: true,
  },
  {
    id: 'C-008',
    supplier: 'Office Supplies Central',
    item: 'Printer Paper A4 (Box)',
    sku: 'SUPP-001',
    negotiatedPrice: 28,
    contractExpires: '2026-12-31',
    performanceScore: 8.7,
    deliveryDays: 2,
    inStock: true,
  },
  {
    id: 'C-009',
    supplier: 'Stationery World',
    item: 'Pens Black (Pack of 50)',
    sku: 'SUPP-002',
    negotiatedPrice: 12,
    contractExpires: '2026-12-31',
    performanceScore: 8.5,
    deliveryDays: 2,
    inStock: true,
  },
  {
    id: 'C-010',
    supplier: 'Facilities Management Pro',
    item: 'Cleaning Supplies Kit',
    sku: 'FAC-001',
    negotiatedPrice: 65,
    contractExpires: '2025-11-30',
    performanceScore: 9.1,
    deliveryDays: 3,
    inStock: true,
  },
  {
    id: 'C-011',
    supplier: 'Tech Solutions Ltd',
    item: 'Wireless Keyboard',
    sku: 'IT-003',
    negotiatedPrice: 85,
    contractExpires: '2026-06-30',
    performanceScore: 9.5,
    deliveryDays: 5,
    inStock: true,
  },
  {
    id: 'C-012',
    supplier: 'IT Hardware Pro',
    item: 'Wireless Keyboard',
    sku: 'IT-003',
    negotiatedPrice: 82,
    contractExpires: '2025-09-30',
    performanceScore: 8.9,
    deliveryDays: 3,
    inStock: true,
  },
  {
    id: 'C-013',
    supplier: 'Tech Solutions Ltd',
    item: 'Wireless Mouse',
    sku: 'IT-004',
    negotiatedPrice: 55,
    contractExpires: '2026-06-30',
    performanceScore: 9.5,
    deliveryDays: 5,
    inStock: true,
  },
  {
    id: 'C-014',
    supplier: 'IT Hardware Pro',
    item: 'Wireless Mouse',
    sku: 'IT-004',
    negotiatedPrice: 52,
    contractExpires: '2025-09-30',
    performanceScore: 8.9,
    deliveryDays: 3,
    inStock: true,
  },
  {
    id: 'C-015',
    supplier: 'Office Supplies Central',
    item: 'Notebooks (Pack of 10)',
    sku: 'SUPP-003',
    negotiatedPrice: 15,
    contractExpires: '2026-12-31',
    performanceScore: 8.7,
    deliveryDays: 2,
    inStock: true,
  },
  {
    id: 'C-016',
    supplier: 'Stationery World',
    item: 'Notebooks (Pack of 10)',
    sku: 'SUPP-003',
    negotiatedPrice: 14,
    contractExpires: '2026-12-31',
    performanceScore: 8.5,
    deliveryDays: 2,
    inStock: true,
  },
  {
    id: 'C-017',
    supplier: 'Facilities Management Pro',
    item: 'Coffee Machine',
    sku: 'FAC-002',
    negotiatedPrice: 320,
    contractExpires: '2025-11-30',
    performanceScore: 9.1,
    deliveryDays: 3,
    inStock: true,
  },
  {
    id: 'C-018',
    supplier: 'Office Essentials Ltd',
    item: 'Coffee Machine',
    sku: 'FAC-002',
    negotiatedPrice: 310,
    contractExpires: '2026-02-28',
    performanceScore: 8.8,
    deliveryDays: 5,
    inStock: true,
  },
  {
    id: 'C-019',
    supplier: 'Facilities Management Pro',
    item: 'Water Cooler',
    sku: 'FAC-003',
    negotiatedPrice: 180,
    contractExpires: '2025-11-30',
    performanceScore: 9.1,
    deliveryDays: 3,
    inStock: true,
  },
  {
    id: 'C-020',
    supplier: 'Office Essentials Ltd',
    item: 'Water Cooler',
    sku: 'FAC-003',
    negotiatedPrice: 175,
    contractExpires: '2026-02-28',
    performanceScore: 8.8,
    deliveryDays: 5,
    inStock: true,
  },
]

export const BUDGET_CODES = [
  'LON-OPERATIONS',
  'LON-FACILITIES',
  'IT-INFRASTRUCTURE',
  'NYC-OPERATIONS',
  'NYC-FACILITIES',
  'MARKETING-GLOBAL',
  'HR-GLOBAL',
]

export const ORDER_TEMPLATES = [
  {
    id: 'office-supplies',
    name: 'Office Supplies Bundle',
    icon: '📦',
    items: [
      { name: 'Printer Paper A4 (Box)', quantity: 10 },
      { name: 'Pens Black (Pack of 50)', quantity: 5 },
      { name: 'Notebooks (Pack of 10)', quantity: 3 },
    ],
  },
  {
    id: 'it-equipment',
    name: 'IT Equipment Pack',
    icon: '💻',
    items: [
      { name: 'Laptop Dell XPS 15', quantity: 1 },
      { name: 'Monitor 27" 4K', quantity: 2 },
      { name: 'Wireless Keyboard', quantity: 1 },
      { name: 'Wireless Mouse', quantity: 1 },
    ],
  },
  {
    id: 'facilities',
    name: 'Facilities & Cleaning',
    icon: '🧹',
    items: [
      { name: 'Cleaning Supplies Kit', quantity: 5 },
      { name: 'Coffee Machine', quantity: 1 },
      { name: 'Water Cooler', quantity: 1 },
    ],
  },
]

export function findCatalogItem(itemName: string): typeof MOCK_CATALOG[0] | undefined {
  const normalized = itemName.toLowerCase()
  return MOCK_CATALOG.find(item => 
    item.name.toLowerCase().includes(normalized) || 
    normalized.includes(item.name.toLowerCase())
  )
}

export function findContractsByItem(items: OrderItem[]): Contract[] {
  const skus = items.map(item => item.sku)
  return MOCK_CONTRACTS.filter(contract => skus.includes(contract.sku))
}

export function generatePRNumber(): string {
  return `PR-2025-${Math.floor(1000 + Math.random() * 9000)}`
}

export function generatePONumber(): string {
  return `PO-2025-${Math.floor(10000 + Math.random() * 90000)}`
}

export function calculateDeliveryDate(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().split('T')[0]
}

export function getApprovalLevel(amount: number): 'manager' | 'department-lead' | 'finance-director' {
  if (amount < 1000) return 'manager'
  if (amount < 5000) return 'department-lead'
  return 'finance-director'
}
