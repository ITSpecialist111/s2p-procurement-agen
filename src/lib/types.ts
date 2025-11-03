export interface OrderItem {
  id: string
  name: string
  quantity: number
  sku: string
  unitPrice: number
  category: string
}

export interface OrderData {
  id: string
  items: OrderItem[]
  deliveryLocation: string
  budgetCode: string
  department: string
  urgency: 'standard' | 'expedited'
  specialRequirements: string
  timestamp: string
  status: OrderStatus
}

export type OrderStatus = 
  | 'draft'
  | 'pr-created'
  | 'pending-approval'
  | 'approved'
  | 'po-generated'
  | 'goods-received'
  | 'invoice-matched'
  | 'payment-processed'

export interface Contract {
  id: string
  supplier: string
  item: string
  sku: string
  negotiatedPrice: number
  contractExpires: string
  performanceScore: number
  deliveryDays: number
  inStock: boolean
}

export interface PurchaseRequisition {
  prNumber: string
  orderId: string
  status: string
  totalAmount: number
  suggestedVendor: string
  createdDate: string
  approvalLevel: 'manager' | 'department-lead' | 'finance-director'
  policyCheckPassed: boolean
  policyIssues?: string[]
}

export interface PurchaseOrder {
  poNumber: string
  prReference: string
  vendorName: string
  vendorEmail: string
  lineItems: OrderItem[]
  poTotal: number
  deliveryAddress: string
  expectedDeliveryDate: string
  status: 'generated' | 'sent' | 'acknowledged' | 'delivered'
  invoiceStatus?: '3-way-matched' | 'pending' | 'variance'
  paymentStatus?: 'pending' | 'processed' | 'early-discount-applied'
  paymentDate?: string
  goodsReceivedDate?: string
}

export interface SupplierRecommendation {
  supplier: string
  totalPrice: number
  performanceScore: number
  contractValidUntil: string
  deliveryEstimate: string
  reasoning: string
  alternativeSuppliers: Array<{
    name: string
    price: number
    score: number
  }>
}
