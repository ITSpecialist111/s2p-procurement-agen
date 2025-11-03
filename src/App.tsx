import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Toaster, toast } from 'sonner'
import { ShoppingCart, ClipboardText, MagnifyingGlass, ArrowLeft } from '@phosphor-icons/react'
import { OrderEntry } from '@/components/OrderEntry'
import { PRAgent } from '@/components/PRAgent'
import { OrderTracking } from '@/components/OrderTracking'
import { OrderData, PurchaseRequisition, PurchaseOrder } from '@/lib/types'

type AppView = 'welcome' | 'order-entry' | 'pr-processing' | 'tracking'

interface CompletedOrder {
  order: OrderData
  pr: PurchaseRequisition
  po: PurchaseOrder
}

function App() {
  const [view, setView] = useState<AppView>('welcome')
  const [currentOrder, setCurrentOrder] = useState<OrderData | null>(null)
  const [completedOrders, setCompletedOrders] = useKV<CompletedOrder[]>('completed-orders', [])

  const handleOrderSubmit = (order: OrderData) => {
    setCurrentOrder(order)
    setView('pr-processing')
    toast.success('Order submitted! Creating Purchase Requisition...')
  }

  const handlePRComplete = (pr: PurchaseRequisition, po: PurchaseOrder) => {
    if (!currentOrder) return
    
    setCompletedOrders((current) => {
      const orders = current || []
      return [
        ...orders,
        { order: currentOrder, pr, po }
      ]
    })
    
    toast.success(`✅ Purchase Order ${po.poNumber} created successfully!`, {
      description: `Sent to ${po.vendorName}. Expected delivery: ${po.expectedDeliveryDate}`,
    })
    
    setCurrentOrder(null)
    setView('tracking')
  }

  const handleBack = () => {
    if (view === 'pr-processing') {
      setCurrentOrder(null)
    }
    setView('welcome')
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {view !== 'welcome' && (
                <Button variant="ghost" size="icon" onClick={handleBack}>
                  <ArrowLeft size={20} />
                </Button>
              )}
              <div>
                <h1 className="text-2xl font-bold">Procurement Assistant</h1>
                <p className="text-sm text-muted-foreground">Source-to-Pay Workflow</p>
              </div>
            </div>
            
            {view === 'welcome' && (
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setView('tracking')}>
                  <MagnifyingGlass className="mr-2" />
                  Track Orders
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {view === 'welcome' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold">Welcome to Procurement</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Streamline your ordering process from requisition to payment with our intelligent procurement assistant
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 border rounded-lg hover:border-primary transition-colors">
                <ShoppingCart size={48} className="text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Natural Language Ordering</h3>
                <p className="text-muted-foreground mb-4">
                  Describe what you need in plain English or use quick templates
                </p>
              </div>

              <div className="p-6 border rounded-lg hover:border-primary transition-colors">
                <ClipboardText size={48} className="text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Smart PR Creation</h3>
                <p className="text-muted-foreground mb-4">
                  Automatic policy checks, contract matching, and supplier recommendations
                </p>
              </div>

              <div className="p-6 border rounded-lg hover:border-primary transition-colors">
                <MagnifyingGlass size={48} className="text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Complete Tracking</h3>
                <p className="text-muted-foreground mb-4">
                  Monitor orders from PO generation through payment with 3-way matching
                </p>
              </div>
            </div>

            <div className="text-center">
              <Button size="lg" onClick={() => setView('order-entry')} className="px-8">
                <ShoppingCart className="mr-2" weight="bold" />
                Start New Order
              </Button>
            </div>

            <div className="bg-muted/50 rounded-lg p-6">
              <h3 className="font-semibold mb-3">💡 You can say things like:</h3>
              <div className="grid md:grid-cols-2 gap-2 text-sm">
                <div className="p-3 bg-background rounded">
                  "I need 50 ergonomic chairs for the London office"
                </div>
                <div className="p-3 bg-background rounded">
                  "Order 10 laptops and 10 monitors urgently"
                </div>
                <div className="p-3 bg-background rounded">
                  "Get me office supplies for the NYC location"
                </div>
                <div className="p-3 bg-background rounded">
                  "I'd like to order cleaning supplies"
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'order-entry' && (
          <div className="max-w-4xl mx-auto">
            <OrderEntry onOrderSubmit={handleOrderSubmit} />
          </div>
        )}

        {view === 'pr-processing' && currentOrder && (
          <div className="max-w-4xl mx-auto">
            <PRAgent order={currentOrder} onComplete={handlePRComplete} />
          </div>
        )}

        {view === 'tracking' && (
          <div className="max-w-6xl mx-auto">
            <OrderTracking orders={completedOrders || []} />
          </div>
        )}
      </main>

      <footer className="border-t mt-16 py-6 bg-card">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Source-to-Pay Procurement System • S2C + P2P Integration</p>
        </div>
      </footer>
    </div>
  )
}

export default App