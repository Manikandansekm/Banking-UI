import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accounts.html'
})
export class CustomerAccounts implements OnInit {

  accounts: any[] = [];
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    // TEMP: hardcoded customerId = 1
    this.api.getCustomerAccounts(1).subscribe({
      next: (data) => {
        this.accounts = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
