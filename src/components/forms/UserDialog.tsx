import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import useUserStore, { User } from '@/stores/useUserStore'
import { addAuditLog } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'

export function UserDialog({ children, user }: { children: React.ReactNode; user?: User }) {
  const [open, setOpen] = useState(false)
  const { get, set } = useUserStore()

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as any
    const items = get().items

    if (user) {
      set({ items: items.map((i) => (i.id === user.id ? { ...i, ...d } : i)) })
      addAuditLog('Editou', 'Usuário', `Usuário ${d.name} atualizado`)
    } else {
      if (items.some((i) => i.email === d.email && !i.deletedAt)) {
        return toast({ variant: 'destructive', description: 'Email já cadastrado' })
      }
      set({ items: [{ ...d, id: Date.now().toString(), deletedAt: null }, ...items] })
      addAuditLog('Criou', 'Usuário', `Usuário ${d.name} criado`)
    }
    toast({ description: 'Salvo com sucesso' })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{user ? 'Editar Usuário' : 'Novo Usuário'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4 mt-2">
          <div className="grid gap-2">
            <Label>Nome</Label>
            <Input name="name" required defaultValue={user?.name} />
          </div>
          <div className="grid gap-2">
            <Label>Email</Label>
            <Input type="email" name="email" required defaultValue={user?.email} />
          </div>
          <div className="grid gap-2">
            <Label>Função</Label>
            <select
              name="role"
              defaultValue={user?.role || 'operacao'}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="admin">Administrador</option>
              <option value="direcao">Direção</option>
              <option value="curadoria">Curadoria</option>
              <option value="comercial">Comercial</option>
              <option value="financeiro">Financeiro</option>
              <option value="marketing">Marketing</option>
              <option value="operacao">Operação</option>
            </select>
          </div>
          <Button type="submit" className="mt-2">
            Salvar Usuário
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
