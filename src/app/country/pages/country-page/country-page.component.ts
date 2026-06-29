import { rxResource } from '@angular/core/rxjs-interop';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { CountryService } from './../../services/country.service';

@Component({
  selector: 'country-page',
  imports: [RouterLink],
  templateUrl: './country-page.component.html',
})
export class CountryPageComponent {
  countryService = inject(CountryService)
  countryCode = inject(ActivatedRoute).snapshot.params['code']

  countryResource = rxResource({
    params: () => ({ code: this.countryCode() }),
    stream: ({ params }) => {
      return this.countryService.searchByAlphaCode(params.code)
    }
  })
}
