import { createStore } from '@/lib/store'

export type Inscription = {
  id: string
  editionId: string
  brandId: string
  status: string
  category: string
  size: string
  deletedAt: string | null
}

const useInscriptionStore = createStore<{ items: Inscription[] }>({
  items: [
    {
      id: '1',
      editionId: '1',
      brandId: '1',
      status: 'Aprovado',
      category: 'Vestuário',
      size: '2x2m',
      deletedAt: null,
    },
    {
      id: '2',
      editionId: '1',
      brandId: '2',
      status: 'Em Análise',
      category: 'Acessórios',
      size: '1x1m',
      deletedAt: null,
    },
    {
      id: '3',
      editionId: '2',
      brandId: '1',
      status: 'Inscrito',
      category: 'Vestuário',
      size: '3x3m',
      deletedAt: null,
    },
  ],
})

export default useInscriptionStore
