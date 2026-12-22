import type { EmiResult } from '../../types/emi'
import { formatIndianCurrency } from '../../lib/format'

interface EmiSummaryProps {
  result: EmiResult
}

export function EmiSummary({ result }: EmiSummaryProps) {
  const items = [
    {
      label: 'Monthly EMI',
      value: formatIndianCurrency(result.monthlyEmi),
      emphasized: true,
    },
    {
      label: 'Principal Amount',
      value: formatIndianCurrency(result.principalAmount),
    },
    {
      label: 'Total Interest',
      value: formatIndianCurrency(result.totalInterest),
    },
    {
      label: 'Total Repayment',
      value: formatIndianCurrency(result.totalRepayment),
    },
  ]

  return (
    <section className="emi-summary" aria-labelledby="emi-summary-heading">
      <div className="monthly-card" aria-live="polite">
        <div className="monthly-card-heading">
          <h2 id="emi-summary-heading">
            <span className="summary-bars" aria-hidden="true">
              <i></i><i></i><i></i>
            </span>
            Your EMI Summary
          </h2>
          <span className="complete-badge">
            <b aria-hidden="true">✓</b>
            Calculation Complete
          </span>
        </div>
        <p className="monthly-label">Monthly EMI</p>
        <strong className="monthly-value">{formatIndianCurrency(result.monthlyEmi)}</strong>
        <p className="monthly-caption">Your monthly payment for this loan</p>
      </div>

      <div className="summary-grid" aria-live="polite">
        {items.filter((item) => !item.emphasized).map((item) => (
          <article className="summary-card" key={item.label}>
            <span className={`summary-icon summary-icon-${item.label === 'Principal Amount' ? 'coins' : item.label === 'Total Interest' ? 'percent' : 'document'}`} aria-hidden="true">
              {item.label === 'Principal Amount' ? '●●●' : item.label === 'Total Interest' ? '%' : '▤'}
            </span>
            <div>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
