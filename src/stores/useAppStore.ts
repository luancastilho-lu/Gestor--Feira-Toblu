import { createStore } from '@/lib/store'

export type Log = { id: string; action: string; entity: string; date: string; desc: string }
type AppState = { selectedEditionId: string; logs: Log[] }

const useAppStore = createStore<AppState>({
  selectedEditionId: 'all',
  logs: [
    {
      id: '1',
      action: 'Sistema',
      entity: 'Plataforma',
      date: new Date().toISOString(),
      desc: 'Plataforma Toblu inicializada.',
    },
  ],
})

export function addAuditLog(action: string, entity: string, desc: string) {
  const currentLogs = useAppStore.get().logs
  useAppStore.set({
    logs: [
      { id: Date.now().toString(), action, entity, date: new Date().toISOString(), desc },
      ...currentLogs,
    ],
  })
}

export default useAppStore
