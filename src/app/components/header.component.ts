import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      [class]="isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex-shrink-0 cursor-pointer" (click)="scroll.emit('home')">
            <div class="flex items-center gap-3">
              <div
                class="w-14 h-14 relative bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-white/20 group hover:bg-white/20 transition-all flex items-center justify-center">
                <img src="/logo.png" alt="JINKS Logo" class="w-full h-full object-contain scale-150 filter drop-shadow-md">
              </div>
              <span class="text-2xl font-bold font-display" [class]="isScrolled ? 'text-jinksPurple' : 'text-white'">
                JINKS IT Services
              </span>
            </div>
          </div>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center gap-8">
            @for (link of [
              {name: 'Home', id: 'home', path: '/'},
              {name: 'Services', id: 'services', path: '/services'},
              {name: 'About Us', id: 'about', path: '/about'},
              {name: 'Portfolio', id: 'portfolio', path: '/portfolio'},
              {name: 'Contact', id: 'contact', path: '/contact'}
            ]; track link.name) {
            <button (click)="scroll.emit(link.id)"
              class="text-sm font-medium transition-colors hover:text-jinksGold"
              [class]="isScrolled ? 'text-gray-700' : 'text-white/90'">
              {{ link.name }}
            </button>
            }
          </nav>

          <!-- CTA Button -->
          <div class="hidden md:block">
            <button (click)="scroll.emit('contact')" class="bg-jinksGold text-white px-6 py-2.5 rounded-full font-semibold text-sm
                     hover:bg-jinksPurple transition-all duration-300 shadow-lg hover:shadow-xl
                     hover:scale-105 active:scale-95">
              Get a Quote
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button class="md:hidden p-2" (click)="toggleMenu.emit()">
            <svg class="w-6 h-6" [class]="isScrolled ? 'text-gray-700' : 'text-white'" fill="none" stroke="currentColor"
              viewBox="0 0 24 24">
              @if (isMenuOpen) {
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              } @else {
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      @if (isMenuOpen) {
      <div class="md:hidden bg-white shadow-xl animate-fade-in-up">
        <div class="px-4 py-6 space-y-4">
          @for (link of ['Home', 'Services', 'About Us', 'Portfolio', 'Contact']; track link) {
          <button (click)="scroll.emit(link.toLowerCase())"
            class="block w-full text-left text-gray-700 font-medium py-2 hover:text-jinksGold transition-colors">
            {{ link }}
          </button>
          }
          <button (click)="scroll.emit('contact')" class="w-full bg-jinksGold text-white px-6 py-3 rounded-full font-semibold text-center
                     hover:bg-jinksPurple transition-all">
            Get a Quote
          </button>
        </div>
      </div>
      }
    </header>
  `
})
export class HeaderComponent {
  @Input() isScrolled = false;
  @Input() isMenuOpen = false;
  @Output() toggleMenu = new EventEmitter<void>();
  @Output() scroll = new EventEmitter<string>();
}
