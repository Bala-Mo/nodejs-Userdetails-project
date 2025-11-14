import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

import { VirtualTimeScheduler } from 'rxjs';

@Component({
  selector: 'app-userlogin',
  templateUrl: './userlogin.component.html',
  styleUrls: ['./userlogin.component.css']
})
export class UserloginComponent implements OnInit {
  loginform : any;
  loginInvalid :any;
  loginFormSubmitAttempt : any;
  userData : any ;
  errormessage : String ="";
  


  constructor(private httpapi : AuthService, private router : Router ) { }
  

  ngOnInit(): void {
  
    this.loginform = new FormGroup({
      "userName": new FormControl(null,[Validators.required]),
      "password": new FormControl(null,[Validators.required])
 
     });
  }
  get  username()
  {
    return this.loginform.get('userName');
    
  }

  get password()
  {
    return this.loginform.get('password');
  }
 
  async loginOnSubmit() 
     {
   console.log("AAAAAA" ,this.loginform.valid);
   if (this.loginform.valid)
   {

   try {
     console.log("inside try block");
    // const username = this.loginform.get('userName').value;
    // const password = this.loginform.get('password').value;
    console.log("inside try block2");
      
    // const getUsers =  await this.httpapi.fetchUser(this.loginform);
    this.httpapi.fetchUser(this.loginform).subscribe ( data => {
    this.userData = data ;
   console.log("** " , data);

  console.log("*******"+ this.loginform.get('userName').value+ "*****");
// console.log("***** " +this.loginform.userName+ "******");
console.log("*@22"+this.userData.users.role+"****");
console.log("*****shanmugam ", this.loginform.value);
sessionStorage.setItem('userData',this.loginform.value.userName);
sessionStorage.setItem('userToken',this.userData.token);
sessionStorage.setItem('userRole',this.userData.users.role);
  if(this.userData.users.role === "admin")
  {
    console.log("***** " , this.loginform.get('userName').value);
    this.router.navigate(['/userdata']);
  }
  else{
    
    this.router.navigate(['/welcome']);
  }

 },(error) =>{
  console.log("&&&& ",error);
  this.errormessage = error.error.message
});
    // return this.loginform.value

// console.log("getusers***** ", getUsers);

// if(getUsers)
// localStorage.setItem('userDaaata',username);
//  this.router.navigate(['/welcome']);
     } 

    catch (err) {
    // this.httpapi.fetchUser(this.loginform)
    this.loginInvalid = true;
    }
  }
    else {
   this.loginFormSubmitAttempt = true;
   }


    // this.httpapi.fetchUser(this.loginform)
    // const username = this.loginform.get('userName')?.value;
    //  console.log("username " ,username); 
    //  localStorage.setItem('userData',username);
    // //  this.router.navigate(['/welcome']);
 }


  }


