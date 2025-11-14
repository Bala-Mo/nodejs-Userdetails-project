import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-head',
  templateUrl: './head.component.html',
  styleUrls: ['./head.component.css']
})
export class HeadComponent implements OnInit {
  userDaaata ="string";
  
  constructor(private router : Router) { }

  ngOnInit() {
    
  }
logOutUser(){
 sessionStorage.removeItem('userData');
 this.router.navigate(['/userlogin']);
}
}
