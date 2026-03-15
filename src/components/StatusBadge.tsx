import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  let color = 'bg-slate-100 text-slate-800 border-slate-200'
  const s = status.toLowerCase()

  if (['aprovado', 'ativo', 'inscrições abertas', 'aprovado curadoria'].includes(s)) {
    color = 'bg-emerald-100 text-emerald-800 border-emerald-200'
  } else if (['reprovado', 'inativo', 'reprovado curadoria'].includes(s)) {
    color = 'bg-red-100 text-red-800 border-red-200'
  } else if (['em negociação', 'comercialização', 'em análise', 'lista de espera'].includes(s)) {
    color = 'bg-amber-100 text-amber-800 border-amber-200'
  } else if (['inscrito', 'planejamento'].includes(s)) {
    color = 'bg-blue-100 text-blue-800 border-blue-200'
  }

  return (
    <Badge variant="outline" className={cn(color, 'whitespace-nowrap', className)}>
      {status}
    </Badge>
  )
}
