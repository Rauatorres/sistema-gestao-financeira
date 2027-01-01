import { computed, Directive, effect, ElementRef, inject } from '@angular/core';
import { Viewport } from '../../../core/viewport/viewport';

@Directive({
  selector: 'p[appInvalidMessage]',
  host: {
    '[class]': "'danger-msg'",
  },
})
export class InvalidMessage {
  private elementRef = inject(ElementRef);
  private viewPort = inject(Viewport);

  constructor() {
    const element = this.elementRef.nativeElement;
    element.style.fontWeight = '600';
    // element.class = 'danger-msg';

    effect(() => {
      element.style.fontSize =
        this.viewPort.width() < 768 ? '0.7rem' : this.viewPort.width() >= 1024 ? '0.6rem' : '1rem';
    });
  }
}
