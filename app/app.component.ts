// import { Component } from '@angular/core';
import { Component } from '@angular/core';
import { Router, NavigationEnd, NavigationStart, NavigationCancel, NavigationError } from '@angular/router';
import { filter } from 'rxjs/operators';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'BunnyModelWebsite';


  hideHeaderFooter = false;

    isLoading = false; // loader flag

  constructor(private router: Router) {
    // Hide header/footer on certain routes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const hideForRoutes = ['/login', '/register', '/forgotpass', '/registered'];
        this.hideHeaderFooter = hideForRoutes.includes(event.url);
      });

    // Loader on route navigation
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.isLoading = true;
      }
      if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        setTimeout(() => {
          this.isLoading = false;
        }, 1000); // small delay for smoother fade-out
      }
    });
  }
  // constructor(private router: Router) {
  //   this.router.events
  //     .pipe(filter(event => event instanceof NavigationEnd))
  //     .subscribe((event: any) => {
  //       const hideForRoutes = ['/login', '/register', '/forgotpass', '/registered'];
  //       this.hideHeaderFooter = hideForRoutes.includes(event.url);
  //     });
  // }

  }
