import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.scss']
})
export class BlogsComponent {

   constructor(private router: Router) {}

  goToBlogDetails() {
    this.router.navigate(['/blogsdetails']);
  }
}
