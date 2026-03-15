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
import { BrandDialog } from '@/components/forms/BrandDialog'
import { StatusBadge } from '@/components/StatusBadge'
import { Trash2, Plus, Eye, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from '@/hooks/use-toast'
import { addAuditLog } from '@/stores/useAppStore'

export default function Brands() {
  const {
    state: { items },
    set,
  } = useBrandStore()
  const activeItems = items.filter((i) => !i.deletedAt).reverse()

  const del = (id: string, name: string) => {
    if (confirm(`Remover marca "${name}"? O histórico não será perdido, apenas ocultado.`)) {
      set({
        items: items.map((i) => (i.id === id ? { ...i, deletedAt: new Date().toISOString() } : i)),
      })
      addAuditLog('Excluiu', 'Marca', `Marca ${name} removida`)
      toast({ description: 'Marca removida' })
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Marcas / Organizações</h1>
          <p className="text-sm text-slate-500">
            Base central de expositores e empresas cadastradas.
          </p>
        </div>
        <BrandDialog>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Nova Marca
          </Button>
        </BrandDialog>
      </div>
      <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Nome Fantasia</TableHead>
              <TableHead>CNPJ</TableHead>
              <TableHead>Redes</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[120px] text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeItems.map((b) => (
              <TableRow key={b.id}>
                <TableCell className="font-medium text-slate-800">{b.name}</TableCell>
                <TableCell className="text-slate-600 font-mono text-sm">{b.cnpj || '-'}</TableCell>
                <TableCell>
                  {b.instagram && (
                    <a
                      href={`https://instagram.com/${b.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline"
                    >
                      <Instagram className="h-3 w-3" /> {b.instagram}
                    </a>
                  )}
                </TableCell>
                <TableCell>
                  <StatusBadge status={b.status} />
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" asChild>
                      <Link to={`/marcas/${b.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-500 hover:text-red-600"
                      onClick={() => del(b.id, b.name)}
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
                  Nenhuma marca encontrada.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
