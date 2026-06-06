import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrls: ['./user-input.css'],
})
export class UserInput {
  enteredInitialInvestment = signal('0');

  enteredAnnualInvestment = signal('0');

  enteredExpectedReturnRate = signal('0');

  enteredInvestmentDuration = signal('0');


  private investmentService = inject(InvestmentService);

  onSubmit() {
    if (
      !this.enteredAnnualInvestment() ||
      !this.enteredInitialInvestment() ||
      !this.enteredExpectedReturnRate() ||
      !this.enteredInvestmentDuration()
    ) {
      alert('please enter details before submission !');
    } else {
      this.investmentService.calculateInvestmentResults({

        initialInvestment: +this.enteredInitialInvestment(),

        annualInvestment: +this.enteredAnnualInvestment(),

        investmentDuration: +this.enteredInvestmentDuration(),

        expectedReturnRate: +this.enteredExpectedReturnRate(),

      });
    }
  }
}
