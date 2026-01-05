import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './role-selection.html',
  styleUrls: ['./role-selection.css']
})
export class RoleSelectionComponent {

  constructor(private router: Router) {}

  goToAdminLogin() {
    this.router.navigate(['/login'], { queryParams: { role: 'admin' } });
  }

  goToCustomerLogin() {
    this.router.navigate(['/login'], { queryParams: { role: 'customer' } });
  }
}
