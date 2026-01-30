import { Component } from '@angular/core';
import { InvestmentData } from '../investment-data.model';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  initialInvestment = '0';
  annualInvestment = '0';
  expectedReturn = '5';
  duration = '10';
  data?: InvestmentData;

  constructor(private investmentService: InvestmentService) {}

  onCalculate() {
    console.log('on calculate');
    //+ in Angular converte in numero
    this.data = {
      initialInvestment: +this.initialInvestment,
      annualInvestment: +this.annualInvestment,
      expectedReturn: +this.expectedReturn,
      duration: +this.duration
    };

    this.investmentService.calculateInvestmentResults(this.data);
  }

  transformStringToNumber(string: string): number {
    return parseFloat(string);
  } 
}
