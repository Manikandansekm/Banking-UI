import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-customers',
  imports: [CommonModule],
  templateUrl: './customer.html',
  styleUrls: ['./customer.css']
})
export class CustomersComponent {

  customers = [
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      status: 'ACTIVE'
    },
    {
      id: 2,
      name: 'Anita Verma',
      email: 'anita@gmail.com',
      status: 'SUSPENDED'
    },
    {
      id: 3,
      name: 'Karthik R',
      email: 'karthik@gmail.com',
      status: 'BLOCKED'
    }
  ];

  activate(customer: any) {
    customer.status = 'ACTIVE';
  }

  suspend(customer: any) {
    customer.status = 'SUSPENDED';
  }

  block(customer: any) {
    customer.status = 'BLOCKED';
  }

}
