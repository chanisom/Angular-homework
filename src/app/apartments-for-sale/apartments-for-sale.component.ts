import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-apartments-for-sale',
  standalone: true,
  imports: [NgFor],
  templateUrl: './apartments-for-sale.component.html',
  styleUrl: './apartments-for-sale.component.css'
})
export class ApartmentsForSaleComponent {
  apartments = [
    { city: 'תל אביב', price: 1850000 },
    { city: 'ירושלים', price: 2400000 },
    { city: 'אשקלון', price: 3900000 }
  ];
}
