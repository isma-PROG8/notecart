import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { ReactNode } from 'react'
import { createList, getList } from '../api/client'

const STORAGE_KEY = 'notecart-list-code'

interface ListContextValue {
  code: string;
  joinList: (newCode: string) => Promise<void>;
  createNewList: () => Promise<void>;
}

const ListContext = createContext<ListContextValue | null>(null)

interface ListProviderProps {
  children: ReactNode;
}

export function ListProvider({ children }: ListProviderProps) {
  const [code, setCode] = useState<string | null>(function () {
    return localStorage.getItem(STORAGE_KEY)
  })
  const [error, setError] = useState<string | null>(null)

  const saveCode = useCallback(function (newCode: string) {
    localStorage.setItem(STORAGE_KEY, newCode)
    setCode(newCode)
  }, [])

  const createNewList = useCallback(async function () {
    const list = await createList()
    saveCode(list.code)
  }, [saveCode])

  const joinList = useCallback(async function (newCode: string) {
    const list = await getList(newCode.trim().toUpperCase())
    saveCode(list.code)
  }, [saveCode])

  const startList = useCallback(async function () {
    try {
      setError(null)
      await createNewList()
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    }
  }, [createNewList])

  useEffect(function () {
    if (code === null) {
      startList()
    }
  }, [code, startList])

  if (error !== null) {
    return (
      <div className="p-4 text-center">
        <p className="text-xl text-red-600">{error}</p>
        <button onClick={startList} className="mt-4 rounded-lg bg-blue-600 px-6 py-3 text-xl text-white">
          Reintentar
        </button>
      </div>
    )
  }

  if (code === null) {
    return <p className="p-4 text-center text-xl">Preparando tu lista...</p>
  }

  return (
    <ListContext.Provider value={{ code, joinList, createNewList }}>
      {children}
    </ListContext.Provider>
  )
}

export function useListContext() {
  const context = useContext(ListContext)

  if (context === null) {
    throw new Error("useListContext debe usarse dentro de ListProvider")
  }

  return context
}