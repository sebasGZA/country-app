import { Component, effect, input, output, signal } from '@angular/core';

@Component({
  selector: 'country-input-search',
  imports: [],
  templateUrl: './input-search.component.html',
})
export class InputSearchComponent {
  placeholder = input<string>('Search')
  value = output<string>()

  inputValue = signal<string>('')
  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();
    const timeout = setTimeout(() => {
      this.value.emit(value)
    }, 500);

    onCleanup(() => {
      clearTimeout(timeout);
    })
  })
}
