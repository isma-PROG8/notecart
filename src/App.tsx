import Header from './components/Header'
import SectionGroup from './components/SectionGroup'
import ProgressBar from './components/ProgressBar'
import { useItems } from './hooks/useItems'

function App() {
  const { items, loading, toggleChecked  } = useItems()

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
        <ProgressBar
          total={items.length}
          done={items.filter(function (item) { return item.checked }).length}
        />
        <SectionGroup
          title="Lácteos"
          items={items.filter(function (item) { return item.section === "Lácteos" })}
          showCheck={true}
                    onToggleChecked={toggleChecked}
        />
        <SectionGroup
          title="Panadería"
          items={items.filter(function (item) { return item.section === "Panadería" })}
          showCheck={true}
                    onToggleChecked={toggleChecked}
        />
        <SectionGroup
          title="Fruta y verdura"
          items={items.filter(function (item) { return item.section === "Fruta y verdura" })}
          showCheck={true}
                    onToggleChecked={toggleChecked}
        />
      </div>
    </div>
  )
}

export default App