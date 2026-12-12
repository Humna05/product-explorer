import { useState, useEffect } from 'react'

export default function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        const data = await res.json()
        setResult({ url, data, error: null })
      } catch (err) {
        if (err.name !== 'AbortError') {
          setResult({ url, data: null, error: err.message })
        }
      }
    }

    load()
    return () => controller.abort()
  }, [url])

  const loading = result.url !== url
  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
  }
}