import type { ApiErrorResponse, Item, ItemChanges, ListResponse, NewItem, Purchase } from '../types'


const API_URL = import.meta.env.VITE_API_URL ?? '/api/v1'
const CONNECTION_ERROR = 'No se ha podido conectar con el servidor.'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response

  try {
    response = await fetch(API_URL + path, {
      ...options,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch {
    throw new Error(CONNECTION_ERROR)
  }

  if (!response.ok) {
    let message = CONNECTION_ERROR

    try {
      const errorBody: ApiErrorResponse = await response.json()
      message = errorBody.error
    } catch {
      // La respuesta de error no era JSON: dejamos el mensaje genérico.
    }

    throw new Error(message)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return response.json()
}

export function createList(): Promise<ListResponse> {
  return request<ListResponse>('/lists', {
    method: 'POST',
  })
}

export function getList(code: string): Promise<ListResponse> {
  return request<ListResponse>(`/lists/${code}`)
}

export function getItems(code: string): Promise<Item[]> {
  return request<Item[]>(`/lists/${code}/items`)
}

export function createItem(code: string, newItem: NewItem): Promise<Item> {
  return request<Item>(`/lists/${code}/items`, {
    method: 'POST',
    body: JSON.stringify(newItem),
  })
}

export function updateItem(code: string, id: string, changes: ItemChanges): Promise<Item> {
  return request<Item>(`/lists/${code}/items/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(changes),
  })
}

export function deleteItem(code: string, id: string): Promise<void> {
  return request<void>(`/lists/${code}/items/${id}`, {
    method: 'DELETE',
  })
}

export function getPurchases(code: string): Promise<Purchase[]> {
  return request<Purchase[]>(`/lists/${code}/purchases`)
}

export function finishPurchase(code: string): Promise<Purchase> {
  return request<Purchase>(`/lists/${code}/purchases`, {
    method: 'POST',
  })
}