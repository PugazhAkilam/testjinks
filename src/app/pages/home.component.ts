import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../components/hero.component';
import { ServicesComponent } from '../components/services.component';
import { AboutComponent } from '../components/about.component';
import { PortfolioComponent } from '../components/portfolio.component';
import { TestimonialsComponent } from '../components/testimonials.component';
import { ContactComponent } from '../components/contact.component';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    ServicesComponent,
    AboutComponent,
    PortfolioComponent,
    TestimonialsComponent,
    ContactComponent
  ],
  template: `
    <app-hero (scroll)="scrollToSection($event)"></app-hero>
    <app-services [services]="dataService.services()"></app-services>
    <app-about (scroll)="scrollToSection($event)"></app-about>
    <app-portfolio [portfolioItems]="dataService.portfolioItems()"></app-portfolio>
    <app-testimonials [testimonials]="dataService.testimonials()"></app-testimonials>
    <app-contact></app-contact>
  `
})
export class HomeComponent {
  dataService = inject(DataService);

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
