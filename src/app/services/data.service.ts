import { Injectable, signal } from '@angular/core';

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  title: string;
  category: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  services = signal<Service[]>([
    {
      title: 'Software Development',
      description: 'Custom software solutions built with cutting-edge technologies to drive your business forward.',
      icon: 'code'
    },
    {
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services optimized for performance and security.',
      icon: 'cloud'
    },
    {
      title: 'Web Development',
      description: 'Modern, responsive websites and progressive web applications built for speed and performance.',
      icon: 'globe'
    },
    {
      title: 'Digital Marketing',
      description: 'Strategic marketing campaigns that drive traffic, engagement, and conversion for your brand.',
      icon: 'target'
    },
    {
      title: 'AI Business Solutions',
      description: 'Leverage the power of artificial intelligence to automate processes and unlock new business opportunities.',
      icon: 'cpu'
    },
    {
      title: 'Ads Management',
      description: 'Expert management of paid advertising campaigns across multiple platforms for maximum ROI.',
      icon: 'trending-up'
    },

    {
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
      icon: 'smartphone'
    }
  ]);

  portfolioItems = signal<PortfolioItem[]>([
    {
      title: 'Enterprise Dashboard',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
    },
    {
      title: 'FinTech Platform',
      category: 'Cloud Solutions',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
    },
    {
      title: 'Healthcare App',
      category: 'Mobile Development',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop'
    },
    {
      title: 'E-Commerce Suite',
      category: 'Software Development',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop'
    }
  ]);

  testimonials = signal<Testimonial[]>([
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart',
      text: 'Jinks transformed our digital presence. Their expertise and dedication exceeded all expectations.'
    },
    {
      name: 'Michael Chen',
      role: 'CTO, CloudVentures',
      text: 'The team at Jinks delivered a complex solution on time and within budget. Exceptional work!'
    },
    {
      name: 'Emily Davis',
      role: 'Director, InnovateLab',
      text: 'Their innovative approach and technical skills made our project a huge success. Highly recommended!'
    }
  ]);
}
