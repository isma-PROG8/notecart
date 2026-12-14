import Header from './components/Header'
import ItemCard from './components/ItemCard'
import type { Item } from './types'

const sampleItems: Item[] = [
  { id: "1", name: "Leche", quantity: 6, unit: "botellas", section: "Lácteos", important: false, checked: false },
  { id: "2", name: "Pan", section: "Panadería", important: true, checked: false },
  { id: "3", name: "Naranjas", quantity: 3, unit: "kg", section: "Fruta y verdura", important: false, checked: true },
]

function App() {
  return (
    <div>
      <Header />
      <div className="flex flex-col gap-2 p-4">
        <ItemCard item={sampleItems[0]} showCheck={false} />
        <ItemCard item={sampleItems[1]} showCheck={false} />
        <ItemCard item={sampleItems[2]} showCheck={true} />
      </div>
    </div>
  )
}

export default App