import { createStore } from '@/lib/store'

export type Contact = {
  id: string
  name: string
  email: string
  whatsapp: string
  origin: string
  lgpd: boolean
  lgpdDate?: string
  deletedAt: string | null
}
export type BrandContact = { id: string; brandId: string; contactId: string; isMain: boolean }

const useContactStore = createStore<{ items: Contact[]; links: BrandContact[] }>({
  items: [
    {
      id: '1',
      name: 'Maria Silva',
      email: 'maria@ecofashion.com',
      whatsapp: '11999999999',
      origin: 'Expositor',
      lgpd: true,
      lgpdDate: new Date().toISOString(),
      deletedAt: null,
    },
    {
      id: '2',
      name: 'João Souza',
      email: 'joao@sustentastyle.com',
      whatsapp: '21988888888',
      origin: 'Expositor',
      lgpd: true,
      lgpdDate: new Date().toISOString(),
      deletedAt: null,
    },
  ],
  links: [
    { id: '1', brandId: '1', contactId: '1', isMain: true },
    { id: '2', brandId: '2', contactId: '2', isMain: true },
  ],
})

export default useContactStore
