import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email: string = '';
  password: string = '';
  private router = inject(Router);

  loginUser() {
    if (this.email && this.password) {
      alert(`Logged in as ${this.email}`);
      this.router.navigate(['/']);
    } else {
      alert('Please enter email and password');
    }
  }
}
