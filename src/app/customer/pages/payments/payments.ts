import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payments.html'
})

export class CustomerPayments implements OnInit {

  customerId = 1; // TEMP
  payments: any[] = [];
  successMessage = '';

  payment = {
    accountId: null as number | null,
    amount: null as number | null,
    description: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadPayments();
  }

  loadPayments() {
    this.api.getCustomerPayments(this.customerId).subscribe({
      next: (data: any[]) => {
        this.payments = data.reverse();
      }
    });
  }

  submitPayment(form: NgForm) {
    if (form.invalid) return;

    const payload = {
      customerId: this.customerId,
      accountId: this.payment.accountId,
      amount: this.payment.amount,
      description: this.payment.description,
      status: 'SUCCESS',
      date: new Date().toISOString().split('T')[0]
    };

    this.api.createPayment(payload).subscribe({
      next: () => {
        this.successMessage = 'Payment submitted successfully';
        form.resetForm();
        this.loadPayments();
      }
    });
  }
}
