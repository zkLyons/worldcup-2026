import { useState, useCallback } from 'react'
import type { WorldCupData } from '../types'
import { fetchWorldCupData } from '../services/api'

export function useWorldCupData() {
  const [data, setData] = useState<WorldCupData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchWorldCupData()
      setData(result)
    } catch (e) {
      setError(e instanceof Error ? e.message : '加载数据失败')
    } finally {
      setLoading(false)
    }
  }, [])

  return { data, loading, error, refresh }
}
