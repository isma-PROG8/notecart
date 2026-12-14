import type { Item } from '../types'
import ItemCard from './ItemCard'

interface SectionGroupProps {
  title: string;
  items: Item[];
  showCheck: boolean;
  onToggleChecked: (id: string) => void;
}

function SectionGroup({ title, items, showCheck, onToggleChecked }: SectionGroupProps) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-2xl font-bold text-green-700">{title}</h2>
      {items.map(function (item) {
        return <ItemCard key={item.id} item={item} showCheck={showCheck} onToggleChecked={onToggleChecked} />
      })}
    </section>
  )
}

export default SectionGroup