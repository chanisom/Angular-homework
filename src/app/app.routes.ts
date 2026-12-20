import { Routes } from '@angular/router';
import { ApartmentsForRentComponent } from './apartments-for-rent/apartments-for-rent.component';
import { ApartmentsForSaleComponent } from './apartments-for-sale/apartments-for-sale.component';
import { VacationApartmentsComponent } from './vacation-apartments/vacation-apartments.component';
import { RegisterComponent } from './register/register.component';
import { SuccessComponent } from './success/success.component';

export const routes: Routes = [
  { path: '', component: ApartmentsForRentComponent },
  { path: 'for-sale', component: ApartmentsForSaleComponent },
  { path: 'vacation', component: VacationApartmentsComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'success/:name', component: SuccessComponent },
  { path: '**', redirectTo: '' } 
];