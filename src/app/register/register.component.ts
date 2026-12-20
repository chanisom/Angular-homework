import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  name = '';
  phone = '';
  email = '';

  constructor(private router: Router) {}

  send() {
    this.router.navigate(['/success', this.name]);
  }
}