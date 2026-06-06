export interface UserData {
  initialInvestment: number;
  annualInvestment: number;
  investmentDuration: number;
  expectedReturnRate: number;
}

export interface AnnualData {
    year: number;
    interestEarned: number;
    portfolioValueAtYearEnd: number;
    annualContribution: number;
    totalInterestEarned: number;
    totalAmountInvested: number
}