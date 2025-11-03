import { Sparkle, ShoppingCart } from '@phosphor-icons/react'

export function AgentHeader() {
  return (
    <div className="text-center space-y-3">
      <div className="flex justify-center">
        <div className="relative">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <ShoppingCart size={32} weight="fill" className="text-white" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center shadow-md">
            <Sparkle size={14} weight="fill" className="text-white" />
          </div>
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Procurement Agent</h1>
        <p className="text-sm text-muted-foreground">Your intelligent purchasing assistant</p>
      </div>
    </div>
  )
}
