import useInscriptionStore from '@/stores/useInscriptionStore'
import useAppStore from '@/stores/useAppStore'
import useEditionStore from '@/stores/useEditionStore'
import useBrandStore from '@/stores/useBrandStore'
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
import { InscriptionDialog } from '@/components/forms/InscriptionDialog'
import { Edit, Trash2, Plus, Info } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { addAuditLog } from '@/stores/useAppStore'

export default function Inscriptions() {
  const {
    state: { items },
    set,
  } = useInscriptionStore()
  const { selectedEditionId } = useAppStore.get()
  const editions = useEditionStore.get().items
  const brands = useBrandStore.get().items

  const filtered =
    selectedEditionId === 'all'
      ? items.filter((i) => !i.deletedAt)
      : items.filter((i) => !i.deletedAt && i.editionId === selectedEditionId)

  const del = (id: string) => {
    if (confirm('Remover inscrição?')) {
      set({
        items: items.map((i) => (i.id === id ? { ...i, deletedAt: new Date().toISOString() } : i)),
      })
      addAuditLog('Excluiu', 'Inscrição', `Inscrição removida`)
      toast({ description: 'Removida com sucesso' })
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Inscrições</h1>
          <p className="text-sm text-slate-500">
            {selectedEditionId === 'all'
              ? 'Mostrando inscrições de todas as edições. Utilize o filtro no topo.'
              : `Inscrições para a edição selecionada.`}
          </p>
        </div>
        <InscriptionDialog
          prefilledEditionId={selectedEditionId === 'all' ? undefined : selectedEditionId}
        >
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Nova Inscrição
          </Button>
        </InscriptionDialog>
      </div>

      {selectedEditionId === 'all' && (
        <div className="bg-blue-50 text-blue-800 p-4 rounded-lg flex items-center gap-3 text-sm">
          <Info className="h-5 w-5 shrink-0" />
          Para uma melhor gestão, selecione uma edição específica no cabeçalho.
        </div>
      )}

      <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              {selectedEditionId === 'all' && <TableHead>Edição</TableHead>}
              <TableHead>Marca Expositiva</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Estande</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[100px] text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((insc) => {
              const brand = brands.find((b) => b.id === insc.brandId)
              const ed = editions.find((e) => e.id === insc.editionId)
              return (
                <TableRow key={insc.id}>
                  {selectedEditionId === 'all' && (
                    <TableCell className="text-slate-600 text-sm font-medium">{ed?.name}</TableCell>
                  )}
                  <TableCell className="font-semibold text-slate-800">
                    {brand?.name || 'Marca Excluída'}
                  </TableCell>
                  <TableCell className="text-slate-600 text-sm">{insc.category}</TableCell>
                  <TableCell className="text-slate-600 text-sm font-mono">{insc.size}</TableCell>
                  <TableCell>
                    <StatusBadge status={insc.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <InscriptionDialog inscription={insc}>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </InscriptionDialog>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-500 hover:text-red-600"
                        onClick={() => del(insc.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                  Nenhuma inscrição encontrada para os filtros atuais.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
