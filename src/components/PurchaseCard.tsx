import type { Purchase } from '../types'
import { formatDate } from '../utils/formatDate'
import HistoryItem from './HistoryItem'

interface PurchaseCardProps {
  purchase: Purchase;
}

function PurchaseCard({ purchase }: PurchaseCardProps) {
  const boughtItems = purchase.items.filter(function (item) {
    return item.checked
  })

  const notBoughtItems = purchase.items.filter(function (item) {
    return !item.checked
  })

  return (
    <article className="flex flex-col gap-3 p-4 bg-white rounded-lg border border-gray-200">
      <h3 className="text-xl font-bold">{formatDate(purchase.date)}</h3>
        <p className="text-gray-500">
        {boughtItems.length} de {purchase.items.length} {purchase.items.length === 1 ? "producto comprado" : "productos comprados"}
      </p>

      {boughtItems.length > 0 && (
        <div>
          <h4 className="text-lg font-bold text-green-700">Comprado</h4>
          <ul className="text-lg">
            {boughtItems.map(function (item) {
              return <HistoryItem key={item.id} item={item} symbol="✓" />
            })}
          </ul>
        </div>
      )}

      {notBoughtItems.length > 0 && (
        <div>
          <h4 className="text-lg font-bold text-red-700">No comprado</h4>
          <ul className="text-lg">
            {notBoughtItems.map(function (item) {
              return <HistoryItem key={item.id} item={item} symbol="✗" />
            })}
          </ul>
        </div>
      )}
    </article>
  )
}

export default PurchaseCard