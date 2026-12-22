import { useState } from 'react'
import type {
  EmiResult,
  EmiValidationErrors,
  LoanCalculatorFormValues,
  EmiFieldName,
} from '../../types/emi'
import { calculateEmi } from '../../lib/emi/emi'
import {
  getParsedLoanValues,
  validateLoanCalculator,
} from '../../lib/emi/validation'
import { LoanDetailsForm } from './LoanDetailsForm'
import { EmiSummary } from './EmiSummary'
import { PrincipalInterestChart } from './PrincipalInterestChart'

const initialValues: LoanCalculatorFormValues = {
  principal: '500000',
  annualInterestRate: '8.5',
  tenureMonths: '60',
}

function calculateInitialResult(): EmiResult | null {
  const parsed = getParsedLoanValues(initialValues)
  if (
    parsed.principal === null ||
    parsed.annualInterestRate === null ||
    parsed.tenureMonths === null
  ) {
    return null
  }

  return calculateEmi({
    principal: parsed.principal,
    annualInterestRate: parsed.annualInterestRate,
    tenureMonths: parsed.tenureMonths,
  })
}

export function EmiCalculator() {
  const [values, setValues] =
    useState<LoanCalculatorFormValues>(initialValues)
  const [errors, setErrors] = useState<EmiValidationErrors>({})
  const [result, setResult] = useState<EmiResult | null>(
    calculateInitialResult,
  )
  const [calculationError, setCalculationError] = useState('')

  const applyValues = (nextValues: LoanCalculatorFormValues) => {
    const validationErrors = validateLoanCalculator(nextValues)
    setErrors(validationErrors)
    setCalculationError('')

    if (Object.keys(validationErrors).length > 0) {
      setResult(null)
      return
    }

    const parsed = getParsedLoanValues(nextValues)
    if (
      parsed.principal === null ||
      parsed.annualInterestRate === null ||
      parsed.tenureMonths === null
    ) {
      return
    }

    const nextResult = calculateEmi({
      principal: parsed.principal,
      annualInterestRate: parsed.annualInterestRate,
      tenureMonths: parsed.tenureMonths,
    })

    if (!nextResult) {
      setCalculationError(
        'These values are too large to calculate safely. Review the entered values and try again.',
      )
      setResult(null)
      return
    }

    setResult(nextResult)
  }

  const handleChange = (field: EmiFieldName, value: string) => {
    const nextValues = { ...values, [field]: value }
    setValues(nextValues)
    applyValues(nextValues)
  }

  const handleSubmit = () => {
    applyValues(values)
  }

  const handleReset = () => {
    setValues(initialValues)
    setErrors({})
    setCalculationError('')
    setResult(calculateInitialResult())
  }

  return (
    <main className="calculator-container">
      <section className="planning-hero" aria-labelledby="calculator-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="shield-icon" aria-hidden="true">✓</span>
            Financial Planning
          </p>
          <h1 id="calculator-title">
            Plan your loan. Own your <span>future.</span>
          </h1>
          <p className="header-description">
            Use our EMI Calculator to plan your monthly payments with ease and confidence.
          </p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="leaf leaf-left"></div>
          <div className="leaf leaf-right"></div>
          <div className="house">
            <div className="roof"></div>
            <div className="chimney"></div>
            <div className="house-body">
              <div className="window window-left"></div>
              <div className="window window-right"></div>
              <div className="door"></div>
            </div>
          </div>
          <div className="growth-arrow"></div>
          <div className="coin-stack coin-stack-left">
            <i></i><i></i><i></i>
          </div>
          <div className="coin-stack coin-stack-main">
            <i></i><i></i><i></i><i></i>
          </div>
        </div>
      </section>

      <section className="calculator-card" id="calculator">
        <div className="calculator-grid">
          <LoanDetailsForm
            values={values}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />

          <div className="results-panel">
            {calculationError && (
              <p className="calculation-error" role="alert">
                {calculationError}
              </p>
            )}
            {result ? (
              <>
                <EmiSummary result={result} />
                <PrincipalInterestChart result={result} />
              </>
            ) : (
              <div className="empty-results" role="status">
                Enter valid details to view the EMI summary.
              </div>
            )}
          </div>
        </div>
        <p className="calculator-disclaimer">
          This calculator provides an illustrative EMI estimate. Actual repayment may vary depending on lender terms and applicable charges.
        </p>
      </section>
    </main>
  )
}
