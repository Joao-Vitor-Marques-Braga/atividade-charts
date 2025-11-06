import { useEffect, useRef } from 'react'
import { useGoogleCharts } from './useGoogleCharts'

declare const google: any

export function BarChart() {
  const ready = useGoogleCharts(['corechart'])
  const containerRef = useRef<HTMLDivElement | null>(null)

  const draw = () => {
    if (!ready || !containerRef.current) return
    const data = google.visualization.arrayToDataTable([
      ['Ano', 'Vendas', 'Despesas'],
      ['2019', 1000, 400],
      ['2020', 1170, 460],
      ['2021', 660, 1120],
      ['2022', 1030, 540],
      ['2023', 1250, 600],
    ])
    const options = {
      title: 'Vendas x Despesas (por Ano)',
      legend: { position: 'top' },
      chartArea: { width: '70%' },
      hAxis: { minValue: 0 },
    }
    const chart = new google.visualization.ColumnChart(containerRef.current)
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