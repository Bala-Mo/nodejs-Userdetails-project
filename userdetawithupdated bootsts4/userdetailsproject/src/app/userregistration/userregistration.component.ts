import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
// import { response } from 'express';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-userregistration',
  templateUrl: './userregistration.component.html',
  styleUrls: ['./userregistration.component.css']
})
export class UserregistrationComponent implements OnInit {
  loading : boolean = false
  userForm : any;
  errormessage:string="";
  message:string="";
  recordId:any;
 

  constructor( private httpapi : AuthService, private router:Router,private activateroute : ActivatedRoute) { }

  ngOnInit(): void {

    //this activaterroute interface fetch id
    

    if(this.activateroute.snapshot.paramMap.get('id')){
      this.recordId = this.activateroute.snapshot.paramMap.get('id');
      console.log("recordid ",this.recordId);
      const url=`http://localhost:8080/api/users/${this.recordId}`;
      this.httpapi.get(url).subscribe((response)=>{
        console.log("Responsefromurl ",response);
        this.userForm.patchValue(response);
      });
      }
  
  
      this.userForm = new FormGroup({
        "userName": new FormControl(null,[Validators.required,Validators.pattern('[a-zA-Z]{5,}')]),
        "password": new FormControl(null,[Validators.required,Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{8,}')]),
        "confirmPassword": new FormControl(null,[Validators.required,Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{8,}')]),
        "firstName": new FormControl(null,[Validators.required,Validators.pattern('[a-zA-Z]{5,}')]),
        "lastName": new FormControl(null,[Validators.required,Validators.pattern('[a-zA-Z]{1,}')]),
        "email": new FormControl(null,[Validators.required,Validators.email]),
        "phone":new FormControl(null, [Validators.required,Validators.pattern('^\\(?([0-9]{3})\\)?[-.\\s]?([0-9]{3})[-.\\s]?([0-9]{4})$')]),
        "role":new FormControl(null, Validators.required)
        
       });
  }
  get username() 
  {
    return this.userForm.get('userName');
  }
  get password() 
  {
    return this.userForm.get('password');
  }
  get confirmpassword() 
  {
    return this.userForm.get('confirmPassword');
  }
  get firstname() 
  {
    return this.userForm.get('firstName');
  }
  get lastname() 
  {
    return this.userForm.get('lastName');
  }
  get email() 
  {
    return this.userForm.get('email');
  }
  get phone() 
  {
    return this.userForm.get('phone');
  }
  get role(){
    return this.userForm.get('role');
  }

  validateAllFormFields(formGroup: FormGroup) {         
    Object.keys(formGroup.controls).forEach(field => {  
      const control = formGroup.get(field);             
      if (control instanceof FormControl) {             
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof FormGroup) {        
        this.validateAllFormFields(control);            
      }
    });
  }
  
  onSubmit() {
    this.loading=true;
    if (this.userForm.valid)
     {
       if(this.recordId != null){
          const url=`http://localhost:8080/api/users/${this.recordId}`
          this.httpapi.put(url,this.userForm.value).subscribe((response)=>{
            console.log("***** ",response);
            this.router.navigate(['/userlogin']);
          })
       }else{
      try{
        const url = "http://localhost:8080/api/register";
   
    console.log('form submitted');
    console.log(this.userForm.value);
    this.httpapi.post(url,this.userForm.value).subscribe((response) =>{
      
      console.log(response);
      this.loading=false;
      this.router.navigate(['/userlogin']);
    } , (error) =>{
      console.log("&&&& ",error);
      this.errormessage = error.error.message
    });

      }
      catch(error)
      {
        this.loading=false;
        console.log("&&&&&&&bala")
      this.errormessage = this.message ;
      console.log("***** ",this.errormessage);
      }

    } 
  }else {
      // validate all form fields
      this.validateAllFormFields(this.userForm);
    }
  }

}
