import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ShoppingCart, ClockCounterClockwise, Laptop, Armchair, Package } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface QuickActionsProps {
  onNewOrder: () => void
  onViewHistory: () => void
  onQuickAction: (text: string) => void
}

export function QuickActions({ onNewOrder, onViewHistory, onQuickAction }: QuickActionsProps) {
  const quickActions = [
    { icon: Laptop, text: "I need 10 laptops for IT team", color: "text-blue-500" },
    { icon: Armchair, text: "Order 50 ergonomic chairs for London", color: "text-green-500" },
    { icon: Package, text: "Get me office supplies urgently", color: "text-orange-500" },
  ]

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6 shadow-md">
          <h3 className="text-sm font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              onClick={onNewOrder}
              size="lg"
              className="h-auto py-4 px-6 justify-start"
            >
              <ShoppingCart size={24} weight="duotone" className="mr-3" />
              <div className="text-left">
                <div className="font-semibold">New Order</div>
                <div className="text-xs opacity-90">Create a purchase request</div>
              </div>
            </Button>
            <Button
              onClick={onViewHistory}
              variant="outline"
              size="lg"
              className="h-auto py-4 px-6 justify-start"
            >
              <ClockCounterClockwise size={24} weight="duotone" className="mr-3" />
              <div className="text-left">
                <div className="font-semibold">Order History</div>
                <div className="text-xs opacity-70">View past orders</div>
              </div>
            </Button>
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-6 shadow-md">
          <h3 className="text-sm font-semibold text-foreground mb-4">Common Requests</h3>
          <div className="space-y-2">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                onClick={() => onQuickAction(action.text)}
                variant="ghost"
                className="w-full h-auto py-3 px-4 justify-start hover:bg-muted"
              >
                <action.icon size={20} weight="duotone" className={`mr-3 ${action.color}`} />
                <span className="text-sm text-left">{action.text}</span>
              </Button>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
