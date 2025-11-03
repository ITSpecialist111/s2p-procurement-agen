import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  CheckCircle,
  Warning,
  Buildings,
  ClipboardText,
  FileText,
  Truck,
  Receipt,
  CreditCard,
  ArrowRight,
} from '@phosphor-icons/react'
import { OrderData, PurchaseRequisition, PurchaseOrder, SupplierRecommendation } from '@/lib/types'
import {
  createPurchaseRequisition,
  validatePolicyCompliance,
  matchContracts,
  selectBestSupplier,
  generatePurchaseOrder,
  simulateOrderProgress,
} from '@/lib/procurementService'

interface PRAgentProps {
  order: OrderData
  onComplete: (pr: PurchaseRequisition, po: PurchaseOrder) => void
}

type ProcessStage = 'policy' | 'contracts' | 'supplier' | 'approval' | 'po' | 'complete'

export function PRAgent({ order, onComplete }: PRAgentProps) {
  const [stage, setStage] = useState<ProcessStage>('policy')
  const [pr, setPR] = useState<PurchaseRequisition | null>(null)
  const [supplier, setSupplier] = useState<SupplierRecommendation | null>(null)
  const [po, setPO] = useState<PurchaseOrder | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const stages: ProcessStage[] = ['policy', 'contracts', 'supplier', 'approval', 'po', 'complete']
    const currentIndex = stages.indexOf(stage)
    setProgress(((currentIndex + 1) / stages.length) * 100)
  }, [stage])

  useEffect(() => {
    if (stage === 'policy') {
      setTimeout(() => {
        const newPR = createPurchaseRequisition(order)
        setPR(newPR)
        if (newPR.policyCheckPassed) {
          setTimeout(() => setStage('contracts'), 1500)
        }
      }, 1000)
    } else if (stage === 'contracts') {
      setTimeout(() => {
        const contracts = matchContracts(order.items)
        const bestSupplier = selectBestSupplier(order.items, contracts)
        setSupplier(bestSupplier)
        setTimeout(() => setStage('supplier'), 1500)
      }, 1000)
    } else if (stage === 'supplier') {
      setTimeout(() => setStage('approval'), 2000)
    }
  }, [stage, order])

  const handleApprovalProceed = () => {
    if (!pr || !supplier) return
    
    const newPO = generatePurchaseOrder(order, pr, supplier)
    setPO(newPO)
    setStage('po')
  }

  const handleComplete = () => {
    if (!pr || !po) return
    setStage('complete')
    setTimeout(() => onComplete(pr, po), 1000)
  }

  const policyCheck = pr ? validatePolicyCompliance(order) : null

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Purchase Requisition Processing</h2>
          {pr && (
            <Badge variant="outline" className="text-lg px-4 py-1">
              {pr.prNumber}
            </Badge>
          )}
        </div>
        
        <Progress value={progress} className="mb-4" />
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-sm">
          <div className={stage === 'policy' ? 'text-primary font-semibold' : 'text-muted-foreground'}>
            Policy Check
          </div>
          <div className={stage === 'contracts' ? 'text-primary font-semibold' : 'text-muted-foreground'}>
            Contracts
          </div>
          <div className={stage === 'supplier' ? 'text-primary font-semibold' : 'text-muted-foreground'}>
            Supplier
          </div>
          <div className={stage === 'approval' ? 'text-primary font-semibold' : 'text-muted-foreground'}>
            Approval
          </div>
          <div className={stage === 'po' ? 'text-primary font-semibold' : 'text-muted-foreground'}>
            PO Generation
          </div>
          <div className={stage === 'complete' ? 'text-primary font-semibold' : 'text-muted-foreground'}>
            Complete
          </div>
        </div>
      </Card>

      {stage === 'policy' && (
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="animate-spin">
              <ClipboardText size={32} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Running Policy Compliance Check...</h3>
              <p className="text-muted-foreground">
                Validating budget code, purchase limits, and approval requirements
              </p>
            </div>
          </div>
        </Card>
      )}

      {policyCheck && (stage === 'contracts' || stage === 'supplier' || stage === 'approval' || stage === 'po' || stage === 'complete') && (
        <Card className="p-6">
          <div className="flex items-start gap-4">
            {policyCheck.passed ? (
              <CheckCircle size={32} weight="fill" className="text-success flex-shrink-0" />
            ) : (
              <Warning size={32} weight="fill" className="text-warning flex-shrink-0" />
            )}
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">
                {policyCheck.passed ? '✅ Policy Check Passed' : '⚠️ Policy Issues Detected'}
              </h3>
              {policyCheck.passed ? (
                <p className="text-muted-foreground">
                  Budget code valid, purchase amount within limits. Proceeding with contract matching.
                </p>
              ) : (
                <div className="space-y-2">
                  {policyCheck.issues.map((issue, idx) => (
                    <div key={idx} className="p-3 bg-warning/10 rounded-lg text-sm">
                      {issue}
                    </div>
                  ))}
                </div>
              )}
              {pr && (
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Total Amount:</span>
                    <span className="ml-2 font-semibold">£{pr.totalAmount.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Approval Level:</span>
                    <Badge className="ml-2">{pr.approvalLevel.replace('-', ' ')}</Badge>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      {stage === 'contracts' && (
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="animate-pulse">
              <Buildings size={32} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Matching Contracts & Suppliers...</h3>
              <p className="text-muted-foreground">
                Searching for existing contracts and preferred vendors for your items
              </p>
            </div>
          </div>
        </Card>
      )}

      {supplier && (stage === 'supplier' || stage === 'approval' || stage === 'po' || stage === 'complete') && (
        <Card className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <Buildings size={32} className="text-primary flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Recommended Supplier</h3>
              <div className="mb-4">
                <div className="text-2xl font-bold text-primary mb-1">{supplier.supplier}</div>
                <p className="text-muted-foreground">{supplier.reasoning}</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-xs text-muted-foreground mb-1">Total Price</div>
                  <div className="text-lg font-semibold">£{supplier.totalPrice.toFixed(2)}</div>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-xs text-muted-foreground mb-1">Performance</div>
                  <div className="text-lg font-semibold">{supplier.performanceScore.toFixed(1)}/10</div>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-xs text-muted-foreground mb-1">Delivery</div>
                  <div className="text-lg font-semibold">{supplier.deliveryEstimate}</div>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                  <div className="text-xs text-muted-foreground mb-1">Contract Valid</div>
                  <div className="text-sm font-semibold">{supplier.contractValidUntil}</div>
                </div>
              </div>

              {supplier.alternativeSuppliers.length > 0 && (
                <div>
                  <div className="text-sm font-semibold mb-2">Alternative Options:</div>
                  <div className="space-y-2">
                    {supplier.alternativeSuppliers.map((alt, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm p-2 bg-muted/50 rounded">
                        <span>{alt.name}</span>
                        <div className="flex gap-4">
                          <span>£{alt.price.toFixed(2)}</span>
                          <span className="text-muted-foreground">{alt.score.toFixed(1)}/10</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}

      {stage === 'approval' && pr && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Approval Required</h3>
          <div className="p-4 bg-muted rounded-lg mb-4">
            <div className="font-medium mb-2">
              {pr.approvalLevel === 'manager' && '👤 Manager Approval Required'}
              {pr.approvalLevel === 'department-lead' && '👥 Department Lead Approval Required'}
              {pr.approvalLevel === 'finance-director' && '💼 Finance Director Approval Required'}
            </div>
            <p className="text-sm text-muted-foreground">
              Purchase amount: £{pr.totalAmount.toFixed(2)}
            </p>
          </div>
          <Button onClick={handleApprovalProceed} className="w-full">
            Proceed to PO Generation
            <ArrowRight className="ml-2" weight="bold" />
          </Button>
        </Card>
      )}

      {stage === 'po' && po && (
        <Card className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <FileText size={32} className="text-primary flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Purchase Order Generated</h3>
              <Badge variant="outline" className="text-lg px-3 py-1 mb-4">{po.poNumber}</Badge>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vendor:</span>
                  <span className="font-semibold">{po.vendorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total:</span>
                  <span className="font-semibold">£{po.poTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected Delivery:</span>
                  <span className="font-semibold">{po.expectedDeliveryDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Address:</span>
                  <span className="font-semibold">{po.deliveryAddress}</span>
                </div>
              </div>

              <Button onClick={handleComplete} className="w-full">
                Complete & Start Tracking
                <ArrowRight className="ml-2" weight="bold" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
