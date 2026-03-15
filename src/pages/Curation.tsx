import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import useInscriptionStore from '@/stores/useInscriptionStore'
import useBrandStore from '@/stores/useBrandStore'
import useEditionStore from '@/stores/useEditionStore'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ExternalLink, ClipboardList, PieChart as PieChartIcon } from 'lucide-react'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { PieChart, Pie, Cell, Legend } from 'recharts'

const SEGMENT_COLORS: Record<string, string> = {
  brecho: 'hsl(var(--chart-1))',
  artesanato: 'hsl(var(--chart-2))',
  bem_estar: 'hsl(var(--chart-3))',
  upcycling: 'hsl(var(--chart-4))',
  acessorios: 'hsl(var(--chart-5))',
}

const chartConfig = {
  brecho: { label: 'Brechó', color: 'hsl(var(--chart-1))' },
  artesanato: { label: 'Artesanato', color: 'hsl(var(--chart-2))' },
  bem_estar: { label: 'Bem-estar', color: 'hsl(var(--chart-3))' },
  upcycling: { label: 'Upcycling', color: 'hsl(var(--chart-4))' },
  acessorios: { label: 'Acessórios', color: 'hsl(var(--chart-5))' },
  outros: { label: 'Outros', color: 'hsl(var(--muted))' },
}

export default function Curation() {
  const inscriptions = useInscriptionStore((s) => s.state.items)
  const brands = useBrandStore((s) => s.state.items)
  const editions = useEditionStore((s) => s.state.items)

  const [filterSegment, setFilterSegment] = useState('all')
  const [filterEdition, setFilterEdition] = useState('all')
  const [filterDate, setFilterDate] = useState('')

  const pendingInscriptions = useMemo(() => {
    return inscriptions
      .filter((i) => !i.deletedAt && ['Inscrito', 'Em Análise'].includes(i.status))
      .map((i) => {
        const brand = brands.find((b) => b.id === i.brandId)
        const edition = editions.find((e) => e.id === i.editionId)
        return { ...i, brand, edition }
      })
      .filter((i) => {
        if (filterSegment !== 'all' && i.brand?.mainSegment !== filterSegment) return false
        if (filterEdition !== 'all' && i.editionId !== filterEdition) return false
        if (filterDate && !i.createdAt.startsWith(filterDate)) return false
        return true
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [inscriptions, brands, editions, filterSegment, filterEdition, filterDate])

  const approvedMix = useMemo(() => {
    const approved = inscriptions.filter((i) => i.status === 'Aprovado Curadoria' && !i.deletedAt)
    const counts: Record<string, number> = {}
    approved.forEach((i) => {
      const br = brands.find((b) => b.id === i.brandId)
      const seg = br?.mainSegment || 'outros'
      counts[seg] = (counts[seg] || 0) + 1
    })
    return Object.entries(counts).map(([name, value]) => ({
      name,
      label: name.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      value,
      fill: SEGMENT_COLORS[name] || 'hsl(var(--muted))',
    }))
  }, [inscriptions, brands])

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-purple-600" /> Fila de Curadoria
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Análise de qualidade e alinhamento de marcas inscritas para manter o mix ideal.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader className="pb-3 border-b">
              <div className="flex flex-col sm:flex-row gap-3">
                <select
                  value={filterEdition}
                  onChange={(e) => setFilterEdition(e.target.value)}
                  className="flex h-10 w-full sm:w-auto rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="all">Todas Edições</option>
                  {editions
                    .filter((e) => !e.deletedAt)
                    .map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name}
                      </option>
                    ))}
                </select>
                <select
                  value={filterSegment}
                  onChange={(e) => setFilterSegment(e.target.value)}
                  className="flex h-10 w-full sm:w-auto rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="all">Todos os Segmentos</option>
                  <option value="brecho">Brechó</option>
                  <option value="artesanato">Artesanato</option>
                  <option value="bem_estar">Bem-estar</option>
                  <option value="upcycling">Upcycling</option>
                  <option value="acessorios">Acessórios</option>
                </select>
                <Input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-full sm:w-auto"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>Marca / Contato</TableHead>
                    <TableHead>Segmento</TableHead>
                    <TableHead>Local</TableHead>
                    <TableHead>Data de Inscrição</TableHead>
                    <TableHead className="text-right">Ação</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingInscriptions.map((i) => (
                    <TableRow key={i.id} className="hover:bg-slate-50/50">
                      <TableCell>
                        <div className="font-semibold text-slate-800">{i.brand?.name}</div>
                        {i.brand?.instagram && (
                          <a
                            href={`https://instagram.com/${i.brand.instagram.replace('@', '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-blue-600 hover:underline flex items-center gap-1 mt-0.5"
                          >
                            {i.brand.instagram} <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </TableCell>
                      <TableCell className="capitalize text-sm text-slate-600">
                        {i.brand?.mainSegment?.replace('_', ' ') || '-'}
                      </TableCell>
                      <TableCell className="text-sm text-slate-600">
                        {i.brand?.city ? `${i.brand.city}/${i.brand.state}` : '-'}
                      </TableCell>
                      <TableCell className="text-sm text-slate-500">
                        {new Date(i.createdAt).toLocaleDateString('pt-BR')}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="secondary" size="sm" asChild>
                          <Link to={`/curadoria/${i.id}`}>Analisar</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {pendingInscriptions.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                        Nenhuma inscrição pendente para os filtros selecionados.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <PieChartIcon className="h-5 w-5 text-primary" /> Product Mix (Aprovados)
              </CardTitle>
            </CardHeader>
            <CardContent>
              {approvedMix.length > 0 ? (
                <ChartContainer config={chartConfig} className="h-[280px] w-full mt-4">
                  <PieChart>
                    <Pie
                      data={approvedMix}
                      dataKey="value"
                      nameKey="label"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {approvedMix.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend />
                  </PieChart>
                </ChartContainer>
              ) : (
                <div className="h-[280px] flex items-center justify-center text-slate-400 text-sm border border-dashed rounded-lg mt-4">
                  Nenhuma marca aprovada ainda.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
