import { useEffect, useState } from 'react'

export function useResumeAvailable(path: string): boolean {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    let active = true

    const checkResume = async () => {
      try {
        const res = await fetch(path, { method: 'HEAD', cache: 'no-store' })
        if (!active) return
        if (!res.ok) {
          setAvailable(false)
          return
        }
        const contentType = (res.headers.get('content-type') || '').toLowerCase()
        // SPA hosts rewrite unknown paths to index.html (text/html); only show when it's actually a PDF.
        if (contentType.includes('application/pdf')) {
          setAvailable(true)
        } else {
          setAvailable(false)
        }
      } catch {
        if (active) setAvailable(false)
      }
    }

    checkResume()
    return () => {
      active = false
    }
  }, [path])

  return available
}
