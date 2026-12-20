import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-vacation-apartments',
  standalone: true,
  imports: [NgFor],
  templateUrl: './vacation-apartments.component.html',
  styleUrl: './vacation-apartments.component.css'
})
export class VacationApartmentsComponent {
  apartments = [
    { city: 'צימר ליד הכנרת', price: 850 },
    { city: 'דירת נופש באילת', price: 1200 },
    { city: 'סוויטה במושבה הגרמנית', price: 980 }
  ];
}
