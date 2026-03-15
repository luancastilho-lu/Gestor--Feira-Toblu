import { useParams, Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/StatusBadge'
import useInscriptionStore from '@/stores/useInscriptionStore'
import useBrandStore from '@/stores/useBrandStore'
import useContactStore from '@/stores/useContactStore'
import useEditionStore from '@/stores/useEditionStore'
import {
  ArrowLeft,
  MapPin,
  Store,
  User,
  Phone,
  Mail,
  Calendar,
  Info,
  Clock,
  CheckSquare,
} from 'lucide-react'

export default function InscriptionDetail() {
  const { id } = useParams()
  const { items: inscriptions } = useInscriptionStore.get()
  const insc = inscriptions.find((i) => i.id === id && !i.deletedAt)

  if (!insc) return <div className="p-8 text-center text-slate-500">Inscrição não encontrada.</div>

  const brand = useBrandStore.get().items.find((b) => b.id === insc.brandId)
  const contact = useContactStore.get().items.find((c) => c.id === insc.contactId)
  const edition = useEditionStore.get().items.find((e) => e.id === insc.editionId)

  const history = inscriptions.filter(
    (i) => i.brandId === insc.brandId && i.id !== insc.id && !i.deletedAt,
  )
  const editions = useEditionStore.get().items

  return (
    <div className="space-y-6 animate-fade-in-up max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link to="/inscricoes">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            Inscrição: {brand?.name || 'Marca Desconhecida'}{' '}
            <StatusBadge status={insc.status} className="text-xs" />
          </h1>
          <p className="text-sm text-slate-500 mt-0.5 flex items-center gap-2">
            <Calendar className="h-4 w-4" /> {edition?.name || 'Edição Removida'} • Recebido em:{' '}
            {new Date(insc.createdAt).toLocaleString('pt-BR')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
              <span className="text-slate-500">Razão Social:</span>
              <span>{brand?.legalName || '-'}</span>
              <span className="text-slate-500">CNPJ:</span>
              <span className="font-mono">{brand?.cnpj || '-'}</span>
              <span className="text-slate-500">Instagram:</span>
              <span className="text-blue-600">{brand?.instagram}</span>
              <span className="text-slate-500">Segmento Principal:</span>
              <span className="capitalize">{brand?.mainSegment?.replace('_', ' ') || '-'}</span>
              <span className="text-slate-500">Localização:</span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {brand?.city}/{brand?.state}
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
              <User className="h-4 w-4 text-primary" /> Dados do Responsável
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">Nome:</span>
              <span className="font-medium text-slate-900">{contact?.name}</span>
              <span className="text-slate-500">Cargo:</span>
              <span>{insc.roleInBrand || '-'}</span>
              <span className="text-slate-500 flex items-center gap-1">
                <Mail className="h-3 w-3" /> Email:
              </span>
              <span>{contact?.email}</span>
              <span className="text-slate-500 flex items-center gap-1">
                <Phone className="h-3 w-3" /> WhatsApp:
              </span>
              <span>{contact?.whatsapp}</span>
              <span className="text-slate-500">Canal Preferido:</span>
              <span className="capitalize">{insc.preferredChannel || '-'}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Info className="h-4 w-4 text-primary" /> Detalhes de Participação
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <span className="text-slate-500">Interesse em Estande:</span>
              <span className="font-medium">{insc.interestedInBooth ? 'Sim' : 'Não'}</span>
              <span className="text-slate-500">Já participou antes?</span>
              <span className="font-medium">{insc.hasParticipatedBefore ? 'Sim' : 'Não'}</span>
            </div>
            {insc.previousEditionsText && (
              <div className="pt-2">
                <span className="text-slate-500 block mb-1">Edições Anteriores:</span>
                <p className="text-slate-700">{insc.previousEditionsText}</p>
              </div>
            )}
            {insc.generalNotes && (
              <div className="pt-2 border-t mt-2">
                <span className="text-slate-500 block mb-1">Observações:</span>
                <p className="text-slate-700 italic">{insc.generalNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <CheckSquare className="h-4 w-4 text-primary" /> Conformidade e Termos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-start gap-2 text-emerald-700 bg-emerald-50 p-2 rounded">
              <Clock className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <strong>Consentimento LGPD</strong>
                <div className="text-xs mt-0.5">
                  Aceito em:{' '}
                  {insc.lgpdConsentDate
                    ? new Date(insc.lgpdConsentDate).toLocaleString('pt-BR')
                    : '-'}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2 text-emerald-700 bg-emerald-50 p-2 rounded">
              <Clock className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <strong>Termos de Inscrição</strong>
                <div className="text-xs mt-0.5">
                  Aceitos em:{' '}
                  {insc.termsAcceptedDate
                    ? new Date(insc.termsAcceptedDate).toLocaleString('pt-BR')
                    : '-'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" /> Histórico da Marca
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {history.map((h) => {
              const hEd = editions.find((e) => e.id === h.editionId)
              return (
                <div key={h.id} className="py-3 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-slate-800">
                      {hEd?.name || 'Edição Desconhecida'}
                    </p>
                    <p className="text-xs text-slate-500">
                      Inscrito em {new Date(h.createdAt).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <StatusBadge status={h.status} />
                </div>
              )
            })}
            {history.length === 0 && (
              <div className="py-4 text-slate-500 text-sm text-center">
                Nenhuma outra participação registrada.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
