import useEditionStore from '@/stores/useEditionStore'
import useInscriptionStore from '@/stores/useInscriptionStore'
import useBrandStore from '@/stores/useBrandStore'
import useAppStore from '@/stores/useAppStore'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { StatusBadge } from '@/components/StatusBadge'
import { MapPin, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Index() {
  const {
    state: { items: editions },
  } = useEditionStore()
  const {
    state: { items: inscriptions },
  } = useInscriptionStore()
  const {
    state: { items: brands },
  } = useBrandStore()
  const {
    state: { logs },
  } = useAppStore()

  const activeEditions = editions.filter(
    (e) => !e.deletedAt && ['Inscrições Abertas', 'Comercialização'].includes(e.status),
  )

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-t-4 border-t-purple-500 shadow-sm hover:shadow-md transition">
          <Link to="/curadoria" className="block h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                Fila de Curadoria
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-slate-800">
                {
                  inscriptions.filter(
                    (i) => !i.deletedAt && ['Inscrito', 'Em Análise'].includes(i.status),
                  ).length
                }
              </div>
              <p className="text-xs text-purple-600 mt-2 font-medium flex items-center gap-1">
                Analisar Inscrições <ArrowRight className="h-3 w-3" />
              </p>
            </CardContent>
          </Link>
        </Card>
        <Card className="border-t-4 border-t-blue-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Inscrições Ativas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-slate-800">
              {inscriptions.filter((i) => !i.deletedAt && !i.status.includes('Reprovado')).length}
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-amber-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Edições em Planejamento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-slate-800">
              {editions.filter((e) => !e.deletedAt && e.status === 'Planejamento').length}
            </div>
          </CardContent>
        </Card>
        <Card className="border-t-4 border-t-emerald-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">
              Total de Marcas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-slate-800">
              {brands.filter((b) => !b.deletedAt).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-semibold text-xl text-slate-800 border-b pb-2">Edições Ativas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeEditions.map((e) => {
              const insc = inscriptions.filter((i) => i.editionId === e.id && !i.deletedAt).length
              const perc = Math.min(100, Math.round((insc / (e.capacity || 1)) * 100))
              return (
                <Card key={e.id} className="hover:shadow-md transition">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <CardTitle className="text-base leading-tight">{e.name}</CardTitle>
                      <StatusBadge status={e.status} />
                    </div>
                    <CardDescription className="flex items-center gap-1 text-xs">
                      <MapPin className="h-3 w-3" /> {e.locationName}, {e.city}/{e.state}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between text-sm mb-1.5 text-slate-600">
                      <span>Ocupação ({perc}%)</span>
                      <span className="font-medium text-slate-900">
                        {insc} / {e.capacity}
                      </span>
                    </div>
                    <Progress value={perc} className="h-2 bg-slate-100" />
                  </CardContent>
                </Card>
              )
            })}
            {activeEditions.length === 0 && (
              <div className="col-span-2 p-8 text-center text-slate-500 bg-white rounded-lg border border-dashed">
                Nenhuma edição ativa no momento.
              </div>
            )}
          </div>
        </div>

        <Card className="flex flex-col shadow-sm border-slate-200 h-fit max-h-[500px]">
          <CardHeader className="bg-slate-50/50 border-b pb-3">
            <CardTitle className="text-base">Atividade Recente</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto p-0">
            <div className="divide-y divide-slate-100">
              {logs.slice(0, 15).map((log) => (
                <div key={log.id} className="p-4 hover:bg-slate-50 transition">
                  <p className="font-semibold text-sm text-slate-800">
                    {log.action} {log.entity}
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">{log.desc}</p>
                  <p className="text-xs text-slate-400 mt-1.5">
                    {new Date(log.date).toLocaleString('pt-BR')}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
