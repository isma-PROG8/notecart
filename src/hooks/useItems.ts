import { useState, useEffect, useCallback } from 'react'
import { createItem, deleteItem, finishPurchase, getItems, updateItem } from '../api/client'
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

    const addItem = useCallback(async function (name: string, quantity?: number, unit?: string) {
    const createdItem = await createItem({ name: name, quantity: quantity, unit: unit })

    setItems(function (currentItems) {
      return [...currentItems, createdItem]
    })
  }, [])

    const removeItem = useCallback(async function (id: string) {
    try {
      await deleteItem(id)

      setItems(function (currentItems) {
        return currentItems.filter(function (currentItem) {
          return currentItem.id !== id
        })
      })
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    }
  }, [])

    const finishShopping = useCallback(async function () {
    await finishPurchase()
    setItems([])
  }, [])

    const toggleImportant = useCallback(async function (id: string) {
    const item = items.find(function (currentItem) {
      return currentItem.id === id
    })

    if (item === undefined) {
      return
    }

    try {
      const updatedItem = await updateItem(id, { important: !item.important })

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

    const changeSection = useCallback(async function (id: string, section: string) {
    try {
      const updatedItem = await updateItem(id, { section: section })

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
  }, [])

       return { items, loading, error, retry, toggleChecked, toggleImportant, changeSection, addItem, removeItem, finishShopping }
}