import type {
  EmiValidationErrors,
  LoanCalculatorFormValues,
  EmiFieldName,
} from '../../types/emi'
import { formatIndianCurrency } from '../../lib/format'

interface LoanDetailsFormProps {
  values: LoanCalculatorFormValues
  errors: EmiValidationErrors
  onChange: (field: EmiFieldName, value: string) => void
  onSubmit: () => void
  onReset: () => void
}

export function LoanDetailsForm({
  values,
  errors,
  onChange,
  onSubmit,
  onReset,
}: LoanDetailsFormProps) {
  const principalValue = Number(values.principal)
  const interestValue = Number(values.annualInterestRate)
  const tenureValue = Number(values.tenureMonths)

  const principalMax = Number.isFinite(principalValue)
    ? Math.min(
        Number.MAX_SAFE_INTEGER,
        Math.max(
          100000,
          Math.ceil(Math.max(principalValue, 100000) / 100000) * 100000,
        ),
      )
    : 100000
  const interestMax = Number.isFinite(interestValue)
    ? Math.min(
        Number.MAX_SAFE_INTEGER,
        Math.max(30, Math.ceil(Math.max(interestValue, 30))),
      )
    : 30
  const tenureMax = Number.isFinite(tenureValue)
    ? Math.min(
        Number.MAX_SAFE_INTEGER,
        Math.max(360, Math.ceil(Math.max(tenureValue, 360) / 12) * 12),
      )
    : 360

  const fields: Array<{
    name: EmiFieldName
    label: string
    prefix?: string
    suffix?: string
    placeholder: string
  }> = [
    {
      name: 'principal',
      label: 'Loan Amount',
      prefix: '₹',
      placeholder: '500000',
    },
    {
      name: 'annualInterestRate',
      label: 'Annual Interest Rate',
      suffix: '%',
      placeholder: '8.5',
    },
    {
      name: 'tenureMonths',
      label: 'Loan Tenure',
      suffix: 'months',
      placeholder: '60',
    },
  ]

  return (
    <form
      className="loan-form"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
      noValidate
    >
      <div className="form-heading">
        <span className="form-heading-icon" aria-hidden="true">▦</span>
        <div>
          <h2>Your Loan Details</h2>
          <p>Enter your loan details to calculate EMI</p>
        </div>
      </div>
      <div className="form-fields">
        {fields.map((field) => {
          const errorId = `${field.name}-error`
          const hasError = Boolean(errors[field.name])

          return (
            <div className="field-group" key={field.name}>
              <label htmlFor={field.name}>{field.label}</label>
              <div
                className={`input-shell${hasError ? ' input-shell-error' : ''}`}
              >
                {field.prefix && (
                  <span className="input-affix" aria-hidden="true">
                    {field.prefix}
                  </span>
                )}
                <input
                  id={field.name}
                  name={field.name}
                  type="number"
                  inputMode="decimal"
                  min={field.name === 'tenureMonths' ? 1 : 0}
                  step={field.name === 'tenureMonths' ? 1 : 'any'}
                  value={values[field.name]}
                  placeholder={field.placeholder}
                  aria-invalid={hasError}
                  aria-describedby={hasError ? errorId : undefined}
                  onChange={(event) => onChange(field.name, event.target.value)}
                />
                {field.suffix && (
                  <span className="input-affix" aria-hidden="true">
                    {field.suffix}
                  </span>
                )}
              </div>
              <input
                className="range-slider"
                type="range"
                aria-label={`${field.label} slider`}
                aria-valuetext={
                  field.name === 'principal'
                    ? formatIndianCurrency(
                        Number.isFinite(principalValue) ? Math.max(principalValue, 0) : 0,
                      )
                    : field.name === 'annualInterestRate'
                      ? `${values.annualInterestRate || 0} percent`
                      : `${values.tenureMonths || 0} months`
                }
                aria-describedby={hasError ? errorId : undefined}
                min={0}
                max={
                  field.name === 'principal'
                    ? principalMax
                    : field.name === 'annualInterestRate'
                      ? interestMax
                      : tenureMax
                }
                step={
                  field.name === 'principal'
                    ? 'any'
                    : field.name === 'annualInterestRate'
                      ? 'any'
                      : 1
                }
                value={
                  field.name === 'principal'
                    ? Math.min(Math.max(principalValue || 0, 0), principalMax)
                    : field.name === 'annualInterestRate'
                      ? Math.min(Math.max(interestValue || 0, 0), interestMax)
                      : Math.min(Math.max(tenureValue || 0, 0), tenureMax)
                }
                onChange={(event) => onChange(field.name, event.target.value)}
              />
              {hasError && (
                <p className="field-error" id={errorId} role="alert">
                  {errors[field.name]}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="form-actions">
        <button className="primary-button" type="submit">
          Calculate EMI
        </button>
        <button className="secondary-button" type="button" onClick={onReset}>
          Reset
        </button>
      </div>
    </form>
  )
}
