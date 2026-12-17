import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import ItemList from '../components/ItemList'
import ProgressBar from '../components/ProgressBar'
import AddItemForm from '../components/AddItemForm'
import { useItemsContext } from '../context/ItemsContext'

function ShoppingPage() {
  const { items, finishShopping } = useItemsContext()
  const navigate = useNavigate()
  const [finishing, setFinishing] = useState(false)
  const [finishError, setFinishError] = useState("")

  const doneCount = useMemo(function () {
    return items.filter(function (item) { return item.checked }).length
  }, [items])

  async function handleFinish() {
    const pendingCount = items.length - doneCount
    let message = "¿Has terminado la compra?"

    if (pendingCount > 0) {
      message = message + " Hay " + pendingCount + " productos sin tachar: se guardarán como no comprados."
    }

    if (!window.confirm(message)) {
      return
    }

    setFinishing(true)
    setFinishError("")

    try {
      await finishShopping()
      navigate("/history")
    } catch (err) {
      if (err instanceof Error) {
        setFinishError(err.message)
      }
    } finally {
      setFinishing(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <ProgressBar total={items.length} done={doneCount} />
      <ItemList showCheck={true} />
      <AddItemForm />

      {items.length > 0 && (
        <div className="flex flex-col gap-3">
          {finishError !== "" && <p className="text-lg text-red-600">{finishError}</p>}
          <button
            type="button"
            onClick={handleFinish}
            disabled={finishing}
            className="text-2xl font-bold bg-green-600 text-white p-4 rounded-lg disabled:bg-gray-400"
          >
            {finishing ? "Guardando..." : "Finalizar compra"}
          </button>
        </div>
      )}
    </div>
  )
}

export default ShoppingPage