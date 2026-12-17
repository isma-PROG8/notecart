import type { ApiErrorResponse, Item, ItemChanges, NewItem, Purchase } from '../types'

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

export function getItems(): Promise<Item[]> {
  return request<Item[]>('/items')
}

export function createItem(newItem: NewItem): Promise<Item> {
  return request<Item>('/items', {
    method: 'POST',
    body: JSON.stringify(newItem),
  })
}

export function updateItem(id: string, changes: ItemChanges): Promise<Item> {
  return request<Item>(`/items/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(changes),
  })
}

export function deleteItem(id: string): Promise<void> {
  return request<void>(`/items/${id}`, {
    method: 'DELETE',
  })
}

export function getPurchases(): Promise<Purchase[]> {
  return request<Purchase[]>('/purchases')
}

export function finishPurchase(): Promise<Purchase> {
  return request<Purchase>('/purchases', {
    method: 'POST',
  })
}