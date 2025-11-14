import { Component, OnInit } from '@angular/core';
import { response } from 'express';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-userdata',
  templateUrl: './userdata.component.html',
  styleUrls: ['./userdata.component.css']
})
export class UserdataComponent implements OnInit {

 list:any;
 users : any;
 admin:any;
 filtersearch:any;
//  searchText:any;


  constructor(private httpapi : AuthService,private route:Router) {}

  ngOnInit(): void {
 this.fetchUser();
 
  }
  fetchUser(){
    this.httpapi.get('http://localhost:8080/api/users').subscribe(response =>{
      console.log("******bala", response);
      this.list=response;
      this.users=this.list.users;

      this.users = this.users.filter((user:any)=> user.role != "admin")
      // console.log("@@@@@" ,this.users.filter((user:any)=> user.role == "admin"));
      
    });
  }

  deleteUser(userId:any){
    console.log("******* inside deletefunction");
    this.httpapi.delete('http://localhost:8080/api/users/'+userId).subscribe(response =>{
      console.log("***** ",response);
     this.users= this.users.filter((user:any)=> user.id != userId)
      console.log("successfully deleted123432432");
      // this.fetchUser();
    })
  }

  editUserData(userId:any){
    if(userId){
      console.log("useridisthere ",userId);
      this.route.navigate([`userregistration/${userId}`]);
    }

  }
  // search(){
  //   if(this.searchText === ''){
  //     console.log("$$$$");
  //     return this.users
  //   }
    
  //   this.users = this.users.filter((user:any)=> user.userName.toLowerCase() === this.searchText)
  //   return this.users;
    
  // }

}
