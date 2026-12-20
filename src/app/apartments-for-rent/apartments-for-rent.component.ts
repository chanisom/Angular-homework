import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-apartments-for-rent',
  standalone: true,
  imports: [NgFor],
  templateUrl: './apartments-for-rent.component.html',
})

export class ApartmentsForRentComponent {
  apartments = [
    { city: 'תל אביב', price: 5200 },
    { city: 'ירושלים', price: 7800 },
    { city: 'חיפה', price: 3900 }
    
  ];
}
