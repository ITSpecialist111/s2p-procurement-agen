import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  CheckCircle, 
  Clock, 
  User,
  UserCircle,
  CaretRight,
  Package,
  ArrowLeft
} from '@phosphor-icons/react'
import { OrderData } from '@/lib/types'
import { motion } from 'framer-motion'

interface ApprovalFlowProps {
  order: OrderData
  onBack: () => void
}

export function ApprovalFlow({ order, onBack }: ApprovalFlowProps) {
  const totalAmount = order.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0)
  
  const requiresSkipManagerApproval = totalAmount > 5000
  
  const lineManager = {
    name: 'Sarah Mitchell',
    role: 'Department Manager',
    email: 'sarah.mitchell@company.com',
    avatar: '',
    initials: 'SM'
  }
  
  const skipManager = {
    name: 'James Robertson',
    role: 'Director of Operations',
    email: 'james.robertson@company.com',
    avatar: '',
    initials: 'JR'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Button variant="ghost" onClick={onBack} className="mb-2">
        <ArrowLeft size={16} className="mr-2" />
        Back
      </Button>

      <Card className="p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-success to-success/60 flex items-center justify-center">
            <CheckCircle size={24} weight="fill" className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Order Submitted Successfully</h2>
            <p className="text-sm text-muted-foreground">Your order is now in the approval process</p>
          </div>
        </div>

        <div className="bg-muted/50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Order ID</span>
            <span className="text-sm font-mono text-muted-foreground">{order.id}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Total Amount</span>
            <span className="text-lg font-semibold text-primary">£{totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <Separator className="my-6" />

        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">Approval Workflow</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-success flex items-center justify-center">
                  <CheckCircle size={20} weight="fill" className="text-white" />
                </div>
                {(requiresSkipManagerApproval || true) && (
                  <div className="absolute left-1/2 top-10 -translate-x-1/2 h-12 w-0.5 bg-border" />
                )}
              </div>
              <div className="flex-1 pt-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-foreground">Order Submitted</p>
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                    Complete
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(order.timestamp).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-warning border-2 border-warning/30 flex items-center justify-center animate-pulse">
                  <Clock size={20} weight="fill" className="text-warning-foreground" />
                </div>
                {requiresSkipManagerApproval && (
                  <div className="absolute left-1/2 top-10 -translate-x-1/2 h-12 w-0.5 bg-border opacity-30" />
                )}
              </div>
              <div className="flex-1 pt-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-foreground">Line Manager Approval</p>
                  <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                    Pending
                  </Badge>
                </div>
                
                <Card className="p-3 bg-card border-warning/20">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={lineManager.avatar} />
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {lineManager.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{lineManager.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{lineManager.role}</p>
                    </div>
                    <User size={18} className="text-muted-foreground" />
                  </div>
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <p className="text-xs text-muted-foreground">
                      <span className="font-medium">Approval Level:</span> Up to £{requiresSkipManagerApproval ? '5,000' : '10,000'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Expected response within 24 hours
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {requiresSkipManagerApproval && (
              <div className="flex items-start gap-4">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-muted border-2 border-border flex items-center justify-center">
                    <Clock size={20} weight="duotone" className="text-muted-foreground" />
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-foreground">Skip Manager Approval</p>
                    <Badge variant="outline" className="bg-muted text-muted-foreground">
                      Waiting
                    </Badge>
                  </div>
                  
                  <Card className="p-3 bg-muted/30 opacity-60">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={skipManager.avatar} />
                        <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                          {skipManager.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{skipManager.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{skipManager.role}</p>
                      </div>
                      <UserCircle size={18} className="text-muted-foreground" />
                    </div>
                    <div className="mt-3 pt-3 border-t border-border/50">
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium">Approval Level:</span> Over £5,000
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Will be notified after Line Manager approval
                      </p>
                    </div>
                  </Card>

                  <div className="mt-3 p-3 bg-accent/10 border border-accent/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Package size={16} className="text-accent mt-0.5" />
                      <div>
                        <p className="text-xs font-medium text-foreground">High-Value Purchase</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Orders over £5,000 require additional approval from your skip-level manager
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <Separator className="my-6" />

        <div className="bg-muted/30 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-foreground mb-3">Order Summary</h4>
          <div className="space-y-2">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm">
                <span className="text-foreground">
                  {item.quantity}× {item.name}
                </span>
                <span className="text-muted-foreground">£{(item.quantity * item.unitPrice).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <Separator className="my-3" />
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-muted-foreground">Location:</span>
              <p className="font-medium text-foreground mt-0.5">{order.deliveryLocation}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Department:</span>
              <p className="font-medium text-foreground mt-0.5">{order.department}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Budget Code:</span>
              <p className="font-medium text-foreground mt-0.5">{order.budgetCode}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Urgency:</span>
              <p className="font-medium text-foreground mt-0.5 capitalize">{order.urgency}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Button onClick={onBack} className="flex-1">
            Done
          </Button>
        </div>
      </Card>

      <Card className="p-4 bg-accent/5 border-accent/20">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <CheckCircle size={16} weight="fill" className="text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">What happens next?</p>
            <ul className="text-xs text-muted-foreground space-y-1 mt-2 list-none">
              <li className="flex items-start gap-2">
                <CaretRight size={12} className="mt-0.5 flex-shrink-0" />
                <span>You'll receive an email notification when your line manager reviews the order</span>
              </li>
              {requiresSkipManagerApproval && (
                <li className="flex items-start gap-2">
                  <CaretRight size={12} className="mt-0.5 flex-shrink-0" />
                  <span>After line manager approval, your skip manager will be notified for final approval</span>
                </li>
              )}
              <li className="flex items-start gap-2">
                <CaretRight size={12} className="mt-0.5 flex-shrink-0" />
                <span>Once approved, the order will automatically be sent to the vendor</span>
              </li>
              <li className="flex items-start gap-2">
                <CaretRight size={12} className="mt-0.5 flex-shrink-0" />
                <span>You can track the order status in your order history</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
