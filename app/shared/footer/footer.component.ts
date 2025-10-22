import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
constructor(private router: Router) {}

  private navigateTo(path: string) {
    this.router.navigate([path]).then(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' }); 
    });
  }

  
  

     goToPhilosophy() {
      this.router.navigate(['/philosophy']);
    }
    goToTermsCondition() {
      this.router.navigate(['/termsndcondition']);
    }
    goToBlog(){
      this.router.navigate(['/blogs']);
    }
    goToApply(){
      this.router.navigate(['/apply']);
    }
    goToFaq(){
      this.router.navigate(['/faq']);
    }
goToMembership(){
  this.router.navigate(['/membership']);
}}
