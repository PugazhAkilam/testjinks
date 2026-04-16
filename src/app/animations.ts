import {
  trigger,
  transition,
  style,
  animate,
  state
} from '@angular/animations';

/**
 * Premium "Framer-Style" Animations for Angular
 * Uses advanced cubic-bezier for a physical, springy feel.
 */

const SPRING_CURVE = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

// Trigger applied to EACH card for maximum control
export const cardReveal = trigger('cardReveal', [
  state('hidden', style({ 
    opacity: 0, 
    transform: 'translateX(-60px) scale(0.9) rotate(-2deg)' 
  })),
  state('visible', style({ 
    opacity: 1, 
    transform: 'translateX(0) scale(1) rotate(0)' 
  })),
  transition('hidden => visible', [
    animate(`{{duration}}ms {{delay}}ms ${SPRING_CURVE}`)
  ], { params: { duration: 800, delay: 0 } })
]);

// Fade Up for section headers and other blocks
export const fadeUp = trigger('fadeUp', [
  state('hidden', style({ opacity: 0, transform: 'translateY(40px)' })),
  state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
  transition('hidden => visible', animate(`700ms ${SPRING_CURVE}`))
]);

// Fade In for backgrounds and subtle elements
export const fadeIn = trigger('fadeIn', [
  state('hidden', style({ opacity: 0 })),
  state('visible', style({ opacity: 1 })),
  transition('hidden => visible', animate('1000ms ease-out'))
]);

// Slide in from Right for contact form
export const slideInRight = trigger('slideInRight', [
  state('hidden', style({ opacity: 0, transform: 'translateX(100px)' })),
  state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
  transition('hidden => visible', animate(`800ms ${SPRING_CURVE}`))
]);

// Slide in from Left for contact info
export const slideInLeft = trigger('slideInLeft', [
  state('hidden', style({ opacity: 0, transform: 'translateX(-100px)' })),
  state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
  transition('hidden => visible', animate(`800ms ${SPRING_CURVE}`))
]);
