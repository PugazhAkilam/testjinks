import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cardReveal, fadeUp } from '../animations';
import { Testimonial } from '../services/data.service';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  animations: [cardReveal, fadeUp],
  template: `
    <section class="py-24 bg-gradient-to-br from-jinksPurple via-jinksViolet to-jinksMidnight overflow-hidden"
             appScrollReveal (intersect)="isVisible.set(true)">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16" [@fadeUp]="isVisible() ? 'visible' : 'hidden'">
          <span class="inline-block bg-white/10 text-white px-6 py-2 rounded-full text-sm font-bold mb-4 border border-white/20">
            Real Feedback
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            What Our <span class="text-jinksGold">Clients Say</span>
          </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          @for (testimonial of testimonials; track testimonial.name; let i = $index) {
          <div class="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 
                     hover:border-jinksGold/40 transition-all duration-500 group"
               [@cardReveal]="{ value: isVisible() ? 'visible' : 'hidden', params: { delay: i * 150 } }">
            <div class="flex gap-1 mb-6">
              @for (star of [1,2,3,4,5]; track star) {
              <svg class="w-5 h-5 text-jinksGold fill-current" viewBox="0 0 20 20">
                <path
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              }
            </div>
            <p class="text-white/80 mb-8 italic text-lg leading-relaxed">"{{ testimonial.text }}"</p>
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 bg-gradient-to-br from-jinksGold/20 to-jinksPurple/20 rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                <span class="text-white font-bold text-xl">{{ testimonial.name.charAt(0) }}</span>
              </div>
              <div>
                <div class="text-white font-bold text-lg">{{ testimonial.name }}</div>
                <div class="text-jinksGold/80 text-sm font-medium uppercase tracking-wider">{{ testimonial.role }}</div>
              </div>
            </div>
          </div>
          }
        </div>
      </div>
    </section>
  `
})
export class TestimonialsComponent {
  @Input() testimonials: Testimonial[] = [];
  isVisible = signal(false);
}
