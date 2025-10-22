import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { PhilosophyComponent } from './pages/philosophy/philosophy.component';
import { TermsndconditionComponent } from './pages/termsndcondition/termsndcondition.component';
import { BlogsComponent } from './pages/blogs/blogs.component';
import { BlogsdetailsComponent } from './pages/blogsdetails/blogsdetails.component';
import { ApplyComponent } from './pages/apply/apply.component';
import { FaqComponent } from './pages/faq/faq.component';
import { MembershipComponent } from './pages/membership/membership.component';
import { LoginComponent } from './pages/login/login.component';
import { ContactusComponent } from './pages/contactus/contactus.component';
import { ForgotpassComponent } from './pages/forgotpass/forgotpass.component';
import { RegisteredComponent } from './pages/registered/registered.component';

const routes: Routes = [

    { path: '', component: HomeComponent },
    { path: 'profile', component: ProfileComponent },
     { path: 'philosophy', component: PhilosophyComponent },
       { path: 'termsndcondition', component: TermsndconditionComponent },
{ path: 'blogs', component: BlogsComponent },
{ path: 'blogsdetails', component: BlogsdetailsComponent },
{ path: 'apply', component: ApplyComponent },
{ path: 'faq', component: FaqComponent },
{ path: 'membership', component: MembershipComponent },
{ path: 'login', component: LoginComponent },
{ path: 'contactus', component: ContactusComponent },
{ path: 'forgotpass', component: ForgotpassComponent },
{ path: 'registered', component: RegisteredComponent },


  { path: '**', redirectTo: '' } // fallback
];

@NgModule({
  imports: [ RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'top',  
      anchorScrolling: 'enabled',      
      scrollOffset: [0, 0]             
    })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
