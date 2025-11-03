import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, Package, Laptop, Broom, ArrowRight } from '@phosphor-icons/react'
import { OrderData, OrderItem } from '@/lib/types'
import { ORDER_TEMPLATES, BUDGET_CODES, findCatalogItem } from '@/lib/mockData'
import { parseOrderText } from '@/lib/procurementService'

interface OrderEntryProps {
  onOrderSubmit: (order: OrderData) => void
}

export function OrderEntry({ onOrderSubmit }: OrderEntryProps) {
  const [orderText, setOrderText] = useState('')
  const [step, setStep] = useState<'input' | 'details'>('input')
  const [parsedOrder, setParsedOrder] = useState<Partial<OrderData>>({})

  const handleTemplateSelect = (templateId: string) => {
    const template = ORDER_TEMPLATES.find(t => t.id === templateId)
    if (!template) return

    const items: OrderItem[] = template.items.map(ti => {
      const catalogItem = findCatalogItem(ti.name)!
      return {
        id: `item-${Date.now()}-${Math.random()}`,
        name: catalogItem.name,
        quantity: ti.quantity,
        sku: catalogItem.sku,
        unitPrice: catalogItem.unitPrice,
        category: catalogItem.category,
      }
    })

    setParsedOrder({ items })
    setStep('details')
  }

  const handleTextSubmit = () => {
    if (!orderText.trim()) return
    const parsed = parseOrderText(orderText)
    setParsedOrder(parsed)
    setStep('details')
  }

  const handleFinalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const finalOrder: OrderData = {
      id: `order-${Date.now()}`,
      items: parsedOrder.items || [],
      deliveryLocation: formData.get('location') as string || parsedOrder.deliveryLocation || '',
      budgetCode: formData.get('budgetCode') as string,
      department: formData.get('department') as string,
      urgency: formData.get('urgency') as 'standard' | 'expedited',
      specialRequirements: formData.get('requirements') as string,
      timestamp: new Date().toISOString(),
      status: 'draft',
    }

    onOrderSubmit(finalOrder)
  }

  const totalAmount = (parsedOrder.items || []).reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  )

  if (step === 'details') {
    return (
      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Confirm Order Details</h2>
        
        <div className="mb-6 space-y-3">
          <h3 className="font-medium text-lg">Items:</h3>
          {parsedOrder.items?.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-3 bg-muted rounded-lg">
              <div>
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-muted-foreground">
                  SKU: {item.sku} | Quantity: {item.quantity}
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold">£{(item.quantity * item.unitPrice).toFixed(2)}</div>
                <div className="text-sm text-muted-foreground">@ £{item.unitPrice}</div>
              </div>
            </div>
          ))}
          <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg font-semibold">
            <span>Total Amount:</span>
            <span className="text-xl">£{totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <form onSubmit={handleFinalSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="location">Delivery Location *</Label>
              <Input
                id="location"
                name="location"
                defaultValue={parsedOrder.deliveryLocation}
                placeholder="e.g., London Office"
                required
              />
            </div>

            <div>
              <Label htmlFor="budgetCode">Budget Code *</Label>
              <select
                id="budgetCode"
                name="budgetCode"
                defaultValue={parsedOrder.budgetCode}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                required
              >
                <option value="">Select budget code</option>
                {BUDGET_CODES.map(code => (
                  <option key={code} value={code}>{code}</option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="department">Department *</Label>
              <Input
                id="department"
                name="department"
                placeholder="e.g., Operations"
                required
              />
            </div>

            <div>
              <Label htmlFor="urgency">Urgency</Label>
              <select
                id="urgency"
                name="urgency"
                defaultValue={parsedOrder.urgency || 'standard'}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="standard">Standard</option>
                <option value="expedited">Expedited</option>
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="requirements">Special Requirements</Label>
            <Textarea
              id="requirements"
              name="requirements"
              placeholder="Any special delivery requirements or dates..."
              rows={3}
            />
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => setStep('input')}>
              Back
            </Button>
            <Button type="submit" className="flex-1">
              Create Purchase Requisition
              <ArrowRight className="ml-2" weight="bold" />
            </Button>
          </div>
        </form>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Quick Order Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ORDER_TEMPLATES.map((template) => (
            <Button
              key={template.id}
              variant="outline"
              className="h-auto flex-col items-start p-4 hover:border-primary"
              onClick={() => handleTemplateSelect(template.id)}
            >
              <div className="text-3xl mb-2">{template.icon}</div>
              <div className="font-semibold text-left">{template.name}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {template.items.length} items
              </div>
            </Button>
          ))}
          <Button
            variant="outline"
            className="h-auto flex-col items-start p-4 hover:border-primary"
            onClick={() => setStep('details')}
          >
            <ShoppingCart size={32} className="mb-2" />
            <div className="font-semibold text-left">Custom Order</div>
            <div className="text-xs text-muted-foreground mt-1">
              Build your own
            </div>
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Natural Language Order Entry</h2>
        <p className="text-muted-foreground mb-4">
          Describe what you need in plain English. For example: "I'd like to order 50 ergonomic chairs and 20 standing desks for the London office"
        </p>
        <div className="space-y-4">
          <Textarea
            value={orderText}
            onChange={(e) => setOrderText(e.target.value)}
            placeholder="I'd like to order..."
            rows={4}
            className="resize-none"
          />
          <Button onClick={handleTextSubmit} disabled={!orderText.trim()}>
            Parse Order
            <ArrowRight className="ml-2" weight="bold" />
          </Button>
        </div>

        <div className="mt-6 pt-6 border-t">
          <h3 className="text-sm font-semibold mb-3 text-muted-foreground">💡 Example phrases:</h3>
          <div className="flex flex-wrap gap-2">
            {[
              'I need 10 laptops for the IT team',
              'Order 50 chairs for London office',
              'Get me office supplies urgently',
              '20 monitors and 20 keyboards for NYC',
            ].map((example) => (
              <Badge
                key={example}
                variant="outline"
                className="cursor-pointer hover:bg-muted"
                onClick={() => setOrderText(example)}
              >
                {example}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
