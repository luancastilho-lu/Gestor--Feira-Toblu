import useUserStore from '@/stores/useUserStore'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { UserDialog } from '@/components/forms/UserDialog'
import { Edit, Trash2, Plus, ShieldAlert } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { addAuditLog } from '@/stores/useAppStore'

export default function Users() {
  const {
    state: { items },
    set,
  } = useUserStore()
  const activeItems = items.filter((i) => !i.deletedAt)

  const del = (id: string, name: string) => {
    if (confirm(`Remover acesso de "${name}"?`)) {
      set({
        items: items.map((i) => (i.id === id ? { ...i, deletedAt: new Date().toISOString() } : i)),
      })
      addAuditLog('Excluiu', 'Usuário', `Usuário ${name} removido`)
      toast({ description: 'Usuário removido' })
    }
  }

  const getRoleColor = (role: string) => {
    if (role === 'admin') return 'bg-red-100 text-red-800'
    if (role === 'direcao') return 'bg-purple-100 text-purple-800'
    if (role === 'curadoria') return 'bg-blue-100 text-blue-800'
    return 'bg-slate-100 text-slate-800'
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-primary" /> Controle de Acessos
          </h1>
          <p className="text-sm text-slate-500">
            Gerencie a equipe e suas permissões na plataforma.
          </p>
        </div>
        <UserDialog>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Novo Usuário
          </Button>
        </UserDialog>
      </div>
      <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Nível de Acesso</TableHead>
              <TableHead className="w-[100px] text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeItems.map((u) => (
              <TableRow key={u.id}>
                <TableCell className="font-medium text-slate-800">{u.name}</TableCell>
                <TableCell className="text-slate-600 text-sm">{u.email}</TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${getRoleColor(u.role)}`}
                  >
                    {u.role}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <UserDialog user={u}>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </UserDialog>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-500 hover:text-red-600"
                      onClick={() => del(u.id, u.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {activeItems.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                  Nenhum usuário ativo.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
