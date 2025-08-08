import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {

  name = '';
  paramsub: any;
  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
  this.paramsub = this.route.paramMap.subscribe(params => {
      this.name = params.get('name') ?? '';
  });
}
}

