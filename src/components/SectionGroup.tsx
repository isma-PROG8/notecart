import type { Item } from '../types'
import ItemCard from './ItemCard'

interface SectionGroupProps {
  title: string;
  items: Item[];
  showCheck: boolean;
}

function SectionGroup({ title, items, showCheck }: SectionGroupProps) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-2xl font-bold text-green-700">{title}</h2>
      {items.map(function (item) {
        return <ItemCard key={item.id} item={item} showCheck={showCheck} />
      })}
    </section>
  )
}

export default SectionGroup