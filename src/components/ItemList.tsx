import { useMemo } from 'react'
import SectionGroup from './SectionGroup'
import { useItemsContext } from '../context/ItemsContext'
import { groupBySection } from '../utils/groupBySection'
import { SECTIONS } from '../config/sections'

interface ItemListProps {
  showCheck: boolean;
}

function compareSections(a: string, b: string) {
  return SECTIONS.indexOf(a) - SECTIONS.indexOf(b)
}

function ItemList({ showCheck }: ItemListProps) {
    const { items, loading, error, retry } = useItemsContext()

  const groups = useMemo(function () {
    return groupBySection(items)
  }, [items])

  if (loading) {
    return <p className="text-xl">Cargando tu lista...</p>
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

  if (items.length === 0) {
    return <p className="text-xl text-gray-500">Tu lista está vacía.</p>
  }

  return (
    <div className="flex flex-col gap-6">
          {Object.keys(groups).sort(compareSections).map(function (section) {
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