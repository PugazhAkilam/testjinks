import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cardReveal, fadeUp } from '../animations';
import { PortfolioItem } from '../services/data.service';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  animations: [cardReveal, fadeUp],
  template: `
    <section id="portfolio" class="py-24 bg-white relative overflow-hidden"
             appScrollReveal (intersect)="isVisible.set(true)">
      <!-- Decorative element -->
      <div class="absolute top-1/2 left-0 w-64 h-64 bg-jinksGold/5 rounded-full blur-3xl -translate-x-1/2"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <!-- Section Header -->
        <div class="text-center mb-20" [@fadeUp]="isVisible() ? 'visible' : 'hidden'">
          <span class="inline-block bg-jinksGold/10 text-jinksGold px-6 py-2 rounded-full text-sm font-bold mb-4 border border-jinksGold/20">
            Our Success Stories
          </span>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Featured <span class="gradient-text">Projects</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of successful projects that showcase our expertise and commitment to excellence.
          </p>
        </div>

        <!-- Portfolio Grid -->
        <div class="grid md:grid-cols-2 gap-10">
          @for (item of portfolioItems; track item.title; let i = $index) {
          <div class="group relative rounded-3xl overflow-hidden shadow-[0_15px_50px_-15px_rgba(0,0,0,0.1)] 
                     hover:shadow-[0_25px_60px_-12px_rgba(0,0,0,0.15)] 
                     transition-all duration-500 cursor-pointer"
               [@cardReveal]="{ value: isVisible() ? 'visible' : 'hidden', params: { delay: i * 200 } }">
            <img [src]="item.image" [alt]="item.title"
              class="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-jinksMidnight via-jinksMidnight/40 to-transparent 
                          opacity-70 group-hover:opacity-100 transition-opacity duration-500">
              <div class="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span class="inline-block bg-jinksGold text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 shadow-lg">
                  {{ item.category }}
                </span>
                <h3 class="text-3xl font-bold text-white mb-3">{{ item.title }}</h3>
                <div class="flex items-center text-white/90 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span>View Project Case Study</span>
                  <svg class="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          }
        </div>

        <!-- View More Button -->
        <div class="text-center mt-16">
          <button class="group bg-transparent border-2 border-jinksPurple text-jinksPurple px-10 py-4 rounded-full font-bold text-lg
                         hover:bg-jinksPurple hover:text-white transition-all duration-500 hover:shadow-xl hover:scale-105 active:scale-95">
            Explore All Projects
            <span class="inline-block transform group-hover:translate-x-1 transition-transform ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  `
})
export class PortfolioComponent {
  @Input() portfolioItems: PortfolioItem[] = [];
  isVisible = signal(false);
}
