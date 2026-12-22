import type { EmiResult } from '../../types/emi'
import { formatIndianCurrency } from '../../lib/format'

interface PrincipalInterestChartProps {
  result: EmiResult
}

export function PrincipalInterestChart({
  result,
}: PrincipalInterestChartProps) {
  const principalPercentage =
    result.totalRepayment > 0
      ? (result.principalAmount / result.totalRepayment) * 100
      : 0
  const interestPercentage = Math.max(0, 100 - principalPercentage)

  return (
    <section className="breakdown" aria-labelledby="breakdown-heading">
      <h2 id="breakdown-heading">Principal vs Interest</h2>
      <div className="breakdown-content">
        <div className="breakdown-chart">
          <div
            className="breakdown-bar"
            role="img"
            aria-label={`Principal ${principalPercentage.toFixed(1)} percent, interest ${interestPercentage.toFixed(1)} percent`}
          >
            <span
              className="breakdown-principal"
              style={{ width: `${principalPercentage}%` }}
            />
            <span
              className="breakdown-interest"
              style={{ width: `${interestPercentage}%` }}
            />
          </div>
          <div className="breakdown-legend">
            <div>
              <span className="legend-dot legend-dot-principal" />
              <p>
                <span>Principal</span>
                <strong>{formatIndianCurrency(result.principalAmount)}</strong>
                <small>{principalPercentage.toFixed(1)}%</small>
              </p>
            </div>
            <div>
              <span className="legend-dot legend-dot-interest" />
              <p>
                <span>Interest</span>
                <strong>{formatIndianCurrency(result.totalInterest)}</strong>
                <small>{interestPercentage.toFixed(1)}%</small>
              </p>
            </div>
          </div>
        </div>
        <aside className="payment-insight">
          <span aria-hidden="true">●</span>
          <p>You will pay
            <strong>{formatIndianCurrency(result.totalInterest)}</strong>
            interest over the loan period.
          </p>
        </aside>
      </div>
    </section>
  )
}
