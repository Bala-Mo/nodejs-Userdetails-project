import { Injectable } from '@angular/core';
import { UserregistrationComponent } from '../userregistration/userregistration.component';
import { UserloginComponent } from '../userlogin/userlogin.component';



@Injectable({
  providedIn: 'root'
})
export class RoleGuardService {
 
 userName : string ="";


  constructor( ) { }
  
 userLoggedIn(){
  //  return sessionStorage.getItem("userData")!=null;
   const usercheck = sessionStorage.getItem("userData");
   console.log("*** ", usercheck);
   console.log("methods works ",);
   if(usercheck){
    //  console.log("aaaaaaaaaaaaaa ",this.userName);
    console.log("****method works");
    return true;
   }
   else{
     return false;
   }
 }



  roleBasedAuth(){
    const role = sessionStorage.getItem("userRole");
    console.log("***inside rolebased auth");
    if(role == "admin"){
      return true;
  }
    else{
      return false
    }
  }
}
