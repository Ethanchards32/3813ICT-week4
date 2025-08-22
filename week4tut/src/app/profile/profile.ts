import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../services/auth';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {
  user: User | null = null;

  constructor(
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.user = this.auth.getCurrentUser();
  }

  save() {
 if (this.user) {
      this.auth.setCurrentUser(this.user);
      alert('saved');
    }
  }
}
