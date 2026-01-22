import { Component, computed, signal } from '@angular/core';
import { interval, take } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  standalone: true,
  selector: 'app-couter',
  imports: [],
  templateUrl: './couter.html',
  styleUrl: './couter.css',
})
export class Couter {
  couterValue = signal(0);
  keyword = signal('');
  inputA = signal(0);
  inputB = signal(0);

  onInputA(event: Event) {
    const value = Number((event.target as HTMLInputElement).value);
    this.inputA.set(value);
  }

  onInputB(event: Event) {
    const value = Number((event.target as HTMLInputElement).value);
    this.inputB.set(value);
  }

  sum = computed(() => this.inputA() + this.inputB());

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.keyword.set(value);
  }

  // --------------------
  timeValue = toSignal(interval(1000).pipe(take(10)), { initialValue: 0 });

  doubleCount$ = computed(() => this.couterValue() * 2);
  increment() {
    this.couterValue.update((val) => val + 1);
  }

  decrement() {
    this.couterValue.update((val) => val - 1);
  }

  reset() {
    this.couterValue.set(0);
  }

  double() {
    this.couterValue.update((val) => val * 2);
  }
}
