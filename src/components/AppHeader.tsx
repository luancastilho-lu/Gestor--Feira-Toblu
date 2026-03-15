import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import useEditionStore from '@/stores/useEditionStore'
import useAppStore from '@/stores/useAppStore'
import { useLocation } from 'react-router-dom'

export function AppHeader() {
  const {
    state: { items },
  } = useEditionStore()
  const {
    state: { selectedEditionId },
    set,
  } = useAppStore()
  const location = useLocation()
  const titleMap: Record<string, string> = {
    '': 'Dashboard',
    edicoes: 'Edições',
    contatos: 'Contatos',
    marcas: 'Marcas',
    inscricoes: 'Inscrições',
    usuarios: 'Usuários',
  }
  const pathPart = location.pathname.split('/')[1] || ''
  const title = titleMap[pathPart] || 'Detalhes'

  return (
    <header className="h-16 border-b flex items-center justify-between px-4 md:px-8 bg-white shrink-0 sticky top-0 z-10 shadow-sm">
      <h2 className="font-semibold text-lg md:text-xl text-slate-800 hidden sm:block">{title}</h2>
      <div className="flex items-center gap-4 ml-auto">
        <Select value={selectedEditionId} onValueChange={(v) => set({ selectedEditionId: v })}>
          <SelectTrigger className="w-[180px] md:w-[240px] bg-slate-50 border-slate-200">
            <SelectValue placeholder="Selecione a Edição" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" className="font-medium text-primary">
              Todas as Edições
            </SelectItem>
            {items
              .filter((e) => !e.deletedAt)
              .map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.name}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        <Avatar className="h-9 w-9 border-2 border-primary/20 cursor-pointer hover:opacity-80 transition">
          <AvatarFallback className="bg-primary text-white font-bold text-sm">AD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
