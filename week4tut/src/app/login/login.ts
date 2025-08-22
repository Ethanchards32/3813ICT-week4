import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
 
  email: string = '';
  password: string = '';
  error: string = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: (res: any) => {
        if (res.valid) {
          this.auth.setCurrentUser(res);      
          this.router.navigate(['/profile']); 
        } else {
          this.error = 'Bad details';
        }
      }

    });
  }
}
