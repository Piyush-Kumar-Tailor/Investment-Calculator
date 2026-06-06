import { Injectable, signal} from '@angular/core';
import { AnnualData, UserData } from './user-input/user-input.model';

@Injectable({ providedIn: 'root' })
export class InvestmentService {
  resultData = signal<AnnualData[]>([]);

  calculateInvestmentResults(userData: UserData) {

    const yearlyResults:AnnualData[] = [];
    let currentPortfolioValue = userData.initialInvestment;

    for (let yearIndex = 0; yearIndex < userData.investmentDuration; yearIndex++) {
      const currentYear = yearIndex + 1;

      const yearlyInterestEarned = currentPortfolioValue * (userData.expectedReturnRate / 100);

      currentPortfolioValue += yearlyInterestEarned + userData.annualInvestment;

      const cumulativeInterestEarned =
        currentPortfolioValue -
        userData.annualInvestment * currentYear -
        userData.initialInvestment;

      yearlyResults.push({
        year: currentYear,

        interestEarned: yearlyInterestEarned,

        portfolioValueAtYearEnd: currentPortfolioValue,

        annualContribution: userData.annualInvestment,

        totalInterestEarned: cumulativeInterestEarned,

        totalAmountInvested: userData.initialInvestment + userData.annualInvestment * currentYear,
      });
    }
    this.resultData.set(yearlyResults);
  }
}
