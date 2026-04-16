import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioComponent } from '../components/portfolio.component';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-portfolio-page',
  standalone: true,
  imports: [CommonModule, PortfolioComponent],
  template: `
    <div class="pt-16">
      <app-portfolio [portfolioItems]="dataService.portfolioItems()"></app-portfolio>
    </div>
  `
})
export class PortfolioPageComponent {
  dataService = inject(DataService);
}
