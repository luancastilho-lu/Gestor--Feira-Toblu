import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import useInscriptionStore from '@/stores/useInscriptionStore'
import useAppStore, { addAuditLog } from '@/stores/useAppStore'
import useEditionStore from '@/stores/useEditionStore'
import useBrandStore from '@/stores/useBrandStore'
import useContactStore from '@/stores/useContactStore'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/StatusBadge'
import { InscriptionDialog } from '@/components/forms/InscriptionDialog'
import { Edit, Trash2, Plus, Eye, ClipboardCheck } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export default function Inscriptions() {
  const {
    state: { items },
    set,
  } = useInscriptionStore()
  const { selectedEditionId } = useAppStore.get()
  const editions = useEditionStore.get().items
  const brands = useBrandStore.get().items
  const contacts = useContactStore.get().items

  const [search, setSearch] = useState('')
  const [filterEdition, setFilterEdition] = useState(selectedEditionId)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterSegment, setFilterSegment] = useState('all')
  const [filterCity, setFilterCity] = useState('')
  const [filterState, setFilterState] = useState('')

  const filtered = useMemo(() => {
    return items
      .filter((i) => !i.deletedAt)
      .filter((insc) => {
        const brand = brands.find((b) => b.id === insc.brandId)
        const contact = contacts.find((c) => c.id === insc.contactId)

        if (filterEdition !== 'all' && insc.editionId !== filterEdition) return false
        if (filterStatus !== 'all' && insc.status !== filterStatus) return false
        if (filterSegment !== 'all' && brand?.mainSegment !== filterSegment) return false
        if (filterCity && !brand?.city?.toLowerCase().includes(filterCity.toLowerCase()))
          return false
        if (filterState && !brand?.state?.toLowerCase().includes(filterState.toLowerCase()))
          return false

        if (search) {
          const q = search.toLowerCase()
          const matchName = brand?.name.toLowerCase().includes(q)
          const matchIg = brand?.instagram.toLowerCase().includes(q)
          const matchEmail = contact?.email?.toLowerCase().includes(q)
          const matchPhone = contact?.whatsapp?.replace(/\D/g, '').includes(q.replace(/\D/g, ''))
          if (!matchName && !matchIg && !matchEmail && !matchPhone) return false
        }
        return true
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [
    items,
    brands,
    contacts,
    search,
    filterEdition,
    filterStatus,
    filterSegment,
    filterCity,
    filterState,
  ])

  const del = (id: string) => {
    if (confirm('Remover inscrição?')) {
      set({
        items: items.map((i) => (i.id === id ? { ...i, deletedAt: new Date().toISOString() } : i)),
      })
      addAuditLog('Excluiu', 'Inscrição', `Inscrição removida do painel`)
      toast({ description: 'Removida com sucesso' })
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Painel de Inscrições</h1>
          <p className="text-sm text-slate-500">Gestão de formulários recebidos.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" asChild>
            <Link to="/curadoria">
              <ClipboardCheck className="h-4 w-4" /> Curadoria
            </Link>
          </Button>
          <InscriptionDialog
            prefilledEditionId={selectedEditionId === 'all' ? undefined : selectedEditionId}
          >
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Inscrição Manual
            </Button>
          </InscriptionDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <Input
          placeholder="Buscar marca, email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="lg:col-span-2"
        />
        <select
          value={filterEdition}
          onChange={(e) => setFilterEdition(e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="all">Todas Edições</option>
          {editions.map(
            (e) =>
              !e.deletedAt && (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ),
          )}
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="all">Todos Status</option>
          <option value="Inscrito">Inscrito</option>
          <option value="Em Análise">Em Análise</option>
          <option value="Aprovado Curadoria">Aprovado Curadoria</option>
          <option value="Aprovado">Aprovado</option>
          <option value="Lista de Espera">Lista de Espera</option>
          <option value="Reprovado Curadoria">Reprovado Curadoria</option>
          <option value="Reprovado">Reprovado</option>
        </select>
        <Input
          placeholder="Cidade"
          value={filterCity}
          onChange={(e) => setFilterCity(e.target.value)}
        />
        <Input
          placeholder="UF"
          value={filterState}
          onChange={(e) => setFilterState(e.target.value)}
          maxLength={2}
        />
      </div>

      <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Marca Expositiva</TableHead>
              <TableHead>Responsável</TableHead>
              <TableHead>Contato</TableHead>
              <TableHead>Segmento</TableHead>
              <TableHead>Local</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Data</TableHead>
              <TableHead className="w-[120px] text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((insc) => {
              const brand = brands.find((b) => b.id === insc.brandId)
              const contact = contacts.find((c) => c.id === insc.contactId)
              return (
                <TableRow key={insc.id}>
                  <TableCell>
                    <div className="font-semibold text-slate-800">{brand?.name || 'Excluída'}</div>
                    <div className="text-xs text-slate-500">{brand?.instagram}</div>
                  </TableCell>
                  <TableCell className="text-sm">{contact?.name || '-'}</TableCell>
                  <TableCell className="text-xs text-slate-600">
                    <div>{contact?.email}</div>
                    <div>{contact?.whatsapp}</div>
                  </TableCell>
                  <TableCell className="text-sm capitalize">
                    {brand?.mainSegment?.replace('_', ' ') || '-'}
                  </TableCell>
                  <TableCell className="text-sm">
                    {brand?.city ? `${brand.city}/${brand.state}` : '-'}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={insc.status} />
                  </TableCell>
                  <TableCell className="text-sm text-slate-500">
                    {new Date(insc.createdAt).toLocaleDateString('pt-BR')}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" asChild>
                        <Link to={`/inscricoes/${insc.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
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
                <TableCell colSpan={8} className="text-center py-8 text-slate-500">
                  Nenhuma inscrição encontrada.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
