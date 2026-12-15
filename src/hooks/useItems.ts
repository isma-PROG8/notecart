import { useState, useEffect, useCallback } from 'react'
import type { Item } from '../types'

const sampleItems: Item[] = [
  { id: "1", name: "Leche", quantity: 6, unit: "botellas", section: "Lácteos", important: false, checked: false },
  { id: "2", name: "Yogures", section: "Lácteos", important: false, checked: false },
  { id: "3", name: "Pan", section: "Panadería", important: true, checked: false },
  { id: "4", name: "Naranjas", quantity: 3, unit: "kg", section: "Fruta y verdura", important: false, checked: false },
  { id: "5", name: "Lejía", section: "Limpieza", important: false, checked: false },
]

export function useItems() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(function () {
    setTimeout(function () {
      setItems(sampleItems)
      setLoading(false)
    }, 500)
  }, [])
    const toggleChecked = useCallback(function (id: string) {
    setItems(function (currentItems) {
      return currentItems.map(function (item) {
        if (item.id === id) {
          return { ...item, checked: !item.checked }
        }
        return item
      })
    })
  }, [])

    const addItem = useCallback(function (name: string, quantity?: number, unit?: string) {
    const newItem: Item = {
      id: crypto.randomUUID(),
      name: name,
      quantity: quantity,
      unit: unit,
      section: "Otros",
      important: false,
      checked: false,
    }

    setItems(function (currentItems) {
      return [...currentItems, newItem]
    })
  }, [])

  return { items, loading, toggleChecked, addItem }
}