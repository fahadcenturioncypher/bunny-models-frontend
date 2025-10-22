import { Component } from '@angular/core';

@Component({
  selector: 'app-membership',
  templateUrl: './membership.component.html',
  styleUrls: ['./membership.component.scss']
})
export class MembershipComponent {
blogCards = [
  { title: 'Faster Booking Process', description: 'Once youre verified, no need to repeat steps each time. Streamlined booking with your saved preferences and information.',image: 'assets/clock.png'  },
  { title: 'Access to More Profiles', description: 'See full galleries and details that arent visible to non-members. Get complete information to make informed decisions..', image: 'assets/eye.png'  },
  { title: 'Priority Response', description: 'Members are always contacted first when making a request. Get faster responses and better availability..', image: 'assets/star.png'  },
  { title: 'Priority Response', description: 'Receive first notice when new models join our agency. Stay updated with the latest additions to our roster..',  image: 'assets/bell.png'  },
  { title: 'Direct Support', description: 'Our team is here to assist you with bookings and any special arrangements. Dedicated support for members only..' , image: 'assets/headphones.png'  },
  { title: 'Discreet & Secure', description: 'Complete privacy and security for all your interactions. Your information is protected with the highest standards..', image: 'assets/shield.png'  },
];

workCards = [
  { title: 'Request to Join', description: 'Enter your email below and request to join our exclusive membership program.',number: '1'  },
  { title: 'Verification Process', description: ' Well review your request and guide you through a quick verification process for security.', number: '2'  },
  { title: 'Member Access', description: 'Once approved, enjoy member access to faster bookings, more model details, and direct updates.', number: '3'  },
];
}
