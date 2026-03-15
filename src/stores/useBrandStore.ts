import { createStore } from '@/lib/store'

export type Brand = {
  id: string
  name: string
  cnpj: string
  instagram: string
  status: string
  deletedAt: string | null
}

const useBrandStore = createStore<{ items: Brand[] }>({
  items: [
    {
      id: '1',
      name: 'EcoFashion Brasil',
      cnpj: '12.345.678/0001-90',
      instagram: '@ecofashionbr',
      status: 'Ativo',
      deletedAt: null,
    },
    {
      id: '2',
      name: 'Sustenta Style',
      cnpj: '98.765.432/0001-10',
      instagram: '@sustentastyle',
      status: 'Ativo',
      deletedAt: null,
    },
  ],
})

export default useBrandStore
