import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { fadeUp, fadeIn, slideInRight } from '../animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  animations: [fadeUp, fadeIn, slideInRight],
  template: `
    <section id="home"
      class="min-h-screen relative overflow-hidden bg-gradient-to-br from-jinksPurple via-jinksViolet to-jinksMidnight">
      <!-- Background Pattern -->
      <div class="absolute inset-0 circuit-pattern opacity-30" @fadeIn></div>

      <!-- Floating Nodes Animation -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-20 left-10 w-4 h-4 bg-jinksGold rounded-full animate-float opacity-60"></div>
        <div class="absolute top-40 right-20 w-3 h-3 bg-white rounded-full animate-float opacity-40"
          style="animation-delay: 0.5s"></div>
        <div class="absolute bottom-40 left-1/4 w-5 h-5 bg-jinksSoftGold rounded-full animate-float opacity-50"
          style="animation-delay: 1s"></div>
        <div class="absolute top-1/3 right-1/3 w-2 h-2 bg-jinksGold rounded-full animate-float opacity-70"
          style="animation-delay: 1.5s"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Left Content -->
          <div class="space-y-8" @fadeUp>
            <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <span class="w-2 h-2 bg-jinksGold rounded-full animate-pulse"></span>
              <span class="text-white/90 text-sm font-medium">Innovating Tomorrow's Technology</span>
            </div>
            <h1 class="text-5xl lg:text-6xl font-bold text-white leading-[1.2]">
              Transform Your
              <span class="inline-block bg-gradient-to-r from-[#D4AF37] to-[#F1D592] bg-clip-text text-transparent py-1.5">
                Digital Vision
              </span>
            </h1>

            <p class="text-xl text-white/80 max-w-xl">
              We craft cutting-edge software solutions that drive innovation and empower businesses to thrive in the digital
              age.
            </p>

            <div class="flex flex-wrap gap-4">
              <button (click)="scroll.emit('services')" class="bg-jinksGold text-white px-8 py-4 rounded-full font-semibold text-lg
                       hover:bg-white hover:text-jinksPurple transition-all duration-300
                       shadow-lg hover:shadow-xl hover:scale-105 active:scale-95">
                Explore Services
              </button>
              <button (click)="scroll.emit('contact')" class="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg
                       hover:border-jinksGold hover:text-jinksGold transition-all duration-300">
                Contact Us
              </button>
            </div>

            <!-- Stats -->
            <div class="flex gap-8 pt-4">
              <div @fadeIn>
                <div class="text-3xl font-bold text-jinksGold">15+</div>
                <div class="text-white/60 text-sm">Projects Completed</div>
              </div>
              <div @fadeIn>
                <div class="text-3xl font-bold text-jinksGold">10+</div>
                <div class="text-white/60 text-sm">Team Members</div>
              </div>
              <div @fadeIn>
                <div class="text-3xl font-bold text-jinksGold">98%</div>
                <div class="text-white/60 text-sm">Client Satisfaction</div>
              </div>
            </div>
          </div>

          <!-- Right Content - Logo Display -->
          <div class="relative flex justify-center lg:justify-end" @slideInRight>
            <div class="relative">
              <!-- Glow Effect -->
              <div class="absolute inset-0 bg-jinksGold/20 blur-3xl rounded-full scale-150 animate-pulse-glow"></div>

              <!-- Main Logo Display -->
              <div class="relative w-80 h-80 lg:w-96 lg:h-96">
                <svg viewBox="0 0 200 200" class="w-full h-full">
                  <defs>
                    <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style="stop-color:#4B1B7D" />
                      <stop offset="50%" style="stop-color:#7D26CD" />
                      <stop offset="100%" style="stop-color:#D4AF37" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <!-- Circuit Lines -->
                  <path d="M50 150 L100 50 L150 150" stroke="url(#heroGradient)" stroke-width="4" fill="none"
                    stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)" />

                  <!-- Inner Circuit -->
                  <path d="M70 130 L100 70 L130 130" stroke="#D4AF37" stroke-width="2" fill="none" stroke-linecap="round"
                    opacity="0.7" />

                  <!-- Nodes -->
                  <circle cx="100" cy="50" r="8" fill="#D4AF37" filter="url(#glow)">
                    <animate attributeName="r" values="8;10;8" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="50" cy="150" r="6" fill="#4B1B7D">
                    <animate attributeName="r" values="6;8;6" dur="2s" repeatCount="indefinite" begin="0.5s" />
                  </circle>
                  <circle cx="150" cy="150" r="6" fill="#4B1B7D">
                    <animate attributeName="r" values="6;8;6" dur="2s" repeatCount="indefinite" begin="1s" />
                  </circle>
                  <circle cx="100" cy="90" r="4" fill="#F1D592">
                    <animate attributeName="r" values="4;6;4" dur="1.5s" repeatCount="indefinite" begin="0.3s" />
                  </circle>

                  <!-- Connection Lines to Edge -->
                  <line x1="100" y1="50" x2="100" y2="0" stroke="#D4AF37" stroke-width="1" opacity="0.3"
                    stroke-dasharray="4 4" />
                  <line x1="50" y1="150" x2="20" y2="180" stroke="#4B1B7D" stroke-width="1" opacity="0.3"
                    stroke-dasharray="4 4" />
                  <line x1="150" y1="150" x2="180" y2="180" stroke="#4B1B7D" stroke-width="1" opacity="0.3"
                    stroke-dasharray="4 4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Wave Divider -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white" />
        </svg>
      </div>
    </section>
  `
})
export class HeroComponent {
  @Output() scroll = new EventEmitter<string>();
}
