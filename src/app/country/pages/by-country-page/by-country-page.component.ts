import { Component, inject, resource, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { InputSearchComponent } from "../../components/input-search/input-search.component";
import { CountryListComponent } from '../../components/country-list/country-list.component';
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'by-country.component',
  imports: [InputSearchComponent, CountryListComponent],
  templateUrl: './by-country-page.component.html',
})
export class ByCountryPageComponent {
  countryService = inject(CountryService)
  query = signal('')

  countryResources = resource({
    params: () => ({ query: this.query() }),
    loader: async ({ params }) => {
      if (!params.query) return []
      return await firstValueFrom(
        this.countryService.searchByCountry(params.query)
      )
    }
  })
}
