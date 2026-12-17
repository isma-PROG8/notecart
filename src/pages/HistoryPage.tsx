import PurchaseCard from '../components/PurchaseCard'
import { usePurchases } from '../hooks/usePurchases'

function HistoryPage() {
  const { purchases, loading, error, retry } = usePurchases()

  if (loading) {
    return <p className="text-xl">Cargando el historial...</p>
  }

  if (error !== null) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-xl text-red-700">{error}</p>
        <button
          type="button"
          onClick={retry}
          className="rounded-lg bg-blue-600 px-6 py-3 text-xl font-bold text-white"
        >
          Reintentar
        </button>
      </div>
    )
  }

  if (purchases.length === 0) {
    return <p className="text-xl text-gray-500">Todavía no hay compras guardadas.</p>
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">Historial de compras</h2>
      {purchases.map(function (purchase) {
        return <PurchaseCard key={purchase.id} purchase={purchase} />
      })}
    </div>
  )
}

export default HistoryPage