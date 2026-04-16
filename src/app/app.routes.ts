import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { AboutPageComponent } from './pages/about-page.component';
import { ServicesPageComponent } from './pages/services-page.component';
import { PortfolioPageComponent } from './pages/portfolio-page.component';
import { ContactPageComponent } from './pages/contact-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutPageComponent },
  { path: 'services', component: ServicesPageComponent },
  { path: 'portfolio', component: PortfolioPageComponent },
  { path: 'contact', component: ContactPageComponent },
  { path: '**', redirectTo: '' }
];
