import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
 menuOpen = false;

  constructor(private router: Router) {}

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  showPopup = false;
boxes = [1, 2, 3, 4, 5, 6];

togglePopup() {
  this.showPopup = !this.showPopup;
}

closePopup() {
  this.showPopup = false;
}

  
    goToLogin() {
      this.router.navigate(['/login']);
    }

    goToProfile() {
      this.router.navigate(['/profile']);
    }
    gotoContact() {
      this.router.navigate(['/contactus']);
    }
    
gotoFAQ() {
      this.router.navigate(['/faq']);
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
}
