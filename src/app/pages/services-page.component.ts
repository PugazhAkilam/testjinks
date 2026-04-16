import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicesComponent } from '../components/services.component';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [CommonModule, ServicesComponent],
  template: `
    <div class="pt-16">
      <app-services [services]="dataService.services()"></app-services>
    </div>
  `
})
export class ServicesPageComponent {
  dataService = inject(DataService);
}
