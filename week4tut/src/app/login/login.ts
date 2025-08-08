import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CounterService } from '../counter.service';
import { Router } from '@angular/router';
import { using } from 'rxjs';


@Component({
  selector: 'app-login',
   standalone: false,
   
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {

  userid = "";
  usernum: number = 0;
  cnt: number = 0;
  paramsub: any;

  constructor(private route: ActivatedRoute, private counter: CounterService,   private router: Router ) { }

  ngOnInit() {
    this.cnt = this.counter.incrementCounter();
    this.paramsub = this.route.paramMap.subscribe(params => {
      this.userid = params.get('id') ?? '';
      this.usernum = this.counter.incrementCounter();
    });
  }

  unsub() {
    this.paramsub.unsubscribe();
  }

  ngOnDestroy() {
    if (this.paramsub) {
      this.paramsub.unsubscribe();
    }
  }


  

email = '';
password = '';
name = '';

login() {
  const users = [
    { email: 'John@email.com', password: '1', name: 'John' },
    { email: 'Frank@email.com', password: '1', name: 'Frank' },
    { email: 'Bill@email.com', password: '1', name: 'Bill' }
  ];

  for (const u of users) {
    if (u.email === this.email && u.password === this.password) {
      this.router.navigate(['/profile', u.name]);
      return;
    }
  }

}



}


