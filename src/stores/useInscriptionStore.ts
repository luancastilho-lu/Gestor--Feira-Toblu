import { createStore } from '@/lib/store'

export type Inscription = {
  id: string
  editionId: string
  brandId: string
  contactId?: string
  status: string
  category?: string
  size?: string
  roleInBrand?: string
  preferredChannel?: string
  hasParticipatedBefore?: boolean
  previousEditionsText?: string
  interestedInBooth?: boolean
  generalNotes?: string
  lgpdConsent?: boolean
  lgpdConsentDate?: string
  termsAccepted?: boolean
  termsAcceptedDate?: string
  notaCuradoria?: number
  parecerCuradoria?: string
  motivoReprovacao?: string
  dataAnalise?: string
  createdAt: string
  deletedAt: string | null
}

const useInscriptionStore = createStore<{ items: Inscription[] }>({
  items: [
    {
      id: '1',
      editionId: '1',
      brandId: '1',
      contactId: '1',
      status: 'Aprovado Curadoria',
      category: 'Vestuário',
      size: '2x2m',
      roleInBrand: 'Fundadora',
      preferredChannel: 'whatsapp',
      hasParticipatedBefore: true,
      interestedInBooth: true,
      lgpdConsent: true,
      lgpdConsentDate: '2024-01-01T10:00:00Z',
      termsAccepted: true,
      termsAcceptedDate: '2024-01-01T10:00:00Z',
      notaCuradoria: 5,
      parecerCuradoria: 'Excelente projeto, super alinhado ao conceito.',
      dataAnalise: '2024-01-05T14:30:00Z',
      createdAt: '2024-01-01T10:00:00Z',
      deletedAt: null,
    },
    {
      id: '2',
      editionId: '1',
      brandId: '2',
      contactId: '2',
      status: 'Em Análise',
      category: 'Acessórios',
      size: '1x1m',
      createdAt: '2024-01-02T10:00:00Z',
      deletedAt: null,
    },
    {
      id: '3',
      editionId: '2',
      brandId: '1',
      contactId: '1',
      status: 'Inscrito',
      category: 'Vestuário',
      size: '3x3m',
      createdAt: '2024-01-03T10:00:00Z',
      deletedAt: null,
    },
  ],
})

export default useInscriptionStore
