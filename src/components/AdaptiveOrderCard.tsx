import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  CheckCircle, 
  Package, 
  MapPin, 
  Buildings, 
  Clock,
  Sparkle,
  X
} from '@phosphor-icons/react'
import { OrderData, OrderItem } from '@/lib/types'
import { parseOrderWithLLM } from '@/lib/procurementService'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

interface AdaptiveOrderCardProps {
  initialText?: string
  onSubmit: (order: OrderData) => void
  onCancel: () => void
}

export function AdaptiveOrderCard({ initialText, onSubmit, onCancel }: AdaptiveOrderCardProps) {
  const [step, setStep] = useState<'input' | 'parsing' | 'details'>('input')
  const [orderText, setOrderText] = useState(initialText || '')
  const [parsedItems, setParsedItems] = useState<OrderItem[]>([])
  const [deliveryLocation, setDeliveryLocation] = useState('')
  const [department, setDepartment] = useState('')
  const [budgetCode, setBudgetCode] = useState('')
  const [urgency, setUrgency] = useState<'standard' | 'expedited'>('standard')
  const [specialRequirements, setSpecialRequirements] = useState('')

  const budgetCodes = ['DEPT-IT-001', 'DEPT-OPS-002', 'DEPT-HR-003', 'DEPT-FAC-004']
  const departments = ['IT', 'Operations', 'Human Resources', 'Facilities']
  const locations = ['London Office', 'New York Office', 'Singapore Office', 'Berlin Office']

  useEffect(() => {
    if (initialText) {
      handleParse()
    }
  }, [])

  const handleParse = async () => {
    if (!orderText.trim()) {
      toast.error('Please enter your order request')
      return
    }

    setStep('parsing')
    
    try {
      const items = await parseOrderWithLLM(orderText)
      setParsedItems(items)
      setStep('details')
    } catch (error) {
      toast.error('Failed to parse order. Please try again.')
      setStep('input')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!deliveryLocation || !department || !budgetCode) {
      toast.error('Please fill in all required fields')
      return
    }

    const order: OrderData = {
      id: `ORD-${Date.now()}`,
      items: parsedItems,
      deliveryLocation,
      department,
      budgetCode,
      urgency,
      specialRequirements,
      timestamp: new Date().toISOString(),
      status: 'draft'
    }

    onSubmit(order)
  }

  const totalAmount = parsedItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0)

  if (step === 'input') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Package size={20} weight="fill" className="text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">New Order Request</h2>
                <p className="text-xs text-muted-foreground">Describe what you need</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onCancel}>
              <X size={20} />
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="order-text" className="text-sm font-medium">
                What would you like to order? *
              </Label>
              <Textarea
                id="order-text"
                value={orderText}
                onChange={(e) => setOrderText(e.target.value)}
                placeholder="e.g., I need 10 laptops and 10 monitors for the IT team in London"
                rows={4}
                className="mt-2 resize-none"
              />
              <p className="text-xs text-muted-foreground mt-2">
                💡 Be as specific as possible about items, quantities, and locations
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <Button onClick={handleParse} className="flex-1" disabled={!orderText.trim()}>
                <Sparkle size={16} weight="fill" className="mr-2" />
                Parse Order
              </Button>
              <Button variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            </div>

            <Separator />

            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">Quick examples:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  'I need 5 laptops for London',
                  'Order 20 chairs urgently',
                  'Get office supplies for NYC'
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
          </div>
        </Card>
      </motion.div>
    )
  }

  if (step === 'parsing') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="p-8 shadow-lg">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mx-auto flex items-center justify-center animate-pulse">
              <Sparkle size={32} weight="fill" className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Analyzing your request...</h3>
              <p className="text-sm text-muted-foreground mt-1">Using AI to understand your order</p>
            </div>
          </div>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <Card className="p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
              <CheckCircle size={20} weight="fill" className="text-success" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Review Order Details</h2>
              <p className="text-xs text-muted-foreground">Confirm and complete your request</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Package size={16} weight="duotone" />
              Items Detected
            </h3>
            <div className="space-y-2">
              {parsedItems.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm bg-background rounded p-2">
                  <span className="text-foreground">
                    {item.quantity}× {item.name}
                  </span>
                  <span className="text-muted-foreground">£{(item.quantity * item.unitPrice).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <Separator className="my-3" />
            <div className="flex justify-between items-center font-semibold">
              <span className="text-sm text-foreground">Estimated Total:</span>
              <span className="text-lg text-primary">£{totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="location" className="text-sm font-medium flex items-center gap-1">
                <MapPin size={14} />
                Delivery Location *
              </Label>
              <select
                id="location"
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2"
                required
              >
                <option value="">Select location</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="department" className="text-sm font-medium flex items-center gap-1">
                <Buildings size={14} />
                Department *
              </Label>
              <select
                id="department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2"
                required
              >
                <option value="">Select department</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="budget" className="text-sm font-medium">
                Budget Code *
              </Label>
              <select
                id="budget"
                value={budgetCode}
                onChange={(e) => setBudgetCode(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2"
                required
              >
                <option value="">Select budget code</option>
                {budgetCodes.map((code) => (
                  <option key={code} value={code}>{code}</option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="urgency" className="text-sm font-medium flex items-center gap-1">
                <Clock size={14} />
                Urgency
              </Label>
              <select
                id="urgency"
                value={urgency}
                onChange={(e) => setUrgency(e.target.value as 'standard' | 'expedited')}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-2"
              >
                <option value="standard">Standard</option>
                <option value="expedited">Expedited</option>
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="requirements" className="text-sm font-medium">
              Special Requirements
            </Label>
            <Textarea
              id="requirements"
              value={specialRequirements}
              onChange={(e) => setSpecialRequirements(e.target.value)}
              placeholder="Any special delivery instructions or requirements..."
              rows={3}
              className="mt-2 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => setStep('input')}>
              Back
            </Button>
            <Button type="submit" className="flex-1">
              <CheckCircle size={16} weight="fill" className="mr-2" />
              Submit Order
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  )
}
