import { } from 'react'
import './App.css'
import { BarChart } from './charts/BarChart'
import { LineChart } from './charts/LineChart'
import { PieChart } from './charts/PieChart'

function App() {
  return (
    <>
      <h1>Google Charts - Exemplos</h1>
      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          <section>
            <h2>Gráfico de Barras (Colunas)</h2>
            <BarChart />
          </section>

          <section>
            <h2>Gráfico de Linha</h2>
            <LineChart />
          </section>

          <section>
            <h2>Gráfico de Pizza</h2>
            <PieChart />
          </section>
        </div>
      </div>
    </>
  )
}

export default App
