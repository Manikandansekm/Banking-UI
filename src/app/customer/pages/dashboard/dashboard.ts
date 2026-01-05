import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class CustomerDashboard {

  customerName = 'Valued Customer';

  accounts = [
    {
      accountNumber: '1234567890',
      accountType: 'Savings',
      balance: 45000
    }
  ];

  transactions = [
    { date: '2025-01-05', description: 'ATM Withdrawal', amount: -2000 },
    { date: '2025-01-03', description: 'Salary Credit', amount: 50000 },
    { date: '2025-01-01', description: 'Online Payment', amount: -3000 }
  ];
}
