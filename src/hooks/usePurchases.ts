import { useState, useEffect, useCallback } from 'react'
import { getPurchases } from '../api/client'
import { useListContext } from '../context/ListContext'
import type { Purchase } from '../types'

export function usePurchases() {
  const { code } = useListContext()
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadPurchases = useCallback(async function () {
    try {
      const data = await getPurchases(code)
      setPurchases(data)
      setError(null)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }, [code])

  useEffect(function () {
    loadPurchases()
  }, [loadPurchases])

  const retry = useCallback(function () {
    setLoading(true)
    setError(null)
    loadPurchases()
  }, [loadPurchases])

  return { purchases, loading, error, retry }
}