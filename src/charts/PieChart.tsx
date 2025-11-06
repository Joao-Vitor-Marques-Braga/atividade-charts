import { useEffect, useRef } from 'react'
import { useGoogleCharts } from './useGoogleCharts'

declare const google: any

export function PieChart() {
  const ready = useGoogleCharts(['corechart'])
  const containerRef = useRef<HTMLDivElement | null>(null)

  const draw = () => {
    if (!ready || !containerRef.current) return
    const data = google.visualization.arrayToDataTable([
      ['Categoria', 'Participação'],
      ['Eletrônicos', 45],
      ['Roupas', 26],
      ['Alimentos', 12],
      ['Livros', 8],
      ['Outros', 9],
    ])
    const options = {
      title: 'Participação por Categoria',
      legend: { position: 'right' },
      chartArea: { width: '80%', height: '80%' },
      pieHole: 0.2,
    }
    const chart = new google.visualization.PieChart(containerRef.current)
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