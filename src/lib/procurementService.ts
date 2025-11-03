import {
  OrderData,
  OrderItem,
  PurchaseRequisition,
  PurchaseOrder,
  SupplierRecommendation,
  Contract,
} from './types'
import {
  findCatalogItem,
  findContractsByItem,
  generatePRNumber,
  generatePONumber,
  calculateDeliveryDate,
  getApprovalLevel,
  BUDGET_CODES,
  CATALOG_ITEMS,
} from './mockData'

export async function parseOrderWithLLM(text: string): Promise<OrderItem[]> {
  const catalogList = CATALOG_ITEMS.map(item => `- ${item.name} (${item.sku}): £${item.unitPrice} - ${item.category}`).join('\n')
  
  const promptText = `You are a procurement assistant analyzing an order request. Extract the items, quantities, and match them to available catalog items.

Order request: "${text}"

Available catalog items:
${catalogList}

Extract the requested items and their quantities. Match them to the closest catalog items. Return the result as a valid JSON object with a single property called "items" that contains an array of objects with these fields:
{
  "items": [
    {
      "name": "exact catalog item name",
      "sku": "catalog SKU",
      "quantity": number,
      "unitPrice": number from catalog,
      "category": "catalog category"
    }
  ]
}

Be intelligent about matching: "laptops" should match "Dell XPS 13 Laptop", "chairs" should match "Herman Miller Ergonomic Chair", etc.
If an item cannot be matched, use your best judgment to create a reasonable item with estimated pricing.`

  const response = await window.spark.llm(promptText, 'gpt-4o', true)
  const parsed = JSON.parse(response)
  
  return parsed.items.map((item: any, idx: number) => ({
    id: `item-${Date.now()}-${idx}`,
    name: item.name,
    sku: item.sku,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    category: item.category,
  }))
}

export function parseOrderText(text: string): Partial<OrderData> {
  const items: OrderItem[] = []
  let deliveryLocation = ''
  let budgetCode = ''
  let urgency: 'standard' | 'expedited' = 'standard'

  const locationMatch = text.match(/for (?:the )?([A-Za-z\s]+(?:office|location|site))/i)
  if (locationMatch) {
    deliveryLocation = locationMatch[1].trim()
  }

  const urgencyMatch = text.match(/\b(urgent|asap|rush|expedited)\b/i)
  if (urgencyMatch) {
    urgency = 'expedited'
  }

  const numberPattern = /(\d+)\s+([a-z\s]+(?:chair|desk|laptop|monitor|paper|pen|notebook|keyboard|mouse|supplies|kit|machine|cooler)s?)/gi
  let match
  while ((match = numberPattern.exec(text)) !== null) {
    const quantity = parseInt(match[1])
    const itemName = match[2].trim()
    const catalogItem = findCatalogItem(itemName)
    
    if (catalogItem) {
      items.push({
        id: `item-${Date.now()}-${Math.random()}`,
        name: catalogItem.name,
        quantity,
        sku: catalogItem.sku,
        unitPrice: catalogItem.unitPrice,
        category: catalogItem.category,
      })
    }
  }

  return {
    items,
    deliveryLocation,
    budgetCode,
    urgency,
    specialRequirements: '',
  }
}

export function validatePolicyCompliance(order: OrderData): {
  passed: boolean
  issues: string[]
} {
  const issues: string[] = []

  if (!BUDGET_CODES.includes(order.budgetCode)) {
    issues.push(`Budget code "${order.budgetCode}" is not recognized`)
  }

  const total = order.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
  
  if (total > 50000) {
    issues.push('Purchase amount exceeds policy limit of £50,000 - CFO approval required')
  }

  const hasSingleItemOver10k = order.items.some(item => item.quantity * item.unitPrice > 10000)
  if (hasSingleItemOver10k) {
    issues.push('Single line item exceeds £10,000 - requires additional procurement review')
  }

  return {
    passed: issues.length === 0,
    issues,
  }
}

export function matchContracts(items: OrderItem[]): Contract[] {
  return findContractsByItem(items)
}

