import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username = '';
  password = '';
  role: 'admin' | 'customer' = 'customer';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['role']) {
        this.role = params['role'];
      }
    });
  }

  login() {
    // TEMP: no backend validation yet
    if (this.username && this.password) {

      localStorage.setItem('role', this.role);

      if (this.role === 'admin') {
        this.router.navigate(['/dashboard']);
      } else {
        this.router.navigate(['/customer/dashboard']);
      }
    }
  }
}
