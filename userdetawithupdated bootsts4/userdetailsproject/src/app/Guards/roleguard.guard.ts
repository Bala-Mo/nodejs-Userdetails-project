import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { RoleGuardService } from '../services/role-guard.service'
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RoleguardGuard implements CanActivate {
  constructor(private roleserVice:RoleGuardService,private route:Router) {
    
  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      console.log("&&&inside canactive ");
      console.log("&&&inside canactive ",this.roleserVice.roleBasedAuth());
      
      if(this.roleserVice.roleBasedAuth()){
        // this.route.navigate(['/userdata']);
    return true;
      }
      else{
        alert("you dont have access");
        this.route.navigate(['/welcome']);
        return false;
      }
  }
  
}









// import { Injectable } from '@angular/core';
// import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
// import { Router } from '@angular/router';
// import { Observable } from 'rxjs';
// import { RoleGuardService } from './role-guard.service';

// @Injectable({
//   providedIn: 'root'
// })
// export class RoleguardGuard implements CanActivate {
//   constructor(  private route:Router) {}
//   canActivate(
//     route: ActivatedRouteSnapshot,
//     state: RouterStateSnapshot): Promise<any>|boolean {
//       console.log("routed works");
//     return  new Promise ((resolve,reject) =>{
//       setTimeout(() => resolve(true),2000);
//       console.log("routed works");
//       this.route.navigate(['/welcome']);
//     });
//   }
  
// }
