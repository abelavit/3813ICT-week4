/*import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

}*/

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Required for ngModel
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-login',
  standalone: true, // if you're using standalone component
  imports: [CommonModule, FormsModule], // ngModel & *ngIf need these
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email: string = '';
  password: string = '';
  loginError: string = '';
  loginSuccess: string = '';

  constructor(private router: Router) {}

  // Hardcoded user list
  users = [
    { email: 'abc@com.au', password: '123' },
    { email: 'abd@com.au', password: '123' },
    { email: 'abe@com.au', password: '123' }
  ];

  onSubmit() {
    const user = this.users.find(
      u => u.email === this.email && u.password === this.password
    );

    if (user) {
      this.loginSuccess = 'Login successful!';
      this.loginError = '';
      this.router.navigate(['/profile']);
    } else {
      this.loginError = 'Invalid email or password.';
      this.loginSuccess = '';
    }
  }
}
