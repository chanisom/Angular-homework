import { Component } from '@angular/core';

@Component({
  selector: 'app-yearly-summary',
  standalone: true,
  imports: [],
  templateUrl: './yearly-summary.component.html',
  styleUrl: './yearly-summary.component.css'
})
export class YearlySummaryComponent {
  
  income = 500000;
  expenses = 320000;
  ads = 45000;
  customers = 1200;
  sales = 3400;

}
