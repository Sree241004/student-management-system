import { Component, inject } from '@angular/core';

import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { NotificationService } from './services/notification';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  readonly title = 'EduSphere';

  readonly notifications = inject(NotificationService);

  readonly currentYear = new Date().getFullYear();

  menuOpen = false;

  closeMenu(): void {
    this.menuOpen = false;
  }
}
