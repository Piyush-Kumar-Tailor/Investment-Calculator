import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { UserInput } from "./user-input/user-input";
import { InvestmentResult } from "./investment-result/investment-result";
import { UserData } from './user-input/user-input.model';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, UserInput, InvestmentResult],
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('investment-calculator-app');

  userData = signal<UserData | null>(null);

  onReceivedUserData(userData:UserData){
    this.userData.set(userData);
  }

}
