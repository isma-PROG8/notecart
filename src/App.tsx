import { useMemo } from 'react'
import Header from './components/Header'
import SectionGroup from './components/SectionGroup'
import ProgressBar from './components/ProgressBar'
import { useItems } from './hooks/useItems'
import { groupBySection } from './utils/groupBySection'

function App() {
  const { items, loading, toggleChecked } = useItems()

  const groups = useMemo(function () {
    return groupBySection(items)
  }, [items])

  const doneCount = useMemo(function () {
    return items.filter(function (item) { return item.checked }).length
  }, [items])

  if (loading) {
    return (
      <div>
        <Header />
        <p className="p-4 text-xl">Cargando tu lista...</p>
      </div>
    )
  }

  return (
    <div>
      <Header />
      <div className="flex flex-col gap-6 p-4">
        <ProgressBar total={items.length} done={doneCount} />
        {Object.keys(groups).map(function (section) {
          return (
            <SectionGroup
              key={section}
              title={section}
              items={groups[section]}
              showCheck={true}
              onToggleChecked={toggleChecked}
            />
          )
        })}
      </div>
    </div>
  )
}

export default App