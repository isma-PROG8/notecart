export interface Item {
  id: string
  name: string
  quantity?: number
  unit?: string
  section: string
  important: boolean
  checked: boolean
}

export interface Purchase {
  id: string
  date: string
  items: Item[]
}

export interface ItemChanges {
  checked?: boolean
  important?: boolean
  section?: string
}