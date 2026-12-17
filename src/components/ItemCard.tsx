import type { Item } from '../types'
import { useItemsContext } from '../context/ItemsContext'

interface ItemCardProps {
  item: Item;
  showCheck: boolean;
}

function ItemCard({ item, showCheck }: ItemCardProps) {
  const { toggleChecked, toggleImportant, removeItem } = useItemsContext()

  function handleRemove() {
    const confirmed = window.confirm("¿Quieres borrar «" + item.name + "» de la lista?")

    if (confirmed) {
      removeItem(item.id)
    }
  }

  return (
    <div className={item.important ? "flex items-center gap-3 p-4 rounded-lg bg-yellow-100 border-2 border-yellow-400" : "flex items-center gap-3 p-4 rounded-lg bg-white border border-gray-200"}>
      {showCheck && (
        <input
          type="checkbox"
          checked={item.checked}
          onChange={function () { toggleChecked(item.id) }}
          className="w-6 h-6"
        />
      )}
      <span className={item.checked ? "flex-1 text-xl line-through text-gray-400" : "flex-1 text-xl"}>
        {item.name}
        {item.quantity && (
          <span className="text-gray-500"> · {item.quantity} {item.unit}</span>
        )}
      </span>
      {!showCheck && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={function () { toggleImportant(item.id) }}
            aria-pressed={item.important}
            className="text-lg px-3 py-2 rounded-lg border-2 border-yellow-400"
          >
            {item.important ? "★ Importante" : "☆ Importante"}
          </button>
          <button
            type="button"
            onClick={handleRemove}
            className="text-lg px-3 py-2 rounded-lg border-2 border-red-400 text-red-700"
          >
            Borrar
          </button>
        </div>
      )}
    </div>
  )
}

export default ItemCard