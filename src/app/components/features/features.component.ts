import { Component } from '@angular/core';
import { FeatureCardComponent } from '../feature-card/feature-card.component';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-features',
  standalone: true,
  templateUrl: './features.component.html',
  styles: ``,
  animations: [
    trigger('fadeIn', [
        state('void', style({
            opacity: 0
        })),
        transition(':enter', [
            animate('1s ease-in', style({
                opacity: 1
            }))
        ])
    ])
],
  imports: [FeatureCardComponent],
})
export class FeaturesComponent {
  featureCards = [
    {
      id: 1,
      img: 'assets/features/seat.jpg',
      title: 'Efficient Seat Selection',
      desc: `RailEase provides a user-frie
      ndly interface for selecting railway seats. Users can 
      view real-time seat availability, choose their preferred seats from a digital
       seating map, and easily finalize their booking. This feature ensures that users can select 
      seats based on their preferences, such as window seats, aisle seats, or specific coach 
      locations, enhancing their travel experience.`,
    },
    {
      id: 2,
      img: 'assets/features/online.jpg',
      title: 'Access from Anywhere',
      desc: `RailEase is accessible from anywhere with an internet connection. Users can 
      access the platform through a web browser on their desktop or laptop computers, as well
       as through mobile apps available on iOS and Android devices. This accessibility
       allows users to book railway seats on-the-go, whether they are at home, work, or
        traveling, providing convenience and flexibility.`,
    },
    {
      id: 3,
      img: 'assets/features/payment.jpg',
      title: 'Secure Payment Processing',
      desc: `RailEase ensures secure payment processing for booking railway seats.
       The platform integrates with trusted payment gateways to support various payment methods, 
       including credit/debit cards, digital wallets, and net banking. Users can make transactions 
       confidently knowing that their payment information 
      is protected with encryption and stringent security measures, ensuring a safe booking experience.`,
    },
  ];
}
