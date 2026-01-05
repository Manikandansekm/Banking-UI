import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transactions.html'
})
export class CustomerTransactions implements OnInit {

  transactions: any[] = [];
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getCustomerTransactions(1).subscribe({
      next: (res: any[]) => {
        this.transactions = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
