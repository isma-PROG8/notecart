import Header from './components/Header'
import SectionGroup from './components/SectionGroup'
import type { Item, Purchase } from './types'
import ProgressBar from './components/ProgressBar'
import PurchaseCard from './components/PurchaseCard'

const sampleItems: Item[] = [
  { id: "1", name: "Leche", quantity: 6, unit: "botellas", section: "Lácteos", important: false, checked: true },
  { id: "2", name: "Yogures", section: "Lácteos", important: false, checked: true },
  { id: "3", name: "Pan", section: "Panadería", important: true, checked: true },
  { id: "4", name: "Naranjas", quantity: 3, unit: "kg", section: "Fruta y verdura", important: false, checked: true },
]
const samplePurchase: Purchase = {
  id: "p1",
  date: "2026-12-14T09:30:00.000Z",
  items: sampleItems,
}

function App() {
  return (
    <div>
      <Header />
      <div className="flex flex-col gap-6 p-4">
                <ProgressBar
          total={sampleItems.length}
          done={sampleItems.filter(function (item) { return item.checked }).length}
        />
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
                <PurchaseCard purchase={samplePurchase} />
      </div>
    </div>
  )
}

export default App