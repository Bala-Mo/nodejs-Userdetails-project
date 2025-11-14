import { HttpClient,HttpHeaders } from '@angular/common/http';

import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';


// import { UserdetailsComponent } from './userdetails/userdetails.component';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  

  constructor(private httpservice : HttpClient , private router : Router) {}
  
  public get(url: string, options?: any) {

    return this.httpservice.get(url, options);

    }

    public post(url: string, data: any, options?: any) {

    return this.httpservice.post(url, data, options);

    }


    public delete(url:string){
      const token = sessionStorage.getItem('userToken');
      console.log(token);
      const headers = new HttpHeaders({ 
        'Authorization': `Bearer ${token}`  
      })
   
      return this.httpservice.delete(url,{ headers: headers});
    }



    public put(url:string, data: any, options?: any){

      return this.httpservice.put(url,data,options);
    }

    
public userdata : any ;
// login(user: User): Observable<object> {
    fetchUser(loginform: FormGroup ) : Observable<object>{
      console.log(loginform.value);
     return this.httpservice.post("http://localhost:8080/api/login" , loginform.value)

//       this.httpservice.get("http://localhost:8080/api/user/" + loginform.value.userName).subscribe(data  => {
//   this.userdata = data ;
//         console.log("&&&&&&123333", data);
//   if(data){
//     sessionStorage.setItem('userDaaata',loginform.value.userName);

//     // if(data.users.username)
// //  this.router.navigate(['/welcome']);
//   }
//         return data;
//     });
//     return  this.userdata ;

    }
}
