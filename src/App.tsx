import { EmiCalculator } from './components/EmiCalculator/EmiCalculator'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="brand-header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              CS
            </span>
            <div>
              <strong>Credit Samadhaan</strong>
              <small>FINANCIAL WELLNESS</small>
            </div>
          </div>
          <nav className="primary-nav" aria-label="Primary navigation">
            <a className="active" href="#calculator" aria-current="page">
              <span className="nav-calculator" aria-hidden="true">▦</span>
              Loan EMI Calculator
            </a>
          </nav>
        </div>
      </header>
      <EmiCalculator />
      <footer className="app-footer">
        <p>
          <span aria-hidden="true">♥</span>
          Plan smart. Repay with confidence.
        </p>
        <small>Credit Samadhaan — Financial Wellness for a Better Tomorrow</small>
      </footer>
    </div>
  )
}

export default App
