import { Component, computed, effect, Signal, signal, WritableSignal } from '@angular/core';

const COUNT: WritableSignal<number> = signal(0);

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  constructor() {
    effect(() => {
      console.log(`New value of count is: ${COUNT()}`)
    });
  }

  countValue(): number{
    return COUNT();
  }

  increment(): void{
    COUNT.update((n: number) => n + 1)
  }

  reset(): void {
    COUNT.set(0);
  }
}
