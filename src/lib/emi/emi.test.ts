import { describe, expect, it } from 'vitest'
import { calculateEmi } from './emi'

describe('calculateEmi', () => {
  it('calculates a standard reducing-balance EMI', () => {
    const result = calculateEmi({
      principal: 500000,
      annualInterestRate: 10,
      tenureMonths: 24,
    })

    expect(result).not.toBeNull()
    expect(result?.monthlyEmi).toBeCloseTo(23072.46, 2)
    expect(result?.totalInterest).toBeCloseTo(53739.12, 2)
    expect(result?.totalRepayment).toBeCloseTo(553739.12, 2)
    expect(result?.principalAmount).toBe(500000)
  })

  it('handles zero interest by dividing principal by tenure', () => {
    const result = calculateEmi({
      principal: 120000,
      annualInterestRate: 0,
      tenureMonths: 12,
    })

    expect(result).toEqual({
      principalAmount: 120000,
      monthlyEmi: 10000,
      totalInterest: 0,
      totalRepayment: 120000,
    })
  })

  it('returns null for invalid inputs', () => {
    expect(calculateEmi({ principal: 0, annualInterestRate: 10, tenureMonths: 12 })).toBeNull()
    expect(calculateEmi({ principal: 100, annualInterestRate: -1, tenureMonths: 12 })).toBeNull()
    expect(calculateEmi({ principal: 100, annualInterestRate: 10, tenureMonths: 12.5 })).toBeNull()
    expect(calculateEmi({ principal: Number.POSITIVE_INFINITY, annualInterestRate: 10, tenureMonths: 12 })).toBeNull()
    expect(calculateEmi({ principal: Number.MAX_SAFE_INTEGER + 1, annualInterestRate: 10, tenureMonths: 12 })).toBeNull()
    expect(calculateEmi({ principal: 100, annualInterestRate: 10, tenureMonths: Number.MAX_SAFE_INTEGER + 1 })).toBeNull()
  })
})
