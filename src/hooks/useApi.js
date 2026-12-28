import { useCallback, useEffect, useState } from 'react'
import { apiGet, API_ENABLED, getStaticData } from '../lib/api'

function readStaticState(path, enabled) {
  if (!path || !enabled) return { data: null, loading: false, error: null }
  try {
    return { data: getStaticData(path), loading: false, error: null }
  } catch (error) {
    return { data: null, loading: false, error }
  }
}

export function useApi(path, enabled = true) {
  const [state, setState] = useState(() =>
    API_ENABLED
      ? { data: null, loading: Boolean(enabled && path), error: null }
      : readStaticState(path, enabled),
  )
  const [tick, setTick] = useState(0)
  const refetch = useCallback(() => setTick((value) => value + 1), [])

  useEffect(() => {
    if (!API_ENABLED) {
      setState(readStaticState(path, enabled))
      return undefined
    }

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
