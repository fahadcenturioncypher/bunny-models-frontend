import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
//  menuOpen = false;

//   toggleMenu() {
//     this.menuOpen = !this.menuOpen;
//   }
  constructor(private router: Router) {}
  goToProfile() {
    this.router.navigate(['/profile']);
  }
}
