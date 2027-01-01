import { Component, inject, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLinkActive } from '@angular/router';

@Component({
  imports: [MatIcon],
  selector: 'a[app-navlink]',
  styleUrl: './navlink.css',
  templateUrl: './navlink.html',
  host: {
    '[class.normal-button]': 'rla?.isActive',
    '[class.secondary-button]': '!rla?.isActive',
  },
})
export class Navlink {
  protected rla = inject(RouterLinkActive, { optional: true });

  name = input.required<string>();
  icon = input.required<string>();
}
