import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import useEditionStore from '@/stores/useEditionStore'
import useBrandStore from '@/stores/useBrandStore'
import useContactStore from '@/stores/useContactStore'
import useInscriptionStore from '@/stores/useInscriptionStore'
import { addAuditLog } from '@/stores/useAppStore'
import { toast } from '@/hooks/use-toast'
import { Store, CheckCircle2, Loader2 } from 'lucide-react'

const SEGMENTOS = [
  { value: 'brecho', label: 'Brechó' },
  { value: 'artesanato', label: 'Artesanato' },
  { value: 'bem_estar', label: 'Bem-estar' },
  { value: 'upcycling', label: 'Upcycling' },
  { value: 'acessorios', label: 'Acessórios' },
]

export default function PublicInscription() {
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const editions = useEditionStore
    .get()
    .items.filter((e) => !e.deletedAt && ['Inscrições Abertas', 'Em Curadoria'].includes(e.status))

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600)) // simulate network

    const d = Object.fromEntries(new FormData(e.currentTarget)) as any
    if (!d.editionId) {
      setLoading(false)
      return toast({ variant: 'destructive', description: 'Selecione uma edição válida.' })
    }
    if (!d.lgpdConsent || !d.termsAccepted) {
      setLoading(false)
      return toast({ variant: 'destructive', description: 'É necessário aceitar os termos.' })
    }

    const getB = useBrandStore.get
    const setB = useBrandStore.set
    const getC = useContactStore.get
    const setC = useContactStore.set
    const getI = useInscriptionStore.get
    const setI = useInscriptionStore.set

    // Deduplicate Contact
    let contactId = getC().items.find(
      (c) => !c.deletedAt && (c.email === d.email || c.whatsapp === d.whatsapp),
    )?.id
    if (!contactId) {
      contactId = Date.now().toString() + '-c'
      setC({
        items: [
          ...getC().items,
          {
            id: contactId,
            name: d.contactName,
            email: d.email,
            whatsapp: d.whatsapp,
            origin: 'Formulário Inscrição',
            lgpd: true,
            lgpdDate: new Date().toISOString(),
            deletedAt: null,
          },
        ],
      })
      addAuditLog('Criou', 'Contato', `Contato ${d.contactName} criado via inscrição pública`)
    }

    // Deduplicate Brand
    let brandId = getB().items.find((b) => !b.deletedAt && b.cnpj && b.cnpj === d.cnpj)?.id
    if (!brandId)
      brandId = getB().items.find(
        (b) =>
          !b.deletedAt &&
          b.name.toLowerCase() === d.name.toLowerCase() &&
          b.instagram === d.instagram,
      )?.id

    if (!brandId) {
      brandId = Date.now().toString() + '-b'
      setB({
        items: [
          ...getB().items,
          {
            id: brandId,
            name: d.name,
            legalName: d.legalName,
            cnpj: d.cnpj,
            instagram: d.instagram,
            website: d.website,
            description: d.description,
            mainSegment: d.mainSegment,
            secondarySegment: d.secondarySegment,
            operationTime: d.operationTime,
            city: d.city,
            state: d.state,
            status: 'Ativo',
            deletedAt: null,
          },
        ],
      })
      addAuditLog('Criou', 'Marca', `Marca ${d.name} criada via inscrição pública`)
    }

    // Duplication Block
    if (
      getI().items.some((i) => !i.deletedAt && i.editionId === d.editionId && i.brandId === brandId)
    ) {
      setLoading(false)
      addAuditLog('Bloqueio', 'Inscrição', `Inscrição duplicada bloqueada para marca ID ${brandId}`)
      return toast({
        variant: 'destructive',
        description: 'Já existe uma inscrição desta marca para esta edição.',
      })
    }

    setI({
      items: [
        {
          id: Date.now().toString() + '-i',
          editionId: d.editionId,
          brandId,
          contactId,
          status: 'Inscrito',
          roleInBrand: d.roleInBrand,
          preferredChannel: d.preferredChannel,
          hasParticipatedBefore: d.hasParticipatedBefore === 'true',
          previousEditionsText: d.previousEditionsText,
          interestedInBooth: d.interestedInBooth === 'true',
          generalNotes: d.generalNotes,
          lgpdConsent: true,
          lgpdConsentDate: new Date().toISOString(),
          termsAccepted: true,
          termsAcceptedDate: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          deletedAt: null,
        },
        ...getI().items,
      ],
    })
    addAuditLog('Criou', 'Inscrição', `Inscrição registrada para marca ID ${brandId}`)
    setLoading(false)
    setSuccess(true)
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <Card className="max-w-md w-full text-center py-12">
          <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
          <CardTitle className="text-2xl mb-2">Inscrição Recebida!</CardTitle>
          <CardDescription className="text-base px-6">
            Recebemos sua inscrição com sucesso. Nosso time vai analisar as informações e continuar
            o processo da Feira Toblu.
          </CardDescription>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
            <Store className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Inscrição de Expositores</h1>
          <p className="text-slate-500 mt-2">Feira Itinerante Toblu</p>
        </div>

        {editions.length === 0 ? (
          <Card className="p-8 text-center text-slate-500">
            Nenhuma edição aberta para inscrições no momento.
          </Card>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>1. Selecione a Edição</CardTitle>
              </CardHeader>
              <CardContent>
                <select
                  name="editionId"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2"
                >
                  <option value="">Selecione uma edição...</option>
                  {editions.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name} - {e.city}/{e.state}
                    </option>
                  ))}
                </select>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2. Dados da Marca</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Nome Fantasia *</Label>
                  <Input name="name" required />
                </div>
                <div className="grid gap-2">
                  <Label>Instagram *</Label>
                  <Input name="instagram" placeholder="@suamarca" required />
                </div>
                <div className="grid gap-2">
                  <Label>Razão Social</Label>
                  <Input name="legalName" />
                </div>
                <div className="grid gap-2">
                  <Label>CNPJ</Label>
                  <Input name="cnpj" placeholder="00.000.000/0000-00" />
                </div>
                <div className="grid gap-2 md:col-span-2">
                  <Label>Descrição da Marca *</Label>
                  <Textarea name="description" required rows={3} />
                </div>
                <div className="grid gap-2">
                  <Label>Segmento Principal *</Label>
                  <select
                    name="mainSegment"
                    required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Selecione...</option>
                    {SEGMENTOS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-2">
                  <Label>Segmento Secundário</Label>
                  <select
                    name="secondarySegment"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Nenhum</option>
                    {SEGMENTOS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid gap-2">
                  <Label>Cidade *</Label>
                  <Input name="city" required />
                </div>
                <div className="grid gap-2">
                  <Label>Estado (UF) *</Label>
                  <Input name="state" maxLength={2} required />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>3. Dados do Responsável</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Nome Completo *</Label>
                  <Input name="contactName" required />
                </div>
                <div className="grid gap-2">
                  <Label>Cargo na Marca</Label>
                  <Input name="roleInBrand" />
                </div>
                <div className="grid gap-2">
                  <Label>Email *</Label>
                  <Input type="email" name="email" required />
                </div>
                <div className="grid gap-2">
                  <Label>WhatsApp *</Label>
                  <Input name="whatsapp" placeholder="(00) 00000-0000" required />
                </div>
                <div className="grid gap-2 md:col-span-2">
                  <Label>Canal de Contato Preferido</Label>
                  <select
                    name="preferredChannel"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                    <option value="telefone">Ligação Telefônica</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>4. Participação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Já participou da Feira Toblu? *</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="hasParticipatedBefore" value="true" required /> Sim
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="hasParticipatedBefore" value="false" required /> Não
                    </label>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Se sim, quais edições?</Label>
                  <Input name="previousEditionsText" />
                </div>
                <div className="space-y-2">
                  <Label>Tem interesse na locação de estande/estrutura? *</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="interestedInBooth" value="true" required /> Sim
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="interestedInBooth" value="false" required /> Não
                    </label>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Observações Gerais</Label>
                  <Textarea name="generalNotes" rows={2} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-4">
                <label className="flex items-start gap-3">
                  <input type="checkbox" name="lgpdConsent" required className="mt-1" />
                  <span className="text-sm text-slate-600 leading-relaxed">
                    * Aceito a coleta e processamento dos meus dados de acordo com a LGPD.
                  </span>
                </label>
                <label className="flex items-start gap-3">
                  <input type="checkbox" name="termsAccepted" required className="mt-1" />
                  <span className="text-sm text-slate-600 leading-relaxed">
                    * Li e aceito os termos e condições de inscrição da Feira Toblu.
                  </span>
                </label>
                <Button type="submit" className="w-full h-12 text-lg mt-4" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />} Finalizar Inscrição
                </Button>
              </CardContent>
            </Card>
          </form>
        )}
      </div>
    </div>
  )
}
