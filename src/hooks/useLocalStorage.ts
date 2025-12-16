import { useState, useEffect, useCallback } from 'react'

/**
 * Hook para gerenciar estado com sincronização no localStorage
 * Substitui o useKV do GitHub Spark
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  // Estado para armazenar o valor
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // Tenta recuperar do localStorage
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error loading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // Função para atualizar o valor
  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      try {
        // Permite que value seja uma função como no useState
        const valueToStore = value instanceof Function ? value(storedValue) : value
        
        // Salva no estado
        setStoredValue(valueToStore)
        
        // Salva no localStorage
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
        
        // Dispara evento customizado para sincronizar entre abas
        window.dispatchEvent(
          new CustomEvent('local-storage', {
            detail: { key, value: valueToStore },
          })
        )
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error)
      }
    },
    [key, storedValue]
  )

  // Sincroniza mudanças de outras abas
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent | CustomEvent) => {
      if (e instanceof StorageEvent) {
        if (e.key === key && e.newValue !== null) {
          try {
            setStoredValue(JSON.parse(e.newValue))
          } catch (error) {
            console.error(`Error parsing localStorage key "${key}":`, error)
          }
        }
      } else if (e instanceof CustomEvent) {
        if (e.detail.key === key) {
          setStoredValue(e.detail.value)
        }
      }
    }

    window.addEventListener('storage', handleStorageChange as EventListener)
    window.addEventListener('local-storage', handleStorageChange as EventListener)

    return () => {
      window.removeEventListener('storage', handleStorageChange as EventListener)
      window.removeEventListener('local-storage', handleStorageChange as EventListener)
    }
  }, [key])

  return [storedValue, setValue]
}
