import type { EmiInputs, EmiResult } from '../../types/emi'

export function calculateEmi({
  principal,
  annualInterestRate,
  tenureMonths,
}: EmiInputs): EmiResult | null {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualInterestRate) ||
    !Number.isFinite(tenureMonths) ||
    principal <= 0 ||
    annualInterestRate < 0 ||
    tenureMonths <= 0 ||
    !Number.isInteger(tenureMonths) ||
    principal > Number.MAX_SAFE_INTEGER ||
    tenureMonths > Number.MAX_SAFE_INTEGER
  ) {
    return null
  }

  let monthlyEmi: number

  if (annualInterestRate === 0) {
    monthlyEmi = principal / tenureMonths
  } else {
    const monthlyRate = annualInterestRate / 12 / 100
    const logGrowth = tenureMonths * Math.log1p(monthlyRate)
    if (!Number.isFinite(logGrowth)) {
      return null
    }

    const denominator = -Math.expm1(-logGrowth)
    monthlyEmi = principal * monthlyRate / denominator
  }

  const totalRepayment = monthlyEmi * tenureMonths
  const totalInterest = totalRepayment - principal

  if (
    !Number.isFinite(monthlyEmi) ||
    !Number.isFinite(totalRepayment) ||
    !Number.isFinite(totalInterest)
  ) {
    return null
  }

  return {
    principalAmount: principal,
    monthlyEmi,
    totalInterest: Math.max(0, totalInterest),
    totalRepayment,
  }
}
