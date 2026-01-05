import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  /* ===================== ACCOUNTS ===================== */

  getCustomerAccounts(customerId: number) {
    return this.http.get<any[]>(
      `${this.baseUrl}/accounts?customerId=${customerId}`
    );
  }

  /* ===================== TRANSACTIONS ===================== */

  // Get transactions by accountId (correct)
  getTransactionsByAccount(accountId: number) {
    return this.http.get<any[]>(
      `${this.baseUrl}/transactions?accountId=${accountId}&_sort=date&_order=desc`
    );
  }

  // Create transaction (used by transfers)
  createTransaction(transaction: any) {
    return this.http.post<any>(
      `${this.baseUrl}/transactions`,
      transaction
    );
  }

  /* ===================== PAYMENTS ===================== */

  getCustomerPayments(customerId: number) {
    return this.http.get<any[]>(
      `${this.baseUrl}/payments?customerId=${customerId}`
    );
  }

  createPayment(payment: any) {
    return this.http.post<any>(
      `${this.baseUrl}/payments`, payment
    );
  }

  /* ===================== TRANSFERS ===================== */

  getCustomerTransfers(customerId: number) {
    return this.http.get<any[]>(
      `${this.baseUrl}/transfers?customerId=${customerId}&_sort=date&_order=desc`
    );
  }

  createTransfer(transfer: any) {
    return this.http.post<any>(
      `${this.baseUrl}/transfers`, transfer
    );
  }

  getCustomerTransactions(customerId: number) {
    // Temporary: get all transactions
    return this.http.get<any[]>(`${this.baseUrl}/transactions`);
  }
  
}
