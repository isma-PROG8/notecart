import { useState, useEffect, useCallback } from 'react'
import { getItems, updateItem } from '../api/client'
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

    const toggleChecked = useCallback(async function (id: string) {
    const item = items.find(function (currentItem) {
      return currentItem.id === id
    })

    if (item === undefined) {
      return
    }

    try {
      const updatedItem = await updateItem(id, { checked: !item.checked })

      setItems(function (currentItems) {
        return currentItems.map(function (currentItem) {
          if (currentItem.id === id) {
            return updatedItem
          }
          return currentItem
        })
      })
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    }
  }, [items])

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