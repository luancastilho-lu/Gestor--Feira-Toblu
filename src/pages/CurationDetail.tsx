import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import useInscriptionStore from '@/stores/useInscriptionStore'
import useBrandStore from '@/stores/useBrandStore'
import useContactStore from '@/stores/useContactStore'
import useEditionStore from '@/stores/useEditionStore'
import { addAuditLog } from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { StatusBadge } from '@/components/StatusBadge'
import { toast } from '@/hooks/use-toast'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  ArrowLeft,
  ExternalLink,
  Store,
  User,
  CheckCircle2,
  Clock,
  XCircle,
  Info,
} from 'lucide-react'

export default function CurationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { state, set: setInscriptions } = useInscriptionStore()
  const inscriptions = state.items
  const insc = inscriptions.find((i) => i.id === id && !i.deletedAt)
  const brand = useBrandStore.get().items.find((b) => b.id === insc?.brandId)
  const contact = useContactStore.get().items.find((c) => c.id === insc?.contactId)
  const edition = useEditionStore.get().items.find((e) => e.id === insc?.editionId)

  const [score, setScore] = useState(insc?.notaCuradoria?.toString() || '')
  const [report, setReport] = useState(insc?.parecerCuradoria || '')
  const [rejectReason, setRejectReason] = useState(insc?.motivoReprovacao || '')
  const [openReject, setOpenReject] = useState(false)

  if (!insc) return <div className="p-8 text-center text-slate-500">Inscrição não encontrada.</div>

  const updateStatus = (newStatus: string, extra: any = {}) => {
    setInscriptions((state) => ({
      items: state.items.map((i) =>
        i.id === id
          ? { ...i, status: newStatus, dataAnalise: new Date().toISOString(), ...extra }
          : i,
      ),
    }))
    addAuditLog('Curadoria', 'Inscrição', `Inscrição ${id} avaliada como ${newStatus}`)
    toast({ description: `Status atualizado para ${newStatus}` })
    navigate('/curadoria')
  }

  const handleApprove = () => {
    if (!score || !report.trim()) {
      return toast({
        variant: 'destructive',
        description: 'Nota de Curadoria e Parecer Técnico são obrigatórios para aprovar.',
      })
    }
    updateStatus('Aprovado Curadoria', { notaCuradoria: Number(score), parecerCuradoria: report })
  }

  const handleWaitlist = () => {
    updateStatus('Lista de Espera', {
      notaCuradoria: score ? Number(score) : undefined,
      parecerCuradoria: report,
    })
  }

  const handleReject = () => {
    if (!rejectReason.trim()) {
      return toast({
        variant: 'destructive',
        description: 'Motivo da reprovação é obrigatório.',
      })
    }
    updateStatus('Reprovado Curadoria', {
      notaCuradoria: score ? Number(score) : undefined,
      parecerCuradoria: report,
      motivoReprovacao: rejectReason,
    })
    setOpenReject(false)
  }

  return (
    <div className="space-y-6 animate-fade-in-up max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link to="/curadoria">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            Análise: {brand?.name || 'Desconhecida'}{' '}
            <StatusBadge status={insc.status} className="text-xs" />
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Edição: {edition?.name || 'N/A'} • Inscrito em:{' '}
            {new Date(insc.createdAt).toLocaleString('pt-BR')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Store className="h-4 w-4 text-primary" /> Dados da Marca
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">Nome Fantasia:</span>
              <span className="font-medium text-slate-900">{brand?.name}</span>
              <span className="text-slate-500">Segmento Principal:</span>
              <span className="capitalize">{brand?.mainSegment?.replace('_', ' ') || '-'}</span>
              <span className="text-slate-500">Instagram:</span>
              {brand?.instagram ? (
                <a
                  href={`https://instagram.com/${brand.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline flex items-center gap-1"
                >
                  {brand.instagram} <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                '-'
              )}
              <span className="text-slate-500">Localização:</span>
              <span>
                {brand?.city}/{brand?.state}
              </span>
            </div>
            {brand?.description && (
              <div className="pt-2 border-t mt-2">
                <span className="text-slate-500 block mb-1">Descrição:</span>
                <p className="text-slate-700 leading-relaxed">{brand.description}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="h-4 w-4 text-primary" /> Contato e Participação
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">Responsável:</span>
              <span className="font-medium text-slate-900">{contact?.name}</span>
              <span className="text-slate-500">Email:</span>
              <span>{contact?.email}</span>
              <span className="text-slate-500">WhatsApp:</span>
              <span>{contact?.whatsapp}</span>
              <span className="text-slate-500">Já participou?</span>
              <span>{insc.hasParticipatedBefore ? 'Sim' : 'Não'}</span>
              <span className="text-slate-500">Interesse Estande?</span>
              <span>{insc.interestedInBooth ? 'Sim' : 'Não'}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-t-4 border-t-purple-500 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-purple-600" /> Avaliação Técnica
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-2 max-w-sm">
            <Label>Nota de Curadoria *</Label>
            <select
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <option value="">Selecione uma nota...</option>
              <option value="1">1 - Não atende aos critérios</option>
              <option value="2">2 - Atende parcialmente</option>
              <option value="3">3 - Atende aos critérios básicos</option>
              <option value="4">4 - Muito bom, agrega valor</option>
              <option value="5">5 - Excelente, 100% alinhado</option>
            </select>
          </div>
          <div className="grid gap-2">
            <Label>Parecer Técnico *</Label>
            <Textarea
              value={report}
              onChange={(e) => setReport(e.target.value)}
              rows={4}
              placeholder="Descreva a avaliação da marca em relação ao conceito Consciente, estética, histórico, etc."
              className="focus-visible:ring-purple-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t">
            <Button
              onClick={handleApprove}
              className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
            >
              <CheckCircle2 className="h-4 w-4" /> Aprovar para Comercial
            </Button>
            <Button
              onClick={handleWaitlist}
              variant="outline"
              className="text-amber-600 border-amber-200 hover:bg-amber-50 gap-2"
            >
              <Clock className="h-4 w-4" /> Colocar em Espera
            </Button>

            <Dialog open={openReject} onOpenChange={setOpenReject}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="text-red-600 border-red-200 hover:bg-red-50 gap-2 ml-auto"
                >
                  <XCircle className="h-4 w-4" /> Reprovar
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Reprovar Inscrição</DialogTitle>
                </DialogHeader>
                <div className="grid gap-3 py-4">
                  <Label>Motivo da Reprovação *</Label>
                  <Textarea
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    rows={3}
                    placeholder="Descreva claramente por que a marca não foi aprovada..."
                  />
                </div>
                <Button onClick={handleReject} variant="destructive" className="w-full">
                  Confirmar Reprovação
                </Button>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
