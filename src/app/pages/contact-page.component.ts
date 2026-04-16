import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactComponent } from '../components/contact.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, ContactComponent],
  template: `
    <div class="pt-16">
      <app-contact></app-contact>
    </div>
  `
})
export class ContactPageComponent { }
