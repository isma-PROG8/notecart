import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import type { Item } from '../types'
import { useItems } from '../hooks/useItems'

interface ItemsContextValue {
  items: Item[];
  loading: boolean;
  error: string | null;
  retry: () => void;
  toggleChecked: (id: string) => Promise<void>;
  toggleImportant: (id: string) => Promise<void>;
  addItem: (name: string, quantity?: number, unit?: string) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  changeSection: (id: string, section: string) => Promise<void>;
  finishShopping: () => Promise<void>;
}

const ItemsContext = createContext<ItemsContextValue | null>(null)

interface ItemsProviderProps {
  children: ReactNode;
}

export function ItemsProvider({ children }: ItemsProviderProps) {
  const value = useItems()

  return (
    <ItemsContext.Provider value={value}>
      {children}
    </ItemsContext.Provider>
  )
}

export function useItemsContext() {
  const context = useContext(ItemsContext)

  if (context === null) {
    throw new Error("useItemsContext debe usarse dentro de ItemsProvider")
  }

  return context
}