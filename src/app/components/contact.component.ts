import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';
import { slideInLeft, slideInRight, fadeUp } from '../animations';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  animations: [slideInLeft, slideInRight, fadeUp],
  template: `
    <section id="contact" class="py-24 bg-gray-50 overflow-hidden" 
             appScrollReveal (intersect)="isVisible.set(true)">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-20">
          <!-- Left - Contact Info -->
          <div [@slideInLeft]="isVisible() ? 'visible' : 'hidden'">
            <span class="inline-block bg-jinksGold/10 text-jinksGold px-6 py-2 rounded-full text-sm font-bold mb-6 border border-jinksGold/20">
              Get In Touch
            </span>
            <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-8 tracking-tight">
              Let's Build Something <span class="gradient-text">Amazing</span> Together
            </h2>
            <p class="text-xl text-gray-600 mb-10 leading-relaxed">
              Ready to transform your business? Contact us today for a free consultation and let's discuss your project.
            </p>

            <!-- Contact Details -->
            <div class="space-y-8">
              <div class="flex items-center gap-5 group">
                <div class="w-14 h-14 bg-white shadow-md rounded-2xl flex items-center justify-center group-hover:bg-jinksPurple transition-colors duration-500">
                  <svg class="w-7 h-7 text-jinksPurple group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div class="text-gray-500 text-sm font-medium uppercase tracking-wider">Email Us</div>
                  <div class="text-gray-900 font-bold text-lg">jinkstechnology27&#64;gmail.com</div>
                </div>
              </div>

              <div class="flex items-center gap-5 group">
                <div class="w-14 h-14 bg-white shadow-md rounded-2xl flex items-center justify-center group-hover:bg-jinksPurple transition-colors duration-500">
                  <svg class="w-7 h-7 text-jinksPurple group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div class="text-gray-500 text-sm font-medium uppercase tracking-wider">Call Directly</div>
                  <div class="text-gray-900 font-bold text-lg">+91 90257 02729</div>
                  <div class="text-gray-400 text-xs">+91 97861 72510</div>
                </div>
              </div>

              <div class="flex items-center gap-5 group">
                <div class="w-14 h-14 bg-white shadow-md rounded-2xl flex items-center justify-center group-hover:bg-jinksPurple transition-colors duration-500">
                  <svg class="w-7 h-7 text-jinksPurple group-hover:text-white transition-colors duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div class="text-gray-500 text-sm font-medium uppercase tracking-wider">Our Headquarters</div>
                  <div class="text-gray-900 font-bold text-lg">Periyasamy Tower, Trichy</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right - Contact Form -->
          <div class="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] p-10"
               [@slideInRight]="isVisible() ? 'visible' : 'hidden'">
            <form class="space-y-6">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-gray-700 font-bold text-sm mb-2">First Name</label>
                  <input type="text" class="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-jinksPurple 
                           focus:ring-2 focus:ring-jinksPurple/10 outline-none transition-all" placeholder="Ajinkya" />
                </div>
                <div>
                  <label class="block text-gray-700 font-bold text-sm mb-2">Last Name</label>
                  <input type="text" class="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-jinksPurple 
                           focus:ring-2 focus:ring-jinksPurple/10 outline-none transition-all" placeholder="Rahane" />
                </div>
              </div>

              <div>
                <label class="block text-gray-700 font-bold text-sm mb-2">Work Email</label>
                <input type="email" class="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-jinksPurple 
                         focus:ring-2 focus:ring-jinksPurple/10 outline-none transition-all"
                  placeholder="jinx@example.com" />
              </div>

              <div>
                <label class="block text-gray-700 font-bold text-sm mb-2">Service Interest</label>
                <select class="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-jinksPurple 
                              focus:ring-2 focus:ring-jinksPurple/10 outline-none transition-all appearance-none cursor-pointer">
                  <option>Select a service</option>
                  <option>Software Development</option>
                  <option>Cloud Solutions</option>
                  <option>AI Business Solutions</option>
                  <option>Ads Management</option>
                  <option>Web Development</option>
                  <option>App Development</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label class="block text-gray-700 font-bold text-sm mb-2">How can we help?</label>
                <textarea rows="4" class="w-full px-5 py-4 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-jinksPurple 
                         focus:ring-2 focus:ring-jinksPurple/10 outline-none transition-all resize-none"
                  placeholder="Tell us about your digital vision..."></textarea>
              </div>

              <button type="submit" class="w-full bg-jinksGold text-white py-5 rounded-xl font-bold text-lg
                       hover:bg-jinksPurple transition-all duration-500 shadow-xl hover:shadow-2xl
                       hover:-translate-y-1 active:scale-95">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ContactComponent {
  isVisible = signal(false);
}
