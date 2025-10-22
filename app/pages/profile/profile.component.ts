import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  model = {
    name: 'Daniela'
  };

mainImage: string = 'https://picsum.photos/id/1011/606/907';

  profileInfo = [
    { label: 'Age', value: '24' },
    { label: 'Nationality', value: 'Norwegian' },
    { label: 'Height', value: '165 cm' },
    { label: 'Weight', value: '50 kg' },
    { label: 'Hip', value: '90' },
    { label: 'Bust', value: '85' },
    { label: 'Waist', value: '65' },
    { label: 'Orientation', value: 'Bisexual' },
    { label: 'City', value: 'Zurich' },
    { label: 'Languages', value: 'English, French' }
  ];

  meetings = [
    {
      type: 'Local Meeting',
      data: [
        { time: '0-2 Hours', price: 1500 },
        { time: 'Up to 3 Hours', price: 2000 },
        { time: 'Up to 6 Hours', price: 3000 },
        { time: 'Overnight', price: 4000 }
      ]
    },
    {
      type: 'International Meeting',
      data: [
        { time: 'Up to 24 Hours', price: 5000 },
        { time: 'Up to 48 Hours', price: 8000 },
        { time: 'Additional Each Day', price: 2000 }
      ]
    }
  ];

  setMainImage(src: string) {
    const mainImg = document.querySelector('.main-image img') as HTMLImageElement;
    if (mainImg) {
      mainImg.src = src;
    }
  }
}
