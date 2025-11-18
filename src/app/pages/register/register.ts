import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  phone: string = '';
  location: string = '';
  interests: string = '';
  private router = inject(Router); 

  registerUser() {
    if (this.name && this.email && this.password && this.confirmPassword) {
      if (this.password !== this.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      alert(`Welcome to Kind-Connect, ${this.name}! Your volunteer journey begins now.`);
      this.router.navigate(['/']); 
    } else {
      alert('Please fill all required fields');
    }
  }
}
