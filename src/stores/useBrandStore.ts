import { createStore } from '@/lib/store'

export type Brand = {
  id: string
  name: string
  legalName?: string
  cnpj?: string
  instagram: string
  website?: string
  description?: string
  mainSegment?: string
  secondarySegment?: string
  operationTime?: string
  city?: string
  state?: string
  status: string
  deletedAt: string | null
}

const useBrandStore = createStore<{ items: Brand[] }>({
  items: [
    {
      id: '1',
      name: 'EcoFashion Brasil',
      legalName: 'EcoFashion Confecções LTDA',
      cnpj: '12.345.678/0001-90',
      instagram: '@ecofashionbr',
      website: 'www.ecofashion.com.br',
      description: 'Moda sustentável e ecológica',
      mainSegment: 'upcycling',
      secondarySegment: 'acessorios',
      city: 'São Paulo',
      state: 'SP',
      status: 'Ativo',
      deletedAt: null,
    },
    {
      id: '2',
      name: 'Sustenta Style',
      cnpj: '98.765.432/0001-10',
      instagram: '@sustentastyle',
      description: 'Brechó premium de luxo',
      mainSegment: 'brecho',
      city: 'Rio de Janeiro',
      state: 'RJ',
      status: 'Ativo',
      deletedAt: null,
    },
  ],
})

export default useBrandStore
