import type { Purchase } from '../types'
import { formatDate } from '../utils/formatDate'

interface PurchaseCardProps {
  purchase: Purchase;
}

function PurchaseCard({ purchase }: PurchaseCardProps) {
  return (
    <article className="flex flex-col gap-2 p-4 bg-white rounded-lg border border-gray-200">
      <h3 className="text-xl font-bold">{formatDate(purchase.date)}</h3>
      <p className="text-gray-500">{purchase.items.length} productos</p>
      <ul className="list-disc pl-6 text-lg">
        {purchase.items.map(function (item) {
          return <li key={item.id}>{item.name}</li>
        })}
      </ul>
    </article>
  )
}

export default PurchaseCard