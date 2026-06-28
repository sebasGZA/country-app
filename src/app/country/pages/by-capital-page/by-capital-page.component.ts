import { Component, inject, signal } from '@angular/core';

import { InputSearchComponent } from "../../components/input-search/input-search.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';

@Component({
  selector: 'app-by-capital-page',
  templateUrl: './by-capital-page.component.html',
  imports: [InputSearchComponent, CountryListComponent],
})
export class ByCapitalPageComponent {

  countryService = inject(CountryService)
  isLoading = signal(false)
  hasError = signal<string | null>(null)
  countries = signal<Country[]>([])

  onSearch(value: string) {
    if (this.isLoading()) return

    if (value && value != '') {
      this.isLoading.set(true)
      this.hasError.set(null)
      this.countryService.searchByCapital(value)
        .subscribe({
          error: (err) => {
            this.hasError.set(err)
            this.isLoading.set(false)
          },
          next:(data) => {
            this.isLoading.set(false)
            this.hasError.set(null)
            this.countries.set(data)
          },
        })
    }
  }
}
