export interface Item {
  id: string;
  name: string;
  quantity?: number;
  unit?: string;
  section: string;
  important: boolean;
  checked: boolean;
  }

export interface Purchase {
  id: string;
  date: string;
  items: Item[];
}

export interface NewItem {
  name: string
  quantity?: number
  unit?: string
}

export interface ItemChanges {
  checked?: boolean
  important?: boolean
  section?: string
}

export interface ApiErrorResponse {
  error: string
}

export interface ListResponse {
  code: string
}