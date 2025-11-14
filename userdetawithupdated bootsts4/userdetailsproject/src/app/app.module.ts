import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import { AppComponent } from './app.component';
import { HeadComponent } from './head/head.component';
import { UserloginComponent } from './userlogin/userlogin.component';
import { RouterModule , Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { AuthenticationGuard } from './Guards/authentication.guard';
import { UserdataComponent } from './userdata/userdata.component';
import {RoleguardGuard} from './Guards/roleguard.guard'
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { SearchfilterPipe } from './pipe/searchfilter.pipe';
import { UserregistrationComponent } from './userregistration/userregistration.component';






const routes: Routes = [
  {path: '', component:UserregistrationComponent},
  // {path: 'userdetails', component:UserdetailsComponent},
  {path: 'userregistration/:id', component:UserregistrationComponent},
  {path: 'userlogin' ,component:UserloginComponent},
  {path: 'welcome', component:WelcomeComponent,canActivate : [AuthenticationGuard]},
  {path: 'userdata',component:UserdataComponent,canActivate : [RoleguardGuard]}
  
]

@NgModule({
  declarations: [
    AppComponent,
    HeadComponent,
    UserloginComponent,
    WelcomeComponent,
   UserdataComponent,
   SearchfilterPipe,
   UserregistrationComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    // Ng2SearchPipeModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
