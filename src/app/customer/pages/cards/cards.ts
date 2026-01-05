import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cards.html'
})
export class CustomerCards {

  card = {
    accountId: '',
    cardType: '',
    reason: ''
  };

  myCards = [
    {
      accountId: 'ACC1001',
      cardType: 'DEBIT',
      status: 'APPROVED',
      appliedDate: '2024-12-20'
    },
    {
      accountId: 'ACC1001',
      cardType: 'CREDIT',
      status: 'PENDING',
      appliedDate: '2025-01-05'
    }
  ];

  applyCard(form: any) {
    if (form.valid) {
      alert('Card application submitted (backend pending)');
      form.resetForm();
    }
  }
}
