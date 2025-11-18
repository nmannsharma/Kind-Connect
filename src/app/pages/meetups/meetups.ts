import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-meetups',
  standalone: true,
  templateUrl: './meetups.html',
  styleUrls: ['./meetups.css'],
  imports: [CommonModule]
})
export class MeetupsComponent {

  events = [
    {
      title: 'Mountain Clean-Up Drive',
      location: 'Dharamshala, Himachal Pradesh',
      description: 'Join volunteers in preserving the natural beauty of the Himalayas by cleaning local trekking routes and campsites.',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=500&fit=crop',
      registered: false
    },
    {
      title: 'Tree Plantation Camp',
      location: 'Shimla, Himachal Pradesh',
      description: 'Be a part of our green mission — plant trees, learn about ecology, and meet other passionate nature lovers.',
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&h=500&fit=crop',
      registered: false
    },
    {
      title: 'Cultural Exchange Festival',
      location: 'Manali, Himachal Pradesh',
      description: 'Experience Himachal culture through art, food, and music while helping local artisans and performers.',
      image: 'https://im.hunt.in/cg/Manali/City-Guide/fairs-Manali-hadimba.jpg',
      registered: false
    },
    {
      title: 'River Conservation Project',
      location: 'Kullu, Himachal Pradesh',
      description: 'Help protect the pristine rivers of Himachal by participating in water quality monitoring and riverbank restoration.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
      registered: false
    },
    {
      title: 'Village School Teaching Program',
      location: 'Spiti Valley, Himachal Pradesh',
      description: 'Teach English and basic computer skills to children in remote mountain villages while experiencing authentic local life.',
      image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&h=500&fit=crop',
      registered: false
    },
    {
      title: 'Wildlife Conservation Trek',
      location: 'Great Himalayan National Park, HP',
      description: 'Join wildlife researchers in documenting snow leopard tracks and helping preserve endangered Himalayan species.',
      image: 'https://captureatrip-cms-storage.s3.ap-south-1.amazonaws.com/Great_Himalayan_National_Park_Overview_and_Significance_1b877549a4.webp',
      registered: false
    },
    {
      title: 'Traditional Craft Workshop',
      location: 'Kangra, Himachal Pradesh',
      description: 'Learn traditional Himachali crafts like wood carving and weaving while supporting local artisan communities.',
      image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&h=500&fit=crop',
      registered: false
    },
    {
      title: 'Organic Farming Initiative',
      location: 'Kasauli, Himachal Pradesh',
      description: 'Experience sustainable farming practices and help local farmers transition to organic methods in the beautiful hills.',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=500&fit=crop',
      registered: false
    },
    {
      title: 'Buddhist Monastery Restoration',
      location: 'McLeod Ganj, Himachal Pradesh',
      description: 'Assist in preserving ancient Buddhist heritage by helping restore monastery buildings and learning about Tibetan culture.',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=500&fit=crop',
      registered: false
    }
  ];

  registerEvent(event: any) {
    event.registered = true;
  }

  unregisterEvent(event: any) {
    event.registered = false;
  }
}
