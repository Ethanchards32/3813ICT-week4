import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
   title = 'week4tut';

  constructor(private router: Router, private auth: AuthService) {}

  ngOnInit(): void {
        console.log("init");
  }

  navbyurl(id: number) {
    this.router.navigateByUrl('/login/' + id);
  }
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  navby(id: number) {
    this.router.navigate(['/login', id]);
  }
}
