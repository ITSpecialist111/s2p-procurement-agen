import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Toaster, toast } from 'sonner'
import { Sparkle } from '@phosphor-icons/react'
import { AdaptiveOrderCard } from '@/components/AdaptiveOrderCard'
import { AgentHeader } from '@/components/AgentHeader'
import { ChatMessage } from '@/components/ChatMessage'
import { QuickActions } from '@/components/QuickActions'
import { OrderHistory } from '@/components/OrderHistory'
import { ApprovalFlow } from '@/components/ApprovalFlow'
import { OrderData } from '@/lib/types'
import { motion, AnimatePresence } from 'framer-motion'

type AppView = 'welcome' | 'order-card' | 'history' | 'approval'

function App() {
  const [view, setView] = useState<AppView>('welcome')
  const [orderText, setOrderText] = useState('')
  const [orders, setOrders] = useKV<OrderData[]>('procurement-orders', [])
  const [currentOrder, setCurrentOrder] = useState<OrderData | null>(null)

  const handleQuickAction = (text: string) => {
    setOrderText(text)
    setView('order-card')
  }

  const handleOrderSubmit = (order: OrderData) => {
    setOrders((current) => {
      const existing = current || []
      return [...existing, { ...order, status: 'pending-approval' }]
    })
    
    setCurrentOrder({ ...order, status: 'pending-approval' })
    setOrderText('')
    setView('approval')
  }

  const handleReorder = (order: OrderData) => {
    const reorderText = `Reorder: ${order.items.map(i => `${i.quantity} ${i.name}`).join(', ')}`
    setOrderText(reorderText)
    setView('order-card')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Toaster position="top-center" />
      
      <div className="max-w-3xl mx-auto px-4 py-6 md:py-12">
        <AgentHeader />

        <div className="space-y-6 mt-8">
          <AnimatePresence mode="wait">
            {view === 'welcome' && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <ChatMessage
                  type="agent"
                  message="👋 Hi! I'm your Procurement Agent. I can help you quickly submit purchase requests. What would you like to order today?"
                />

                <ChatMessage
                  type="info"
                  title="💡 You can say things like:"
                  examples={[
                    "I need 10 laptops for the London office",
                    "Order 50 ergonomic chairs urgently",
                    "Get me office supplies for NYC location",
                    "I'd like to reorder cleaning supplies"
                  ]}
                />

                <QuickActions
                  onNewOrder={() => setView('order-card')}
                  onViewHistory={() => setView('history')}
                  onQuickAction={handleQuickAction}
                />
              </motion.div>
            )}

            {view === 'order-card' && (
              <motion.div
                key="order-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <AdaptiveOrderCard
                  initialText={orderText}
                  onSubmit={handleOrderSubmit}
                  onCancel={() => {
                    setOrderText('')
                    setView('welcome')
                  }}
                />
              </motion.div>
            )}

            {view === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <OrderHistory
                  orders={orders || []}
                  onReorder={handleReorder}
                  onBack={() => setView('welcome')}
                />
              </motion.div>
            )}

            {view === 'approval' && currentOrder && (
              <motion.div
                key="approval"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ApprovalFlow
                  order={currentOrder}
                  onBack={() => {
                    setCurrentOrder(null)
                    setView('welcome')
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-12 text-center text-xs text-muted-foreground">
          <div className="flex items-center justify-center gap-2">
            <Sparkle size={14} weight="fill" className="text-accent" />
            <span>Powered by Microsoft 365 Copilot</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App