import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-hello',
  imports: [],
  templateUrl: './hello.html',
  styleUrl: './hello.scss',
})
export class Hello {

  protected title = "Welcome to my wonderful house";

  protected isDisabled = false;
  protected count = signal(0);
  protected doubleCount = computed(() => this.count() * 2);

  private readonly countLog = effect(() => {
    console.log('Count changed:', this.count());
  });

  protected increment(): void {
    this.count.update(n => n + 1);
  }

  protected decrement(): void {
    this.count.update(n => n - 1);
  }
  protected reset(): void {
    this.count.set(0);
 }
 protected finitial_beauty(): void {

}
}
