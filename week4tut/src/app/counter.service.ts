import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CounterService {
  private count = 0;

  incrementCounter(): number {
    this.count++;
    return this.count;
  }
}
