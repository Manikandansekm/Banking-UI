import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login';

// ADMIN
import { LayoutComponent } from './layout/layout';
import { DashboardComponent } from './dashboard/dashboard';
import { CustomersComponent } from './customers/customer';
import { AccountsComponent } from './accounts/accounts';
import { TransactionsComponent } from './transactions/transactions';
import { PaymentsComponent } from './payments/payments';
import { TransfersComponent } from './transfers/transfers';
import { CardsComponent } from './cards/cards';
import { RoleSelectionComponent } from './role-section/role-selection';


// CUSTOMER
import { CustomerLayout } from './customer/layout/customer-layout';
import { CustomerDashboard } from './customer/pages/dashboard/dashboard';

export const routes: Routes = [

  { path: 'select-role', component: RoleSelectionComponent },

  { path: '', redirectTo: 'select-role', pathMatch: 'full' },


  { path: 'login', component: LoginComponent },

  // ================= CUSTOMER ROUTES =================
  {
    path: 'customer',
    component: CustomerLayout,
    children: [
      { path: 'dashboard', component: CustomerDashboard },
      {
        path: 'accounts',
        loadComponent: () =>
          import('./customer/pages/accounts/accounts')
            .then(m => m.CustomerAccounts)
      },
      {
        path: 'transactions',
        loadComponent: () =>
          import('./customer/pages/transactions/transactions')
            .then(m => m.CustomerTransactions)
      },
      {
        path: 'payments',
        loadComponent: () =>
          import('./customer/pages/payments/payments')
            .then(m => m.CustomerPayments)
      },
      {
        path: 'transfers',
        loadComponent: () =>
          import('./customer/pages/transfers/transfers')
            .then(m => m.CustomerTransfers)
      },
      {
        path: 'cards',
        loadComponent: () =>
          import('./customer/pages/cards/cards')
            .then(m => m.CustomerCards)
      }
    ]
  },

  // ================= ADMIN ROUTES =================
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'customers', component: CustomersComponent },
      { path: 'accounts', component: AccountsComponent },
      { path: 'transactions', component: TransactionsComponent },
      { path: 'payments', component: PaymentsComponent },
      { path: 'transfers', component: TransfersComponent },
      { path: 'cards', component: CardsComponent }
    ]
  }

];
