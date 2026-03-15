import { useState, useEffect } from 'react'

export function createStore<T>(initialData: T) {
  let data = initialData
  const listeners = new Set<(d: T) => void>()

  const set = (newData: Partial<T> | ((d: T) => Partial<T>)) => {
    data = { ...data, ...(typeof newData === 'function' ? newData(data) : newData) }
    listeners.forEach((l) => l(data))
  }

  const useStore = () => {
    const [state, setState] = useState(data)
    useEffect(() => {
      listeners.add(setState)
      return () => {
        listeners.delete(setState)
      }
    }, [])
    return { state, set, get: () => data }
  }

  useStore.get = () => data
  useStore.set = set

  return useStore
}
