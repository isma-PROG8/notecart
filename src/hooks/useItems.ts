import { useState, useEffect, useCallback } from 'react'
import { getItems } from '../api/client'
import type { Item } from '../types'

export function useItems() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadItems = useCallback(async function () {
    try {
      const data = await getItems()
      setItems(data)
      setError(null)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(function () {
    loadItems()
  }, [loadItems])

  const retry = useCallback(function () {
    setLoading(true)
    setError(null)
    loadItems()
  }, [loadItems])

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

  return { items, loading, error, retry, toggleChecked, addItem }
}