import { DestroyRef, Service } from '@angular/core';
import { Subscription } from 'rxjs';

@Service()
export class Unsubscriber {
  config(destroyRef: DestroyRef, subscription: Subscription) {
    destroyRef.onDestroy(() => subscription.unsubscribe);
  }
}
