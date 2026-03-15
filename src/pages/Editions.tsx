import useEditionStore from '@/stores/useEditionStore'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/StatusBadge'
import { EditionDialog } from '@/components/forms/EditionDialog'
import { Edit, Trash2, MapPin, Plus } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { addAuditLog } from '@/stores/useAppStore'

export default function Editions() {
  const {
    state: { items },
    set,
  } = useEditionStore()
  const activeItems = items
    .filter((i) => !i.deletedAt)
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())

  const del = (id: string, name: string) => {
    if (confirm(`Deseja realmente remover a edição "${name}"?`)) {
      set({
        items: items.map((i) => (i.id === id ? { ...i, deletedAt: new Date().toISOString() } : i)),
      })
      addAuditLog('Excluiu', 'Edição', `Edição ${name} removida`)
      toast({ description: 'Edição removida com sucesso' })
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Gestão de Edições</h1>
          <p className="text-sm text-slate-500">Cadastre e gerencie as feiras itinerantes.</p>
        </div>
        <EditionDialog>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Nova Edição
          </Button>
        </EditionDialog>
      </div>
      <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Edição / Código</TableHead>
              <TableHead>Período</TableHead>
              <TableHead>Localização</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[100px] text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeItems.map((e) => (
              <TableRow key={e.id} className="hover:bg-slate-50/50">
                <TableCell>
                  <div className="font-semibold text-slate-800">{e.name}</div>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">{e.code}</div>
                </TableCell>
                <TableCell className="text-sm text-slate-600">
                  {new Date(e.startDate).toLocaleDateString('pt-BR')} <br /> até{' '}
                  {new Date(e.endDate).toLocaleDateString('pt-BR')}
                </TableCell>
                <TableCell>
                  <div className="text-sm font-medium text-slate-700">{e.locationName}</div>
                  <div className="flex items-center text-xs text-slate-500 gap-1 mt-0.5">
                    <MapPin className="h-3 w-3" /> {e.city}/{e.state}
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={e.status} />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <EditionDialog edition={e}>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-500 hover:text-primary"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </EditionDialog>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-500 hover:text-red-600"
                      onClick={() => del(e.id, e.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {activeItems.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                  Nenhuma edição encontrada.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
