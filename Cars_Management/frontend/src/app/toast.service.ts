import { Injectable } from '@angular/core';

export interface Toast {
  id: number;
  type: 'success' | 'danger';
  title: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  toasts: Toast[] = [];
  private nextId = 1;

  success(title: string, message: string) {
    this.show('success', title, message);
  }

  error(title: string, message: string) {
    this.show('danger', title, message);
  }

  dismiss(id: number) {
    this.toasts = this.toasts.filter((t) => t.id !== id);
  }

  private show(type: 'success' | 'danger', title: string, message: string, durationMs = 3500) {
    const id = this.nextId++;
    this.toasts.push({ id, type, title, message });
    setTimeout(() => this.dismiss(id), durationMs);
  }
}
