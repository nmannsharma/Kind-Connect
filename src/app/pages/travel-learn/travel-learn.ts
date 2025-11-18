import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-travel-learn',
  standalone: true,
  templateUrl: './travel-learn.html',
  styleUrls: ['./travel-learn.css'],
  imports: [CommonModule, RouterModule]
})
export class TravelLearnComponent {

  pastEvents = [
    {
      title: 'Himalayan Trail Restoration - September 2024',
      location: 'Triund Trek, Dharamshala',
      description: 'Over 150 volunteers joined forces to restore damaged trekking trails and remove 2 tons of waste from the beautiful Triund route.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
      volunteers: 156,
      impact: '2 tons of waste removed, 5km trail restored',
      testimonial: 'This experience changed my perspective on environmental conservation. Working alongside locals taught me so much about sustainable tourism.',
      volunteerName: 'Sarah Chen',
      volunteerLocation: 'Germany'
    },
    {
      title: 'Community Library Project - August 2024',
      location: 'Remote Village, Kinnaur',
      description: 'Volunteers helped build and stock a community library, teaching local children English and computer basics.',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=500&fit=crop',
      volunteers: 89,
      impact: '200+ books donated, 50 children enrolled',
      testimonial: 'Seeing the excitement in children\'s eyes when they learned to read their first English sentence was priceless.',
      volunteerName: 'Miguel Rodriguez',
      volunteerLocation: 'Spain'
    },
    {
      title: 'Traditional Craft Revival - July 2024',
      location: 'Kullu Valley Artisan Village',
      description: 'International volunteers learned ancient Himachali weaving techniques while helping local artisans market their products online.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Himalayas_from_Kullu_Valley%2C_Himachal_Pradesh.jpg/1280px-Himalayas_from_Kullu_Valley%2C_Himachal_Pradesh.jpg',
      volunteers: 67,
      impact: '15 artisan families supported, 200 products sold online',
      testimonial: 'I came to volunteer but ended up learning more than I taught. The traditional weaving skills I learned here are treasures.',
      volunteerName: 'Emma Thompson',
      volunteerLocation: 'Australia'
    },
    {
      title: 'Organic Farming Workshop - June 2024',
      location: 'Sustainable Farm, Kasauli',
      description: 'Volunteers from around the world learned permaculture techniques while helping local farmers transition to organic methods.',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=500&fit=crop',
      volunteers: 112,
      impact: '50 acres converted to organic farming, 25 farmers trained',
      testimonial: 'Working with my hands in the soil while learning from generations of farming wisdom was incredibly fulfilling.',
      volunteerName: 'James Wilson',
      volunteerLocation: 'Canada'
    },
    {
      title: 'Snow Leopard Conservation - May 2024',
      location: 'Spiti Valley Wildlife Sanctuary',
      description: 'Wildlife enthusiasts and researchers collaborated to install camera traps and study snow leopard movement patterns.',
      image: 'https://imgs.search.brave.com/lMeMX3yniVi-oYefIQpbo8mHij-F2HuRpZILNLAtDt4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdz/Lm1vbmdhYmF5LmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvc2l0/ZXMvMjAvMjAyNS8w/MS8xNTIwMzcxMi9z/bm93LWxlb3BhcmQu/anBn',
      volunteers: 34,
      impact: '15 camera traps installed, 3 snow leopards documented',
      testimonial: 'Being part of snow leopard conservation research in one of the most remote places on Earth was a dream come true.',
      volunteerName: 'Yuki Tanaka',
      volunteerLocation: 'Japan'
    },
    {
      title: 'Village Water Conservation - April 2024',
      location: 'Drought-affected Villages, Chamba',
      description: 'Engineers and volunteers worked together to build rainwater harvesting systems and restore traditional water sources.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=500&fit=crop',
      volunteers: 98,
      impact: '5 villages now have clean water access, 10 water tanks built',
      testimonial: 'Engineering solutions that directly improve lives while learning about traditional water management was incredible.',
      volunteerName: 'Alex Kumar',
      volunteerLocation: 'India'
    }
  ];

  achievements = {
    totalVolunteers: 2156,
    projectsCompleted: 47,
    communitiesHelped: 23,
    wasteRemoved: '15 tons',
    treesPlanted: 3400
  };

  skills = [
    { name: 'Environmental Conservation', icon: '🌱', description: 'Learn sustainable practices and wildlife protection' },
    { name: 'Traditional Crafts', icon: '🎨', description: 'Master ancient Himachali art and craft techniques' },
    { name: 'Organic Farming', icon: '🌾', description: 'Understand permaculture and sustainable agriculture' },
    { name: 'Community Development', icon: '🏘️', description: 'Experience grassroots social impact work' },
    { name: 'Cultural Exchange', icon: '🤝', description: 'Immerse in local traditions and customs' },
    { name: 'Language Skills', icon: '💬', description: 'Learn Hindi and local Himachali dialects' }
  ];
}