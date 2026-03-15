import { useParams, Link } from 'react-router-dom'
import useBrandStore from '@/stores/useBrandStore'
import useContactStore from '@/stores/useContactStore'
import useInscriptionStore from '@/stores/useInscriptionStore'
import useEditionStore from '@/stores/useEditionStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { StatusBadge } from '@/components/StatusBadge'
import { ArrowLeft, Edit, Mail, Phone, Calendar, MapPin, Store } from 'lucide-react'
import { BrandDialog } from '@/components/forms/BrandDialog'
import { Button } from '@/components/ui/button'

export default function BrandDetail() {
  const { id } = useParams()
  const brand = useBrandStore().state.items.find((b) => b.id === id && !b.deletedAt)
  const contactsStore = useContactStore().state
  const inscriptions = useInscriptionStore().state.items.filter(
    (i) => i.brandId === id && !i.deletedAt,
  )
  const editions = useEditionStore().state.items

  if (!brand) return <div className="p-8 text-center text-slate-500">Marca não encontrada.</div>

  const linkedContactsIds = contactsStore.links
    .filter((l) => l.brandId === id)
    .map((l) => l.contactId)

  // Also include contacts linked directly via inscriptions
  const directInscContactIds = inscriptions.map((i) => i.contactId).filter(Boolean)
  const allLinkedIds = Array.from(new Set([...linkedContactsIds, ...directInscContactIds]))

  const linkedContacts = contactsStore.items.filter(
    (c) => allLinkedIds.includes(c.id) && !c.deletedAt,
  )

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link to="/marcas">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            {brand.name} <StatusBadge status={brand.status} className="text-xs" />
          </h1>
          <p className="text-sm text-slate-500 font-mono mt-0.5">
            CNPJ: {brand.cnpj || 'Não informado'} • {brand.instagram || 'Sem Instagram'}
          </p>
        </div>
        <div className="ml-auto">
          <BrandDialog brand={brand}>
            <Button variant="secondary" className="gap-2">
              <Edit className="h-4 w-4" /> Editar Detalhes
            </Button>
          </BrandDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Store className="h-4 w-4 text-primary" /> Informações Gerais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <span className="text-slate-500 block">Razão Social</span>
                <span className="font-medium text-slate-900">{brand.legalName || '-'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Segmento Principal</span>
                <span className="font-medium text-slate-900 capitalize">
                  {brand.mainSegment?.replace('_', ' ') || '-'}
                </span>
              </div>
              {(brand.city || brand.state) && (
                <div>
                  <span className="text-slate-500 block">Localização</span>
                  <span className="font-medium text-slate-900 flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {brand.city}/{brand.state}
                  </span>
                </div>
              )}
              {brand.description && (
                <div>
                  <span className="text-slate-500 block">Descrição</span>
                  <p className="text-slate-700 mt-1 leading-relaxed">{brand.description}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Tabs defaultValue="contacts" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="contacts">Contatos ({linkedContacts.length})</TabsTrigger>
              <TabsTrigger value="history">Histórico de Feiras ({inscriptions.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="contacts" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {linkedContacts.map((c) => {
                  const isMain = contactsStore.links.find(
                    (l) => l.contactId === c.id && l.brandId === id,
                  )?.isMain
                  return (
                    <Card key={c.id} className={isMain ? 'border-primary shadow-sm relative' : ''}>
                      {isMain && (
                        <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] uppercase font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">
                          Principal
                        </div>
                      )}
                      <CardHeader className="pb-2">
                        <CardTitle className="text-base">{c.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm text-slate-600">
                        {c.email && (
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-slate-400" /> {c.email}
                          </div>
                        )}
                        {c.whatsapp && (
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-slate-400" /> {c.whatsapp}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
                {linkedContacts.length === 0 && (
                  <div className="col-span-full p-8 text-center text-slate-500 border border-dashed rounded-lg bg-white">
                    Nenhum contato vinculado.
                  </div>
                )}
              </div>
            </TabsContent>
            <TabsContent value="history" className="mt-6">
              <div className="space-y-4">
                {inscriptions.map((insc) => {
                  const ed = editions.find((e) => e.id === insc.editionId)
                  return (
                    <Card key={insc.id} className="hover:shadow-md transition">
                      <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4">
                        <div>
                          <h4 className="font-semibold text-slate-800 flex items-center gap-2 hover:underline">
                            <Link to={`/inscricoes/${insc.id}`} className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-primary" />{' '}
                              {ed?.name || 'Edição Desconhecida'}
                            </Link>
                          </h4>
                          <p className="text-sm text-slate-500 mt-1">
                            Inscrito em: {new Date(insc.createdAt).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <StatusBadge status={insc.status} />
                      </CardContent>
                    </Card>
                  )
                })}
                {inscriptions.length === 0 && (
                  <div className="p-8 text-center text-slate-500 border border-dashed rounded-lg bg-white">
                    Nenhuma participação registrada.
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
