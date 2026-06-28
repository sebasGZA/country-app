import { Component, input, output } from '@angular/core';

@Component({
  selector: 'country-input-search',
  imports: [],
  templateUrl: './input-search.component.html',
})
export class InputSearchComponent {
  placeholder = input<string>('Search')
  value = output<string>()
}
