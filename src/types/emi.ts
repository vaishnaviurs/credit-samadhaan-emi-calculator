export interface EmiInputs {
  principal: number
  annualInterestRate: number
  tenureMonths: number
}

export interface EmiResult {
  principalAmount: number
  monthlyEmi: number
  totalInterest: number
  totalRepayment: number
}

export interface LoanCalculatorFormValues {
  principal: string
  annualInterestRate: string
  tenureMonths: string
}

export type EmiFieldName = keyof LoanCalculatorFormValues

export type EmiValidationErrors = Partial<Record<EmiFieldName, string>>
