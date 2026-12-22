import type {
  EmiValidationErrors,
  LoanCalculatorFormValues,
} from '../../types/emi'

function parseFiniteNumber(value: string): number | null {
  const trimmed = value.trim()
  if (trimmed === '') {
    return null
  }

  const parsed = Number(trimmed)
  return Number.isFinite(parsed) ? parsed : null
}

export function validateLoanCalculator(
  values: LoanCalculatorFormValues,
): EmiValidationErrors {
  const errors: EmiValidationErrors = {}

  const principal = parseFiniteNumber(values.principal)
  if (principal === null) {
    errors.principal = 'Enter a valid, numeric loan amount.'
  } else if (principal <= 0) {
    errors.principal = 'Loan amount must be more than ₹0.'
  } else if (principal > Number.MAX_SAFE_INTEGER) {
    errors.principal = 'Loan amount is too large to calculate safely.'
  }

  const annualInterestRate = parseFiniteNumber(values.annualInterestRate)
  if (annualInterestRate === null) {
    errors.annualInterestRate = 'Enter a valid annual interest rate (for example, 8.5).'
  } else if (annualInterestRate < 0) {
    errors.annualInterestRate = 'Annual interest rate cannot be negative.'
  }

  const tenureMonths = parseFiniteNumber(values.tenureMonths)
  if (tenureMonths === null) {
    errors.tenureMonths = 'Enter a valid tenure in months.'
  } else if (tenureMonths <= 0) {
    errors.tenureMonths = 'Tenure must be greater than zero months.'
  } else if (!Number.isInteger(tenureMonths)) {
    errors.tenureMonths = 'Tenure must be a whole number of months.'
  } else if (tenureMonths > Number.MAX_SAFE_INTEGER) {
    errors.tenureMonths = 'Tenure is too large to calculate safely.'
  }

  return errors
}

export function getParsedLoanValues(
  values: LoanCalculatorFormValues,
) {
  return {
    principal: parseFiniteNumber(values.principal),
    annualInterestRate: parseFiniteNumber(values.annualInterestRate),
    tenureMonths: parseFiniteNumber(values.tenureMonths),
  }
}
