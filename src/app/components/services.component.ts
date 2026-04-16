import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cardReveal, fadeUp } from '../animations';
import { Service } from '../services/data.service';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  animations: [cardReveal, fadeUp],
  template: `
    <section id="services" class="py-24 bg-white circuit-pattern overflow-hidden" 
             appScrollReveal (intersect)="isVisible.set(true)">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <!-- Decorative background elements -->
        <div class="absolute -top-24 -right-24 w-96 h-96 bg-jinksPurple/5 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-jinksGold/5 rounded-full blur-3xl"></div>

        <!-- Section Header -->
        <div class="text-center mb-20" [@fadeUp]="isVisible() ? 'visible' : 'hidden'">
          <span class="inline-block bg-gradient-to-r from-jinksPurple/10 to-jinksGold/10 text-jinksPurple px-6 py-2 rounded-full text-sm font-bold mb-4 border border-jinksPurple/20">
            Our Expertise
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Comprehensive <span class="gradient-text">Solutions</span> for Your Business
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From concept to deployment, we deliver end-to-end technology solutions tailored to your unique needs.
          </p>
        </div>

        <!-- Services Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (service of services; track service.title; let i = $index) {
          <div class="group bg-white rounded-3xl p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] 
                     hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.12)] 
                     transition-all duration-500 border border-gray-100/80 hover:border-jinksGold/40
                     hover:-translate-y-2 cursor-pointer"
               [@cardReveal]="{ value: isVisible() ? 'visible' : 'hidden', params: { delay: i * 150 } }">
            
            <div class="flex items-center gap-5 mb-6">
              <!-- Icon Container -->
              <div class="w-14 h-14 bg-gradient-to-br from-jinksGold/10 to-jinksPurple/10 rounded-2xl 
                            flex items-center justify-center group-hover:scale-110 transition-all duration-500
                            ring-1 ring-inset ring-gray-900/5 group-hover:ring-jinksGold/30">
                @switch (service.icon) {
                @case ('code') {
                <svg class="w-7 h-7 text-jinksPurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                }
                @case ('cloud') {
                <svg class="w-7 h-7 text-jinksPurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
                }
                @case ('globe') {
                <svg class="w-7 h-7 text-jinksPurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                }
                @case ('target') {
                <svg class="w-7 h-7 text-jinksPurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke-width="2" />
                  <circle cx="12" cy="12" r="6" stroke-width="2" />
                  <circle cx="12" cy="12" r="2" stroke-width="2" />
                </svg>
                }
                @case ('cpu') {
                <svg class="w-7 h-7 text-jinksPurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
                }
                @case ('trending-up') {
                <svg class="w-7 h-7 text-jinksPurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                }
                @case ('shield') {
                <svg class="w-7 h-7 text-jinksPurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                }
                @case ('smartphone') {
                <svg class="w-7 h-7 text-jinksPurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                }
                }
              </div>

              <h3 class="text-xl font-bold text-gray-900 group-hover:text-jinksPurple transition-colors leading-tight">
                {{ service.title }}
              </h3>
            </div>

            <p class="text-gray-600 leading-relaxed min-h-[4.5rem]">
              {{ service.description }}
            </p>

            <div class="mt-8 flex items-center text-jinksGold font-bold text-sm uppercase tracking-wider group-hover:gap-2 transition-all">
              <span class="group-hover:text-jinksPurple transition-colors">Discover Details</span>
              <svg class="w-4 h-4 transform group-hover:translate-x-1 group-hover:text-jinksPurple transition-all" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
          }
        </div>
      </div>
    </section>

  `
})
export class ServicesComponent {
  @Input() services: Service[] = [];
  isVisible = signal(false);
}
