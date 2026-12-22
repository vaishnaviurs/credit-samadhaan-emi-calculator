# Credit Samadhaan - Loan EMI Calculator

A responsive React and TypeScript loan EMI calculator with an accessible form, INR
result summary, and a CSS-only principal-versus-interest breakdown.

## Features

- Loan amount, annual interest rate, and tenure in months
- Standard reducing-balance EMI calculation
- Correct zero-interest handling
- Monthly EMI, principal, total interest, and total repayment
- Principal-versus-interest visual with text equivalents
- Field validation and keyboard-accessible controls
- Synchronized numeric inputs and native range sliders
- Automatic EMI recalculation when valid values change
- Reset control restores original default values
- INR currency and decimal formatting
- Illustrative repayment disclaimer
- Responsive blue, green, and white financial-product interface

## Setup

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available Commands

```bash
npm run dev      # Start the development server
npm test         # Run unit tests
npm run lint     # Run Oxlint
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build
```

## Calculation Details

The monthly interest rate is calculated from the annual rate:

```text
monthlyRate = annualInterestRate / 12 / 100
```

The tenure is entered directly in months. For a positive annual interest rate,
the standard reducing-balance formula is:

```text
EMI = principal * monthlyRate
      / (1 - (1 + monthlyRate)^(-tenureMonths))
```

If the annual interest rate is exactly 0%, the calculator uses:

```text
EMI = principal / tenureMonths
```

Derived values are:

```text
Total repayment = monthly EMI * tenure months
Total interest = total repayment - principal
```

The UI formats currency with the Indian rupee and `en-IN` number-formatting
convention. Display values may be rounded to two decimal places; calculations
retain full JavaScript numeric precision.

## Validation

- Loan amount must be a finite number greater than zero.
- Annual interest rate must be a finite, non-negative number.
- Tenure must be a finite, positive whole number of months.
- Blank, negative, infinite, and non-numeric values are rejected.
- No arbitrary loan, interest-rate, or tenure maximum is imposed.
- Values beyond JavaScript safe-integer precision are rejected as unsafe for reliable calculation.
- Results that cannot be represented safely are rejected with an explanatory
  calculation message.

This calculator is illustrative. It does not include processing fees,
prepayment charges, insurance, taxes, or other loan-specific fees.
