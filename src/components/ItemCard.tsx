import type { Item } from '../types'
import { useItemsContext } from '../context/ItemsContext'

interface ItemCardProps {
  item: Item;
  showCheck: boolean;
}

function ItemCard({ item, showCheck }: ItemCardProps) {
  const { toggleChecked } = useItemsContext()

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
      <span className={item.checked ? "text-xl line-through text-gray-400" : "text-xl"}>
        {item.name}
        {item.quantity && (
          <span className="text-gray-500"> · {item.quantity} {item.unit}</span>
        )}
      </span>
    </div>
  )
}

export default ItemCard