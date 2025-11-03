import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  CheckCircle,
  Clock,
  Truck,
  Receipt,
  CreditCard,
  Package,
} from '@phosphor-icons/react'
import { PurchaseOrder, PurchaseRequisition, OrderData } from '@/lib/types'

interface OrderTrackingProps {
  orders: Array<{
    order: OrderData
    pr: PurchaseRequisition
    po: PurchaseOrder
  }>
}

export function OrderTracking({ orders }: OrderTrackingProps) {
  if (orders.length === 0) {
    return (
      <Card className="p-12 text-center">
        <Package size={64} className="mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-xl font-semibold mb-2">No Orders Yet</h3>
        <p className="text-muted-foreground">
          Create an order to start tracking it through the procurement process
        </p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Order Tracking</h2>
      
      <ScrollArea className="h-[600px]">
        <div className="space-y-4 pr-4">
          {orders.map(({ order, pr, po }, idx) => (
            <Card key={po.poNumber} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold">{po.poNumber}</h3>
                    <Badge>{getStatusBadge(po)}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    PR: {pr.prNumber} | Created: {pr.createdDate}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">£{po.poTotal.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground">{po.vendorName}</div>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Package size={24} className="text-muted-foreground flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="font-medium mb-1">Items Ordered</div>
                    <div className="text-sm text-muted-foreground">
                      {order.items.map(item => `${item.quantity}× ${item.name}`).join(', ')}
                    </div>
                  </div>
                </div>

                <Separator />

                <OrderTimeline po={po} />

                {po.invoiceStatus === '3-way-matched' && (
                  <>
                    <Separator />
                    <div className="p-4 bg-success/10 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle size={20} weight="fill" className="text-success" />
                        <span className="font-semibold">3-Way Match Complete</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        ✓ Purchase Order • ✓ Goods Receipt • ✓ Invoice
                      </div>
                    </div>
                  </>
                )}

                {po.paymentStatus === 'early-discount-applied' && (
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CreditCard size={20} weight="fill" className="text-primary" />
                      <span className="font-semibold">Payment Processed</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Payment date: {po.paymentDate}
                      <br />
                      Early payment discount applied: £{(po.poTotal * 0.02).toFixed(2)}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

function getStatusBadge(po: PurchaseOrder): string {
  if (po.paymentStatus === 'processed' || po.paymentStatus === 'early-discount-applied') {
    return 'Paid'
  }
  if (po.invoiceStatus === '3-way-matched') {
    return 'Invoiced'
  }
  if (po.status === 'delivered') {
    return 'Delivered'
  }
  if (po.status === 'acknowledged') {
    return 'In Transit'
  }
  if (po.status === 'sent') {
    return 'Order Sent'
  }
  return 'Generated'
}

function OrderTimeline({ po }: { po: PurchaseOrder }) {
  const stages = [
    {
      icon: CheckCircle,
      label: 'PO Generated',
      completed: true,
      date: 'Now',
    },
    {
      icon: CheckCircle,
      label: 'Sent to Supplier',
      completed: po.status !== 'generated',
      date: po.status !== 'generated' ? 'Confirmed' : 'Pending',
    },
    {
      icon: Truck,
      label: 'Expected Delivery',
      completed: po.status === 'delivered',
      date: po.expectedDeliveryDate,
    },
    {
      icon: Receipt,
      label: 'Invoice Matching',
      completed: po.invoiceStatus === '3-way-matched',
      date: po.invoiceStatus === '3-way-matched' ? 'Matched' : 'Pending',
    },
    {
      icon: CreditCard,
      label: 'Payment',
      completed: !!po.paymentStatus,
      date: po.paymentDate || 'Pending',
    },
  ]

  return (
    <div className="space-y-3">
      {stages.map((stage, idx) => (
        <div key={idx} className="flex items-start gap-3">
          <div className={`flex-shrink-0 ${stage.completed ? 'text-success' : 'text-muted-foreground'}`}>
            <stage.icon size={20} weight={stage.completed ? 'fill' : 'regular'} />
          </div>
          <div className="flex-1 flex justify-between items-center">
            <span className={`text-sm ${stage.completed ? 'font-medium' : 'text-muted-foreground'}`}>
              {stage.label}
            </span>
            <span className="text-xs text-muted-foreground">{stage.date}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
