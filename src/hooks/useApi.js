import { useCallback, useEffect, useState } from 'react'
import { apiGet } from '../lib/api'

export function useApi(path, enabled = true) {
  const [state, setState] = useState({ data: null, loading: Boolean(enabled), error: null })
  const [tick, setTick] = useState(0)
  const refetch = useCallback(() => setTick((value) => value + 1), [])

  useEffect(() => {
    if (!path || !enabled) {
      setState({ data: null, loading: false, error: null })
      return undefined
    }

    let active = true
    setState((previous) => ({ ...previous, loading: true, error: null }))

    apiGet(path)
      .then((data) => {
        if (active) setState({ data, loading: false, error: null })
      })
      .catch((error) => {
        if (active) setState({ data: null, loading: false, error })
      })

    return () => {
      active = false
    }
  }, [path, enabled, tick])

  return { ...state, refetch }
}
