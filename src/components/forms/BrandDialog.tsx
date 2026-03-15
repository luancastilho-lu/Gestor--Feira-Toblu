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
import { Textarea } from '@/components/ui/textarea'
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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{brand ? 'Editar Marca' : 'Nova Marca'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <div className="grid gap-2">
            <Label>Nome Fantasia *</Label>
            <Input name="name" required defaultValue={brand?.name} />
          </div>
          <div className="grid gap-2">
            <Label>Razão Social</Label>
            <Input name="legalName" defaultValue={brand?.legalName} />
          </div>
          <div className="grid gap-2">
            <Label>CNPJ</Label>
            <Input name="cnpj" defaultValue={brand?.cnpj} placeholder="00.000.000/0000-00" />
          </div>
          <div className="grid gap-2">
            <Label>Instagram *</Label>
            <Input name="instagram" required defaultValue={brand?.instagram} placeholder="@marca" />
          </div>
          <div className="grid gap-2">
            <Label>Segmento Principal</Label>
            <select
              name="mainSegment"
              defaultValue={brand?.mainSegment || ''}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Selecione...</option>
              <option value="brecho">Brechó</option>
              <option value="artesanato">Artesanato</option>
              <option value="bem_estar">Bem-estar</option>
              <option value="upcycling">Upcycling</option>
              <option value="acessorios">Acessórios</option>
            </select>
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
          <div className="grid gap-2">
            <Label>Cidade</Label>
            <Input name="city" defaultValue={brand?.city} />
          </div>
          <div className="grid gap-2">
            <Label>Estado (UF)</Label>
            <Input name="state" defaultValue={brand?.state} maxLength={2} />
          </div>
          <div className="grid gap-2 md:col-span-2">
            <Label>Descrição</Label>
            <Textarea name="description" defaultValue={brand?.description} rows={2} />
          </div>
          <Button type="submit" className="md:col-span-2 mt-2">
            Salvar Marca
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
