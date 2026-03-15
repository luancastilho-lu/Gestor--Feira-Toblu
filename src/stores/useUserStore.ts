import { createStore } from '@/lib/store'

export type User = {
  id: string
  name: string
  email: string
  role: string
  deletedAt: string | null
}
export type Permission = {
  id: string
  userId: string
  editionId: string
  view: boolean
  create: boolean
  edit: boolean
  approve: boolean
  del: boolean
}

const useUserStore = createStore<{ items: User[]; permissions: Permission[] }>({
  items: [
    {
      id: '1',
      name: 'Admin Principal',
      email: 'admin@toblu.com',
      role: 'Direção',
      deletedAt: null,
    },
    {
      id: '2',
      name: 'Carla Comercial',
      email: 'comercial@toblu.com',
      role: 'Comercial',
      deletedAt: null,
    },
  ],
  permissions: [],
})

export default useUserStore
