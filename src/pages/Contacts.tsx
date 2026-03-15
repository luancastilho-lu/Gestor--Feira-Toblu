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
import { ContactDialog } from '@/components/forms/ContactDialog'
import { Edit, Trash2, Plus, Mail, Phone } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { addAuditLog } from '@/stores/useAppStore'

export default function Contacts() {
  const {
    state: { items },
    set,
  } = useContactStore()
  const activeItems = items.filter((i) => !i.deletedAt).reverse()

  const del = (id: string, name: string) => {
    if (confirm(`Remover contato "${name}"?`)) {
      set({
        items: items.map((i) => (i.id === id ? { ...i, deletedAt: new Date().toISOString() } : i)),
      })
      addAuditLog('Excluiu', 'Contato', `Contato ${name} removido`)
      toast({ description: 'Contato removido' })
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Diretório de Contatos</h1>
          <p className="text-sm text-slate-500">
            Pessoas vinculadas a marcas, visitantes e parceiros.
          </p>
        </div>
        <ContactDialog>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Novo Contato
          </Button>
        </ContactDialog>
      </div>
      <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Comunicação</TableHead>
              <TableHead>Origem</TableHead>
              <TableHead>LGPD</TableHead>
              <TableHead className="w-[100px] text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeItems.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium text-slate-800">{c.name}</TableCell>
                <TableCell>
                  <div className="space-y-1 text-sm text-slate-600">
                    {c.email && (
                      <div className="flex items-center gap-1.5">
                        <Mail className="h-3 w-3" /> {c.email}
                      </div>
                    )}
                    {c.whatsapp && (
                      <div className="flex items-center gap-1.5">
                        <Phone className="h-3 w-3" /> {c.whatsapp}
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800">
                    {c.origin}
                  </span>
                </TableCell>
                <TableCell>
                  {c.lgpd ? (
                    <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded">
                      Consentido
                    </span>
                  ) : (
                    <span className="text-xs text-red-600 font-medium bg-red-50 px-2 py-1 rounded">
                      Pendente
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <ContactDialog contact={c}>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </ContactDialog>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-500 hover:text-red-600"
                      onClick={() => del(c.id, c.name)}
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
                  Nenhum contato encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
