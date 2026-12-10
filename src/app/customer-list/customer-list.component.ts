import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [NgFor],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css'
})
export class CustomerListComponent {

  customers = [
    { name: 'רותי לוי', city: 'אשדוד' },
    { name: 'משה מזרחי', city: 'תל אביב' },
    { name: ' שפרה כהן', city: 'ירושלים' },
    { name: 'דוד לוי', city: 'באר שבע' },
    { name: 'רונית ישראלי', city: 'ראשון לציון' }
  ];
}
