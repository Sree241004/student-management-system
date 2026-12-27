import { Injectable, signal } from '@angular/core';

export interface Notification {
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  readonly notification = signal<Notification | null>(null);

  private timer?: ReturnType<typeof setTimeout>;

  show(
    message: string,
    type: Notification['type'] = 'success'
  ): void {

    if (this.timer) {
      clearTimeout(this.timer);
    }

    this.notification.set({ message, type });

    this.timer = setTimeout(() => {
      this.notification.set(null);
    }, 4500);
  }

  dismiss(): void {

    if (this.timer) {
      clearTimeout(this.timer);
    }

    this.notification.set(null);
  }
}
