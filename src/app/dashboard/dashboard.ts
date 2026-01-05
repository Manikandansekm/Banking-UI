import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  summaryCards = [
    {
      title: 'Total Customers',
      value: 128,
      color: 'primary'
    },
    {
      title: 'Total Accounts',
      value: 245,
      color: 'success'
    },
    {
      title: 'Total Transactions',
      value: 1024,
      color: 'warning'
    },
    {
      title: 'Pending Transfers',
      value: 7,
      color: 'danger'
    },
    {
      title: 'Active Cards',
      value: 310,
      color: 'info'
    }
  ];

}
