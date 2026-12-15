import { useMemo } from 'react'
import ItemList from '../components/ItemList'
import ProgressBar from '../components/ProgressBar'
import { useItemsContext } from '../context/ItemsContext'

function ShoppingPage() {
  const { items } = useItemsContext()

  const doneCount = useMemo(function () {
    return items.filter(function (item) { return item.checked }).length
  }, [items])

  return (
    <div className="flex flex-col gap-6">
      <ProgressBar total={items.length} done={doneCount} />
      <ItemList showCheck={true} />
    </div>
  )
}

export default ShoppingPage