import { Component, OnInit } from '@angular/core';
import { CustomerListComponent } from './customer-list/customer-list.component';
import { YearlySummaryComponent } from './yearly-summary/yearly-summary.component';
import { NgIf } from '@angular/common';
// import { ParentComponent } from './parent/parent.component';
// import { ElectricalProductsComponent } from './electrical-products/electrical-products.component';
// import { RouterOutlet } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { GradesComponent } from './grades/grades.component';
// import {EmailComponent} from './email/email.component';
// import { FormComponent } from './form/form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // imports: [FormComponent],
  // imports: [ParentComponent],
  // imports: [ElectricalProductsComponent],
  // imports: [RouterOutlet, FormsModule, GradesComponent, EmailComponent],
  imports: [CustomerListComponent, YearlySummaryComponent, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent implements OnInit {

  userPermission = "";

  ngOnInit() {
    this.getPermission()
      .then((result) => {
        this.userPermission = result;
      })
      .catch((error) => {
        console.log(error);
      });
  }

  getPermission(): Promise<string> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const permission: string = "manager";
        if (permission === "manager" || permission === "secretary") {
          resolve(permission);
        }
        else {
          reject("Permission denied");
        }
      }, 3000);
    });
  }


  // title = 'lesson1-homework';
  // isChecked = false;
  
}
