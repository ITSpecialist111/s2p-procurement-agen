import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkle, Info } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface ChatMessageProps {
  type: 'agent' | 'user' | 'info'
  message?: string
  title?: string
  examples?: string[]
}

export function ChatMessage({ type, message, title, examples }: ChatMessageProps) {
  if (type === 'agent') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex gap-3 items-start"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 shadow-md">
          <Sparkle size={16} weight="fill" className="text-white" />
        </div>
        <Card className="flex-1 p-4 shadow-sm">
          <p className="text-sm text-foreground leading-relaxed">{message}</p>
        </Card>
      </motion.div>
    )
  }

  if (type === 'user') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex gap-3 items-start justify-end"
      >
        <Card className="flex-1 max-w-md p-4 bg-primary text-primary-foreground shadow-sm">
          <p className="text-sm leading-relaxed">{message}</p>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3 items-start"
    >
      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
        <Info size={16} weight="fill" className="text-muted-foreground" />
      </div>
      <Card className="flex-1 p-4 bg-muted/50 border-0 shadow-sm">
        {title && <p className="text-sm font-medium text-foreground mb-3">{title}</p>}
        {examples && (
          <div className="flex flex-wrap gap-2">
            {examples.map((example, i) => (
              <Badge key={i} variant="secondary" className="text-xs py-1.5 px-3 font-normal">
                {example}
              </Badge>
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  )
}
