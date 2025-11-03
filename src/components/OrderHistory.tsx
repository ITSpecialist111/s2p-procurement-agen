import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Package, MapPin, CalendarBlank, ArrowClockwise, Clock, CheckCircle } from '@phosphor-icons/react'
import { OrderData, OrderStatus } from '@/lib/types'
import { motion } from 'framer-motion'

interface OrderHistoryProps {
  orders: OrderData[]
  onReorder: (order: OrderData) => void
  onBack: () => void
}

export function OrderHistory({ orders, onReorder, onBack }: OrderHistoryProps) {
  const getUrgencyColor = (urgency: string) => {
    return urgency === 'expedited' ? 'bg-orange-500/10 text-orange-700' : 'bg-blue-500/10 text-blue-700'
  }

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'pending-approval':
        return (
          <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
            <Clock size={12} className="mr-1" />
            Pending Approval
          </Badge>
        )
      case 'approved':
        return (
          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
            <CheckCircle size={12} className="mr-1" />
            Approved
          </Badge>
        )
      case 'draft':
        return (
          <Badge variant="outline" className="bg-muted text-muted-foreground">
            Draft
          </Badge>
        )
      default:
        return (
          <Badge variant="outline">
            {status.replace(/-/g, ' ')}
          </Badge>
        )
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="p-6 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Order History</h2>
              <p className="text-sm text-muted-foreground">{orders.length} orders</p>
            </div>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <Package size={64} weight="duotone" className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No orders yet</p>
            <p className="text-sm text-muted-foreground mt-1">Your order history will appear here</p>
          </div>
        ) : (
          <ScrollArea className="h-[500px] pr-4">
            <div className="space-y-4">
              {orders.slice().reverse().map((order, index) => (
                <Card key={order.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-foreground">Order #{order.id.slice(-8)}</span>
                        {getStatusBadge(order.status)}
                        <Badge variant="secondary" className={getUrgencyColor(order.urgency)}>
                          {order.urgency}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <CalendarBlank size={14} />
                          <span>{formatDate(order.timestamp)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={14} />
                          <span>{order.deliveryLocation}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onReorder(order)}
                      className="flex-shrink-0"
                    >
                      <ArrowClockwise size={16} className="mr-1" />
                      Reorder
                    </Button>
                  </div>

                  <Separator className="my-3" />

                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-2">
                          <Package size={16} weight="duotone" className="text-muted-foreground" />
                          <span className="text-foreground">
                            {item.quantity}× {item.name}
                          </span>
                        </div>
                        <span className="text-muted-foreground">£{(item.quantity * item.unitPrice).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-3" />

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">
                      Department: {order.department}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      Total: £{order.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0).toFixed(2)}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        )}
      </Card>
    </motion.div>
  )
}
