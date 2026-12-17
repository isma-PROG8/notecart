import { useState, useEffect, useCallback } from 'react'
import { getPurchases } from '../api/client'
import type { Purchase } from '../types'

export function usePurchases() {
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadPurchases = useCallback(async function () {
    try {
      const data = await getPurchases()
      setPurchases(data)
      setError(null)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }, [])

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