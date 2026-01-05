import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-accounts',
  imports: [CommonModule],
  templateUrl: './accounts.html',
  styleUrls: ['./accounts.css']
})
export class AccountsComponent {

  accounts = [
    {
      id: 101,
      accountNumber: 'ACC10001',
      customerId: 1,
      balance: 45000,
      status: 'ACTIVE'
    },
    {
      id: 102,
      accountNumber: 'ACC10002',
      customerId: 2,
      balance: 12000,
      status: 'BLOCKED'
    },
    {
      id: 103,
      accountNumber: 'ACC10003',
      customerId: 3,
      balance: 98000,
      status: 'INACTIVE'
    }
  ];

  changeStatus(account: any, status: string) {
    account.status = status;
  }

}
