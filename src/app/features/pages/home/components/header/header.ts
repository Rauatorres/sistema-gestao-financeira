import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { fromEvent, map } from 'rxjs';
import { Navbar } from '../navbar/navbar';
import { Viewport } from '../../../../../core/viewport/viewport';
import { Auth } from '../../../../../core/api/auth';

@Component({
  imports: [MatIconModule, Navbar],
  selector: 'header[app-header]',
  styleUrl: './header.css',
  templateUrl: './header.html',
  host: {
    '[class]': "'color-scheme-menu'",
  },
})
export class Header {
  viewport = inject(Viewport);
  auth = inject(Auth);

  get isViewportWidthLarge() {
    return computed(() => this.viewport.width() >= 1025);
  }

  logout() {
    this.auth.logout();
  }
}
