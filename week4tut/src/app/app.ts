import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
   title = 'week4tut';

  constructor(private router: Router) {}

  ngOnInit(): void {}

  navbyurl(id: number) {
    this.router.navigateByUrl('/login/' + id);
  }

  navby(id: number) {
    this.router.navigate(['/login', id]);
  }
}
