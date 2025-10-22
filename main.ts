import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';


platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err))
  .then(() => {
    const preloader = document.getElementById('app-preloader');
    if (preloader) {
      preloader.style.display = 'none';
    }
  });