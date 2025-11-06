import { useEffect, useState } from 'react'

declare const google: any

function ensureGoogleLoader(): Promise<void> {
  return new Promise((resolve, reject) => {
    const g = (window as any).google
    if (g && g.charts) {
      resolve()
      return
    }
    const existingScript = document.querySelector<HTMLScriptElement>('script[data-google-charts-loader]')
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve())
      existingScript.addEventListener('error', () => reject(new Error('Falha ao carregar Google Charts')))
      return
    }
    const script = document.createElement('script')
    script.src = 'https://www.gstatic.com/charts/loader.js'
    script.async = true
    script.defer = true
    script.setAttribute('data-google-charts-loader', 'true')
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Falha ao carregar Google Charts'))
    document.head.appendChild(script)
  })
}

export function useGoogleCharts(packages: string[] = ['corechart']): boolean {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let mounted = true
    ensureGoogleLoader()
      .then(() => {
        google.charts.load('current', { packages })
        google.charts.setOnLoadCallback(() => {
          if (mounted) setReady(true)
        })
      })
      .catch(() => {
        if (mounted) setReady(false)
      })
    return () => {
      mounted = false
    }
  }, [packages.join(',')])

  return ready
}