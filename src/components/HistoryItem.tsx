import { useState } from 'react'
import type { Item } from '../types'
import { useItemsContext } from '../context/ItemsContext'

interface HistoryItemProps {
  item: Item;
  symbol: string;
}

function HistoryItem({ item, symbol }: HistoryItemProps) {
  const { items, addItem } = useItemsContext()
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState("")

  const alreadyInList = items.some(function (currentItem) {
    return currentItem.name.trim().toLowerCase() === item.name.trim().toLowerCase()
  })

  async function handleAdd() {
    setAdding(true)
    setError("")

    try {
      await addItem(item.name, item.quantity ?? undefined, item.unit ?? undefined)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setAdding(false)
    }
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-2 py-1">
      <span>{symbol} {item.name}</span>

      {alreadyInList ? (
        <span className="text-base text-gray-500">Ya está en la lista</span>
      ) : (
        <button onClick={handleAdd} disabled={adding} className="rounded-lg bg-blue-600 px-3 py-1 text-base font-bold text-white disabled:bg-gray-400">
          {adding ? "Añadiendo..." : "Añadir a la lista"}
        </button>
      )}

      {error !== "" && (
        <p className="w-full text-base text-red-600">{error}</p>
      )}
    </li>
  )
}

export default HistoryItem