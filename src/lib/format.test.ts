import { describe, expect, it } from 'vitest'
import { formatIndianCurrency } from './format'

describe('formatIndianCurrency', () => {
  it('uses Indian grouping and two decimal places', () => {
    expect(formatIndianCurrency(10258.27)).toBe('₹10,258.27')
  })

  it('formats whole values with paise', () => {
    expect(formatIndianCurrency(500000)).toBe('₹5,00,000.00')
  })
})
