import type { Item } from '../types'
import { useItemsContext } from '../context/ItemsContext'
import { SECTIONS } from '../config/sections'

interface ItemCardProps {
  item: Item;
  showCheck: boolean;
}

function ItemCard({ item, showCheck }: ItemCardProps) {
  const { toggleChecked, toggleImportant, changeSection, removeItem } = useItemsContext()

  function handleRemove() {
    const confirmed = window.confirm("¿Quieres borrar «" + item.name + "» de la lista?")

    if (confirmed) {
      removeItem(item.id)
    }
  }

  return (
    <div className={item.important ? "flex flex-wrap items-center gap-3 p-4 rounded-lg bg-yellow-100 border-2 border-yellow-400" : "flex flex-wrap items-center gap-3 p-4 rounded-lg bg-white border border-gray-200"}>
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
        <div className="flex flex-wrap gap-2">
          <select
            value={item.section}
            onChange={function (event) { changeSection(item.id, event.target.value) }}
            aria-label={"Sección de " + item.name}
            className="text-lg px-3 py-2 rounded-lg border-2 border-gray-300 bg-white"
          >
            {SECTIONS.map(function (section) {
              return <option key={section} value={section}>{section}</option>
            })}
          </select>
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