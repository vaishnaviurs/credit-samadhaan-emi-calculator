import { describe, expect, it } from 'vitest'
import { validateLoanCalculator } from './validation'

describe('validateLoanCalculator', () => {
  it('accepts positive, finite inputs', () => {
    expect(validateLoanCalculator({
      principal: '500000',
      annualInterestRate: '10',
      tenureMonths: '24',
    })).toEqual({})
  })

  it('allows zero interest', () => {
    expect(validateLoanCalculator({
      principal: '120000',
      annualInterestRate: '0',
      tenureMonths: '12',
    })).toEqual({})
  })

  it('rejects blank and negative values', () => {
    expect(validateLoanCalculator({
      principal: '',
      annualInterestRate: '-1',
      tenureMonths: '0',
    })).toEqual({
      principal: 'Enter a valid, numeric loan amount.',
      annualInterestRate: 'Annual interest rate cannot be negative.',
      tenureMonths: 'Tenure must be greater than zero months.',
    })
  })

  it('requires a whole number of months', () => {
    expect(validateLoanCalculator({
      principal: '100000',
      annualInterestRate: '8',
      tenureMonths: '12.5',
    }).tenureMonths).toBe('Tenure must be a whole number of months.')
  })

  it('rejects non-finite numeric strings', () => {
    expect(validateLoanCalculator({
      principal: 'Infinity',
      annualInterestRate: 'NaN',
      tenureMonths: 'Infinity',
    })).toEqual({
      principal: 'Enter a valid, numeric loan amount.',
      annualInterestRate: 'Enter a valid annual interest rate (for example, 8.5).',
      tenureMonths: 'Enter a valid tenure in months.',
    })
  })

  it('rejects unsafe numeric precision', () => {
    expect(validateLoanCalculator({
      principal: String(Number.MAX_SAFE_INTEGER + 1),
      annualInterestRate: '10',
      tenureMonths: String(Number.MAX_SAFE_INTEGER + 1),
    })).toEqual({
      principal: 'Loan amount is too large to calculate safely.',
      tenureMonths: 'Tenure is too large to calculate safely.',
    })
  })
})
