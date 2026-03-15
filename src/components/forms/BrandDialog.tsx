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
import useBrandStore, { Brand } from '@/stores/useBrandStore'
import { addAuditLog } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'

export function BrandDialog({ children, brand }: { children: React.ReactNode; brand?: Brand }) {
  const [open, setOpen] = useState(false)
  const { get, set } = useBrandStore()

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as any

    const items = get().items
    if (!brand && d.cnpj && items.some((i) => i.cnpj === d.cnpj && !i.deletedAt)) {
      return toast({ variant: 'destructive', description: 'Marca já cadastrada com este CNPJ' })
    }

    if (brand) {
      set({ items: items.map((i) => (i.id === brand.id ? { ...i, ...d } : i)) })
      addAuditLog('Editou', 'Marca', `Marca ${d.name} atualizada`)
    } else {
      set({ items: [{ ...d, id: Date.now().toString(), deletedAt: null }, ...items] })
      addAuditLog('Criou', 'Marca', `Marca ${d.name} criada`)
    }
    toast({ description: 'Salvo com sucesso' })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{brand ? 'Editar Marca' : 'Nova Marca'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4 mt-2">
          <div className="grid gap-2">
            <Label>Nome Fantasia *</Label>
            <Input name="name" required defaultValue={brand?.name} />
          </div>
          <div className="grid gap-2">
            <Label>CNPJ</Label>
            <Input name="cnpj" defaultValue={brand?.cnpj} placeholder="00.000.000/0000-00" />
          </div>
          <div className="grid gap-2">
            <Label>Instagram</Label>
            <Input name="instagram" defaultValue={brand?.instagram} placeholder="@marca" />
          </div>
          <div className="grid gap-2">
            <Label>Status</Label>
            <select
              name="status"
              defaultValue={brand?.status || 'Ativo'}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Em Curadoria">Em Curadoria</option>
            </select>
          </div>
          <Button type="submit" className="mt-2">
            Salvar Marca
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
