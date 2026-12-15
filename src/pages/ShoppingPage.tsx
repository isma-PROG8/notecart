import { useMemo } from 'react'
import ItemList from '../components/ItemList'
import ProgressBar from '../components/ProgressBar'
import { useItemsContext } from '../context/ItemsContext'
import AddItemForm from '../components/AddItemForm'

function ShoppingPage() {
  const { items } = useItemsContext()

  const doneCount = useMemo(function () {
    return items.filter(function (item) { return item.checked }).length
  }, [items])

  return (
    <div className="flex flex-col gap-6">
      <ProgressBar total={items.length} done={doneCount} />
      <ItemList showCheck={true} />
            <AddItemForm />
    </div>
  )
}

export default ShoppingPage