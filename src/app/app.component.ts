import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header.component';
import { FooterComponent } from './components/footer.component';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  isMenuOpen = signal(false);
  isScrolled = signal(false);
  isHomePage = signal(true);

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.isHomePage.set(event.urlAfterRedirects === '/' || event.urlAfterRedirects === '');
      this.isMenuOpen.set(false);
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
      }
    });

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled.set(window.scrollY > 50);
      });
    }
  }

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  scrollToSection(sectionId: string) {
    this.isMenuOpen.set(false);
    
    const routesMap: { [key: string]: string } = {
      'home': '/',
      'services': '/services',
      'about': '/about',
      'portfolio': '/portfolio',
      'contact': '/contact'
    };

    const targetRoute = routesMap[sectionId] || '/';
    
    if (sectionId === 'home') {
      this.router.navigate(['/']).then(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      this.router.navigate([targetRoute]);
    }
  }
}