import { useEffect, useRef } from 'react'
import { useGoogleCharts } from './useGoogleCharts'

declare const google: any

export function LineChart() {
  const ready = useGoogleCharts(['corechart'])
  const containerRef = useRef<HTMLDivElement | null>(null)

  const draw = () => {
    if (!ready || !containerRef.current) return
    const data = google.visualization.arrayToDataTable([
      ['Mês', 'Usuários'],
      ['Jan', 400],
      ['Fev', 460],
      ['Mar', 1120],
      ['Abr', 540],
      ['Mai', 750],
      ['Jun', 900],
      ['Jul', 850],
      ['Ago', 980],
      ['Set', 1050],
      ['Out', 990],
      ['Nov', 1150],
      ['Dez', 1300],
    ])
    const options = {
      title: 'Crescimento de Usuários (Mensal)',
      legend: { position: 'top' },
      chartArea: { width: '75%', height: '70%' },
      curveType: 'function',
    }
    const chart = new google.visualization.LineChart(containerRef.current)
    chart.draw(data, options)
  }

  useEffect(() => {
    if (!ready) return
    draw()
    const onResize = () => draw()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [ready])

  return <div ref={containerRef} style={{ width: '100%', height: 360 }} />
}