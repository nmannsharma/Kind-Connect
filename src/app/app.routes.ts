import { provideRouter, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { MeetupsComponent } from './pages/meetups/meetups';
import { TravelLearnComponent } from './pages/travel-learn/travel-learn';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'meetups', component: MeetupsComponent },
  { path: 'travel-learn', component: TravelLearnComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' } 
];

export const appRouting = provideRouter(routes);
