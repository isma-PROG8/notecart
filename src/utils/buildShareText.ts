import type { Item } from '../types'
import { SECTIONS } from '../config/sections'

function formatItem(item: Item): string {
  if (item.quantity) {
    const unit = item.unit ? ' ' + item.unit : ''
    return '- ' + item.name + ' (' + item.quantity + unit + ')'
  }
  return '- ' + item.name
}

export function buildShareText(items: Item[]): string {
  const blocks: string[] = []

  SECTIONS.forEach(function (section) {
    const sectionItems = items.filter(function (item) {
      return item.section === section
    })

    if (sectionItems.length === 0) {
      return
    }

    const lines = sectionItems.map(formatItem)
    blocks.push('*' + section + '*\n' + lines.join('\n'))
  })

  return '*LISTA DE LA COMPRA*\n\n' + blocks.join('\n\n')
}