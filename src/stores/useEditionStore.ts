import { createStore } from '@/lib/store'

export type Edition = {
  id: string
  name: string
  code: string
  startDate: string
  endDate: string
  locationName: string
  address: string
  city: string
  state: string
  status: string
  capacity: number
  deletedAt: string | null
}

const useEditionStore = createStore<{ items: Edition[] }>({
  items: [
    {
      id: '1',
      name: 'Feira Toblu - Primavera 2024',
      code: 'TOB-PRI-24',
      startDate: '2024-09-10',
      endDate: '2024-09-12',
      locationName: 'Pavilhão de Exposições',
      address: 'Rua das Flores, 123',
      city: 'São Paulo',
      state: 'SP',
      status: 'Inscrições Abertas',
      capacity: 80,
      deletedAt: null,
    },
    {
      id: '2',
      name: 'Feira Toblu - Verão 2024',
      code: 'TOB-VER-24',
      startDate: '2024-01-15',
      endDate: '2024-01-20',
      locationName: 'Centro de Eventos Sol',
      address: 'Av Central, 1000',
      city: 'Rio de Janeiro',
      state: 'RJ',
      status: 'Finalizada',
      capacity: 50,
      deletedAt: null,
    },
  ],
})

export default useEditionStore
