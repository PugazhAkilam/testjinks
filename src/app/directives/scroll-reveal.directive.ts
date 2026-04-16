import { Directive, ElementRef, EventEmitter, OnInit, Output, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  @Output() intersect = new EventEmitter<boolean>();
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.intersect.emit(true);
          // Once it has revealed, we can stop observing if we only want it to happen once
          this.observer?.unobserve(this.el.nativeElement);
        }
      });
    }, {
      threshold: 0.15 // Trigger when 15% of the element is visible
    });

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
