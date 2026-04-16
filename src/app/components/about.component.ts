import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';
import { fadeUp, fadeIn } from '../animations';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  animations: [fadeUp, fadeIn],
  template: `
    <section id="about" class="py-24 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden"
             appScrollReveal (intersect)="isVisible.set(true)">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div class="grid lg:grid-cols-2 gap-20 items-center">
          <!-- Left - Image -->
          <div class="relative" [@fadeUp]="isVisible() ? 'visible' : 'hidden'">
            <div class="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Team working together" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-jinksPurple/40 to-transparent"></div>
              <div class="absolute bottom-10 left-10 right-10 text-white">
                <p class="text-xl font-bold">Building the future together</p>
              </div>
            </div>

            <!-- Floating Card -->
            <div class="absolute -bottom-8 -right-8 bg-white rounded-2xl p-8 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] max-w-xs"
                 [@fadeIn]="isVisible() ? 'visible' : 'hidden'">
              <div class="flex items-center gap-5">
                <div class="w-16 h-16 bg-jinksGold/20 rounded-2xl flex items-center justify-center">
                  <svg class="w-8 h-8 text-jinksGold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div class="text-3xl font-bold text-gray-900">5+ Years</div>
                  <div class="text-gray-500 text-sm font-medium">of Excellence</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right - Content -->
          <div class="relative" [@fadeUp]="isVisible() ? 'visible' : 'hidden'">
            <span class="inline-block bg-gradient-to-r from-jinksPurple/10 to-jinksGold/10 text-jinksPurple px-6 py-2 rounded-full text-sm font-bold mb-6 border border-jinksPurple/20">
              About Jinks
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-8 tracking-tight">
              Pioneering <span class="gradient-text">Innovation</span> in Technology
            </h2>
            <p class="text-lg text-gray-600 mb-6 leading-relaxed">
              At Jinks, we believe in the power of technology to transform businesses and lives.
              Founded by industry experts, we've grown into a trusted partner for companies seeking
              digital transformation.
            </p>
            <p class="text-lg text-gray-600 mb-10 leading-relaxed">
              Our team of skilled professionals combines technical expertise with creative problem-solving
              to deliver solutions that not only meet but exceed expectations.
            </p>

            <!-- Features -->
            <div class="grid sm:grid-cols-2 gap-4 mb-10">
              @for (feature of ['Innovation-Driven Solutions', 'Client-Centric Approach', 'Cutting-Edge Technology', 'Expert Support']; track
              feature) {
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-jinksGold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-jinksGold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span class="text-gray-700 font-bold text-sm">{{ feature }}</span>
              </div>
              }
            </div>

            <button (click)="scroll.emit('contact')" class="group bg-jinksPurple text-white px-10 py-4 rounded-full font-bold text-lg
                     hover:bg-jinksViolet transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95">
              Work With Us
              <span class="inline-block transform group-hover:translate-x-1 transition-transform ml-2">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {
  @Output() scroll = new EventEmitter<string>();
  isVisible = signal(false);
}
