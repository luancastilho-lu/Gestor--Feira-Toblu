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
import useContactStore, { Contact } from '@/stores/useContactStore'
import { addAuditLog } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'

export function ContactDialog({
  children,
  contact,
}: {
  children: React.ReactNode
  contact?: Contact
}) {
  const [open, setOpen] = useState(false)
  const { get, set } = useContactStore()

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as any
    if (!d.email && !d.whatsapp)
      return toast({ variant: 'destructive', description: 'Preencha Email ou WhatsApp' })

    const items = get().items
    if (
      !contact &&
      items.some(
        (i) =>
          ((d.email && i.email === d.email) || (d.whatsapp && i.whatsapp === d.whatsapp)) &&
          !i.deletedAt,
      )
    ) {
      return toast({
        variant: 'destructive',
        description: 'Contato já cadastrado com este Email ou WhatsApp',
      })
    }

    const payload = { ...d, lgpd: !!d.lgpd, lgpdDate: d.lgpd ? new Date().toISOString() : null }

    if (contact) {
      set({ items: items.map((i) => (i.id === contact.id ? { ...i, ...payload } : i)) })
      addAuditLog('Editou', 'Contato', `Contato ${d.name} atualizado`)
    } else {
      set({ items: [{ ...payload, id: Date.now().toString(), deletedAt: null }, ...items] })
      addAuditLog('Criou', 'Contato', `Contato ${d.name} criado`)
    }
    toast({ description: 'Salvo com sucesso' })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{contact ? 'Editar Contato' : 'Novo Contato'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4 mt-2">
          <div className="grid gap-2">
            <Label>Nome Completo *</Label>
            <Input name="name" required defaultValue={contact?.name} />
          </div>
          <div className="grid gap-2">
            <Label>Email</Label>
            <Input type="email" name="email" defaultValue={contact?.email} />
          </div>
          <div className="grid gap-2">
            <Label>WhatsApp</Label>
            <Input name="whatsapp" defaultValue={contact?.whatsapp} placeholder="(00) 00000-0000" />
          </div>
          <div className="grid gap-2">
            <Label>Origem</Label>
            <select
              name="origin"
              defaultValue={contact?.origin || 'Visitante'}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Expositor">Expositor</option>
              <option value="Visitante">Visitante</option>
              <option value="Fornecedor">Fornecedor</option>
              <option value="Parceiro">Parceiro</option>
            </select>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              name="lgpd"
              id="lgpd"
              defaultChecked={contact?.lgpd}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label htmlFor="lgpd">Consentimento LGPD</Label>
          </div>
          <Button type="submit" className="mt-2">
            Salvar Contato
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
