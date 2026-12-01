import { useEffect, useState } from 'react'

// Server state: menyimpan data, status loading, dan error dari pemanggilan API.
export function useFetch<T>(fetcher: (signal: AbortSignal) => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    fetcher(controller.signal)
      .then((d) => { setData(d); setLoading(false) })
      .catch((e: Error) => {
        if (e.name === 'AbortError') return
        setError(e instanceof TypeError ? 'Tidak dapat terhubung ke server. Periksa koneksi internet.' : e.message)
        setLoading(false)
      })
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])

  return { data, loading, error, retry: () => setAttempt((n) => n + 1) }
}
