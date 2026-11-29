import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  date: string = '';
  orderName: string = '';
  address: string = '';
  city: string = '';
  phone: string = '';
  reason: string = '';
  invoiceNumber: string = '';
  defectDescription: string = '';
  
  send(form: NgForm) {
  if (form.valid) {
    console.log('הטופס תקין');
  } else {
    form.control.markAllAsTouched();
    console.log('הטופס לא תקין');
  }
}

}
