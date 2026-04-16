import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutComponent } from '../components/about.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule, AboutComponent],
  template: `
    <div class="pt-16"> <!-- Spacing for fixed navbar -->
      <app-about></app-about>
    </div>
  `
})
export class AboutPageComponent { }
