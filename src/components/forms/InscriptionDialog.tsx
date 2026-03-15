import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useState } from 'react'
import useInscriptionStore, { Inscription } from '@/stores/useInscriptionStore'
import useBrandStore from '@/stores/useBrandStore'
import useEditionStore from '@/stores/useEditionStore'
import { addAuditLog } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'

export function InscriptionDialog({
  children,
  inscription,
  prefilledEditionId,
}: {
  children: React.ReactNode
  inscription?: Inscription
  prefilledEditionId?: string
}) {
  const [open, setOpen] = useState(false)
  const { get, set } = useInscriptionStore()
  const brands = useBrandStore.get().items.filter((b) => !b.deletedAt)
  const editions = useEditionStore.get().items.filter((e) => !e.deletedAt)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as any

    const items = get().items
    if (
      !inscription &&
      items.some((i) => i.editionId === d.editionId && i.brandId === d.brandId && !i.deletedAt)
    ) {
      return toast({
        variant: 'destructive',
        description: 'Esta marca já está inscrita nesta edição',
      })
    }

    if (inscription) {
      set({ items: items.map((i) => (i.id === inscription.id ? { ...i, ...d } : i)) })
      addAuditLog('Editou', 'Inscrição', `Inscrição da marca atualizada via painel`)
    } else {
      set({
        items: [
          {
            ...d,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            deletedAt: null,
          },
          ...items,
        ],
      })
      addAuditLog('Criou', 'Inscrição', `Nova inscrição registrada manualmente`)
    }
    toast({ description: 'Salvo com sucesso' })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{inscription ? 'Editar Inscrição' : 'Inscrição Manual'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4 mt-2">
          <div className="grid gap-2">
            <Label>Edição *</Label>
            <select
              name="editionId"
              required
              defaultValue={inscription?.editionId || prefilledEditionId || ''}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
              disabled={!!inscription}
            >
              <option value="" disabled>
                Selecione...
              </option>
              {editions.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <Label>Marca *</Label>
            <select
              name="brandId"
              required
              defaultValue={inscription?.brandId || ''}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
              disabled={!!inscription}
            >
              <option value="" disabled>
                Selecione...
              </option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.cnpj || b.instagram})
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <Label>Categoria do Estande</Label>
            <select
              name="category"
              defaultValue={inscription?.category || ''}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Não Definida</option>
              <option value="Vestuário">Vestuário</option>
              <option value="Acessórios">Acessórios</option>
              <option value="Gastronomia">Gastronomia</option>
              <option value="Decoração">Decoração</option>
              <option value="Arte">Arte</option>
            </select>
          </div>
          <div className="grid gap-2">
            <Label>Tamanho do Estande</Label>
            <select
              name="size"
              defaultValue={inscription?.size || ''}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Não Definido</option>
              <option value="1x1m">1x1m</option>
              <option value="2x2m">2x2m</option>
              <option value="3x3m">3x3m</option>
              <option value="Customizado">Customizado</option>
            </select>
          </div>
          <div className="grid gap-2">
            <Label>Status</Label>
            <select
              name="status"
              defaultValue={inscription?.status || 'Inscrito'}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Inscrito">Inscrito</option>
              <option value="Em Análise">Em Análise</option>
              <option value="Aprovado Curadoria">Aprovado Curadoria</option>
              <option value="Aprovado">Aprovado</option>
              <option value="Em Negociação">Em Negociação</option>
              <option value="Lista de Espera">Lista de Espera</option>
              <option value="Reprovado Curadoria">Reprovado Curadoria</option>
              <option value="Reprovado">Reprovado</option>
            </select>
          </div>
          <Button type="submit" className="mt-2">
            Salvar Inscrição
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
