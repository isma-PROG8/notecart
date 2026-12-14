import Header from './components/Header'
import SectionGroup from './components/SectionGroup'
import type { Item } from './types'

const sampleItems: Item[] = [
  { id: "1", name: "Leche", quantity: 6, unit: "botellas", section: "Lácteos", important: false, checked: false },
  { id: "2", name: "Yogures", section: "Lácteos", important: false, checked: false },
  { id: "3", name: "Pan", section: "Panadería", important: true, checked: false },
  { id: "4", name: "Naranjas", quantity: 3, unit: "kg", section: "Fruta y verdura", important: false, checked: true },
]

function App() {
  return (
    <div>
      <Header />
      <div className="flex flex-col gap-6 p-4">
        <SectionGroup
          title="Lácteos"
          items={sampleItems.filter(function (item) { return item.section === "Lácteos" })}
          showCheck={false}
        />
        <SectionGroup
          title="Panadería"
          items={sampleItems.filter(function (item) { return item.section === "Panadería" })}
          showCheck={false}
        />
        <SectionGroup
          title="Fruta y verdura"
          items={sampleItems.filter(function (item) { return item.section === "Fruta y verdura" })}
          showCheck={true}
        />
      </div>
    </div>
  )
}

export default App