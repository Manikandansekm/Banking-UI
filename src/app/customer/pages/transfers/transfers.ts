import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transfers.html'
})
export class CustomerTransfers implements OnInit {

  customerId = 1; // later from auth

  accounts: any[] = [];
  recentTransfers: any[] = [];

  transfer = {
    fromAccountId: '',
    toAccountNumber: '',
    amount: null,
    description: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadAccounts();
    this.loadTransfers();
  }

  /* ================= LOAD DATA ================= */

  loadAccounts() {
    this.api.getCustomerAccounts(this.customerId)
      .subscribe(res => this.accounts = res);
  }

  loadTransfers() {
    this.api.getCustomerTransfers(this.customerId)
      .subscribe(res => this.recentTransfers = res);
  }

  /* ================= SUBMIT TRANSFER ================= */

  submitTransfer(form: NgForm) {
    if (!form.valid) return;

    const payload = {
      customerId: this.customerId,
      fromAccountId: Number(this.transfer.fromAccountId),
      toAccountNumber: this.transfer.toAccountNumber,
      amount: Number(this.transfer.amount),
      status: 'SUCCESS',
      description: this.transfer.description,
      date: new Date().toISOString().split('T')[0]
    };

    this.api.createTransfer(payload).subscribe(() => {
      this.createDebitTransaction(payload);
      form.resetForm();
      this.loadTransfers();
    });
  }

  /* ================= TRANSACTION ================= */

  createDebitTransaction(transfer: any) {
    const transaction = {
      accountId: transfer.fromAccountId,
      type: 'DEBIT',
      amount: transfer.amount,
      date: transfer.date,
      description: `Transfer: ${transfer.description}`
    };

    this.api.createTransaction(transaction).subscribe();
  }
}