export function selectBestSupplier(
  items: OrderItem[],
  contracts: Contract[]
): SupplierRecommendation {
  const supplierScores = new Map<string, {
    totalPrice: number
    avgPerformance: number
    avgDelivery: number
    contractValidity: string
    itemCount: number
  }>()

  let totalOrderValue = 0
  let itemsWithoutContracts = 0

  items.forEach(item => {
    const itemContracts = contracts.filter(c => c.sku === item.sku)
    
    if (itemContracts.length === 0) {
      itemsWithoutContracts++
      totalOrderValue += item.unitPrice * item.quantity
    } else {
      itemContracts.forEach(contract => {
        const existing = supplierScores.get(contract.supplier) || {
          totalPrice: 0,
          avgPerformance: 0,
          avgDelivery: 0,
          contractValidity: contract.contractExpires,
          itemCount: 0,
        }

        existing.totalPrice += contract.negotiatedPrice * item.quantity
        existing.avgPerformance += contract.performanceScore
        existing.avgDelivery += contract.deliveryDays
        existing.itemCount += 1
        
        supplierScores.set(contract.supplier, existing)
      })
    }
  })

  if (supplierScores.size === 0) {
    const fallbackDate = new Date()
    fallbackDate.setFullYear(fallbackDate.getFullYear() + 1)
    
    return {
      supplier: 'General Procurement Services',
      totalPrice: totalOrderValue,
      performanceScore: 8.5,
      contractValidUntil: fallbackDate.toISOString().split('T')[0],
      deliveryEstimate: '10-14 days',
      reasoning: 'No existing contracts found for these items. Recommended general supplier with competitive rates and reliable delivery.',
      alternativeSuppliers: [
        { name: 'Corporate Supplies Ltd', price: totalOrderValue * 1.05, score: 8.2 },
        { name: 'Business Essentials', price: totalOrderValue * 1.08, score: 8.0 },
      ],
    }
  }

  const supplierRankings = Array.from(supplierScores.entries()).map(([supplier, data]) => {
    const avgPerformance = data.avgPerformance / data.itemCount
    const avgDelivery = data.avgDelivery / data.itemCount
    
    const compositeScore = 
      (avgPerformance / 10) * 0.4 +
      (1 / (data.totalPrice / 1000)) * 0.3 +
      (1 / avgDelivery) * 0.3

    return {
      supplier,
      totalPrice: data.totalPrice,
      performanceScore: avgPerformance,
      deliveryEstimate: `${Math.ceil(avgDelivery)} days`,
      contractValidUntil: data.contractValidity,
      compositeScore,
    }
  })

  supplierRankings.sort((a, b) => b.compositeScore - a.compositeScore)

  const best = supplierRankings[0]
  const alternatives = supplierRankings.slice(1, 3).map(s => ({
    name: s.supplier,
    price: s.totalPrice,
    score: s.performanceScore,
  }))

  const totalWithUncontractedItems = best.totalPrice + totalOrderValue
  const reasoning = itemsWithoutContracts > 0
    ? `Selected for optimal balance of price (£${best.totalPrice.toFixed(2)}), performance (${best.performanceScore.toFixed(1)}/10), and delivery time (${best.deliveryEstimate}). Note: ${itemsWithoutContracts} item(s) do not have existing contracts (£${totalOrderValue.toFixed(2)}) and will be sourced separately.`
    : `Selected for optimal balance of price (£${best.totalPrice.toFixed(2)}), performance (${best.performanceScore.toFixed(1)}/10), and delivery time (${best.deliveryEstimate}).`

  return {
    supplier: best.supplier,
    totalPrice: totalWithUncontractedItems,
    performanceScore: best.performanceScore,
    contractValidUntil: best.contractValidUntil,
    deliveryEstimate: best.deliveryEstimate,
    reasoning,
    alternativeSuppliers: alternatives,
  }
}

export function createPurchaseRequisition(order: OrderData): PurchaseRequisition {
  const totalAmount = order.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  )
  
  const policyCheck = validatePolicyCompliance(order)
  
  return {
    prNumber: generatePRNumber(),
    orderId: order.id,
    status: policyCheck.passed ? 'Pending Vendor Selection' : 'Policy Review Required',
    totalAmount,
    suggestedVendor: 'TBD',
    createdDate: new Date().toISOString().split('T')[0],
    approvalLevel: getApprovalLevel(totalAmount),
    policyCheckPassed: policyCheck.passed,
    policyIssues: policyCheck.issues,
  }
}

export function generatePurchaseOrder(
  order: OrderData,
  pr: PurchaseRequisition,
  supplier: SupplierRecommendation
): PurchaseOrder {
  const deliveryDays = parseInt(supplier.deliveryEstimate.split(' ')[0])
  
  return {
    poNumber: generatePONumber(),
    prReference: pr.prNumber,
    vendorName: supplier.supplier,
    vendorEmail: `orders@${supplier.supplier.toLowerCase().replace(/\s+/g, '')}.com`,
    lineItems: order.items,
    poTotal: supplier.totalPrice,
    deliveryAddress: order.deliveryLocation,
    expectedDeliveryDate: calculateDeliveryDate(deliveryDays),
    status: 'generated',
  }
}

export function simulateOrderProgress(po: PurchaseOrder, stage: number): Partial<PurchaseOrder> {
  const updates: Partial<PurchaseOrder> = {}
  
  if (stage >= 1) {
    updates.status = 'sent'
  }
  if (stage >= 2) {
    updates.status = 'acknowledged'
  }
  if (stage >= 3) {
    updates.status = 'delivered'
    updates.goodsReceivedDate = calculateDeliveryDate(0)
  }
  if (stage >= 4) {
    updates.invoiceStatus = '3-way-matched'
  }
  if (stage >= 5) {
    const earlyPaymentDiscount = po.poTotal * 0.02
    updates.paymentStatus = 'early-discount-applied'
    updates.paymentDate = calculateDeliveryDate(2)
  }
  
  return updates
}
