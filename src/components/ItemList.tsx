import { useMemo } from 'react'
import SectionGroup from './SectionGroup'
import { useItemsContext } from '../context/ItemsContext'
import { groupBySection } from '../utils/groupBySection'

interface ItemListProps {
  showCheck: boolean;
}

function ItemList({ showCheck }: ItemListProps) {
  const { items, loading } = useItemsContext()

  const groups = useMemo(function () {
    return groupBySection(items)
  }, [items])

  if (loading) {
    return <p className="text-xl">Cargando tu lista...</p>
  }

  if (items.length === 0) {
    return <p className="text-xl text-gray-500">Tu lista está vacía.</p>
  }

  return (
    <div className="flex flex-col gap-6">
      {Object.keys(groups).map(function (section) {
        return (
          <SectionGroup
            key={section}
            title={section}
            items={groups[section]}
            showCheck={showCheck}
          />
        )
      })}
    </div>
  )
}

export default ItemList