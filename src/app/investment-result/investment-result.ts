import { Component, computed, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-investment-result',
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './investment-result.html',
  styleUrls: ['./investment-result.css'],
})
export class InvestmentResult {
  private investmentService = inject(InvestmentService);

  results = computed(()=> this.investmentService.resultData());
}
