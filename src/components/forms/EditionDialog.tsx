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
import useEditionStore, { Edition } from '@/stores/useEditionStore'
import { addAuditLog } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'

export function EditionDialog({
  children,
  edition,
}: {
  children: React.ReactNode
  edition?: Edition
}) {
  const [open, setOpen] = useState(false)
  const { get, set } = useEditionStore()

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as any
    const items = get().items

    if (edition) {
      set({
        items: items.map((i) =>
          i.id === edition.id ? { ...i, ...d, capacity: Number(d.capacity) } : i,
        ),
      })
      addAuditLog('Editou', 'Edição', `Edição ${d.name} atualizada`)
    } else {
      if (items.some((i) => i.code === d.code && !i.deletedAt)) {
        return toast({ variant: 'destructive', description: 'Código já existe' })
      }
      set({
        items: [
          { ...d, id: Date.now().toString(), capacity: Number(d.capacity), deletedAt: null },
          ...items,
        ],
      })
      addAuditLog('Criou', 'Edição', `Edição ${d.name} criada`)
    }
    toast({ description: 'Salvo com sucesso' })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{edition ? 'Editar Edição' : 'Nova Edição'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid grid-cols-2 gap-4 mt-2">
          <div className="grid gap-2 col-span-2 md:col-span-1">
            <Label>Nome</Label>
            <Input name="name" required defaultValue={edition?.name} />
          </div>
          <div className="grid gap-2 col-span-2 md:col-span-1">
            <Label>Código</Label>
            <Input name="code" required defaultValue={edition?.code} />
          </div>
          <div className="grid gap-2 col-span-2 md:col-span-1">
            <Label>Data Início</Label>
            <Input type="date" name="startDate" required defaultValue={edition?.startDate} />
          </div>
          <div className="grid gap-2 col-span-2 md:col-span-1">
            <Label>Data Fim</Label>
            <Input type="date" name="endDate" required defaultValue={edition?.endDate} />
          </div>
          <div className="grid gap-2 col-span-2">
            <Label>Local (Nome)</Label>
            <Input name="locationName" required defaultValue={edition?.locationName} />
          </div>
          <div className="grid gap-2 col-span-2">
            <Label>Endereço</Label>
            <Input name="address" required defaultValue={edition?.address} />
          </div>
          <div className="grid gap-2 col-span-2 md:col-span-1">
            <Label>Cidade</Label>
            <Input name="city" required defaultValue={edition?.city} />
          </div>
          <div className="grid gap-2 col-span-2 md:col-span-1">
            <Label>Estado</Label>
            <Input name="state" required defaultValue={edition?.state} />
          </div>
          <div className="grid gap-2 col-span-2 md:col-span-1">
            <Label>Status</Label>
            <select
              name="status"
              defaultValue={edition?.status || 'Rascunho'}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Rascunho">Rascunho</option>
              <option value="Planejamento">Planejamento</option>
              <option value="Inscrições Abertas">Inscrições Abertas</option>
              <option value="Comercialização">Comercialização</option>
              <option value="Finalizada">Finalizada</option>
            </select>
          </div>
          <div className="grid gap-2 col-span-2 md:col-span-1">
            <Label>Capacidade Total</Label>
            <Input type="number" name="capacity" required defaultValue={edition?.capacity} />
          </div>
          <Button type="submit" className="col-span-2 mt-4">
            Salvar Edição
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
