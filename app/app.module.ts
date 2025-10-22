import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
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
import { FormsModule } from '@angular/forms';
import { RegisteredComponent } from './pages/registered/registered.component';
import { LoaderComponent } from './shared/loader/loader.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProfileComponent,
    HeaderComponent,
    FooterComponent,
    PhilosophyComponent,
    TermsndconditionComponent,
    BlogsComponent,
    BlogsdetailsComponent,
    ApplyComponent,
    FaqComponent,
    MembershipComponent,
    LoginComponent,
    ContactusComponent,
    ForgotpassComponent,
    RegisteredComponent,
    LoaderComponent,
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
