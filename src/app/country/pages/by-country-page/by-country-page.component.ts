import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

import { CountryService } from '../../services/country.service';
import { InputSearchComponent } from "../../components/input-search/input-search.component";
import { CountryListComponent } from '../../components/country-list/country-list.component';

@Component({
  selector: 'by-country-page',
  imports: [InputSearchComponent, CountryListComponent],
  templateUrl: './by-country-page.component.html',
})
export class ByCountryPageComponent {
  countryService = inject(CountryService)
  
  activatedRoute = inject(ActivatedRoute)
  queryParam = this.activatedRoute.snapshot.queryParams['query'] ?? '';
  query = signal(this.queryParam);
  
  router = inject(Router)

  // countryResources = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async ({ params }) => {
  //     if (!params.query) return []
  //     return await firstValueFrom(
  //       this.countryService.searchByCountry(params.query)
  //     )
  //   }
  // })
  countryResources = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([])

      this.router.navigateByUrl(`/country/by-country?query=${params.query}`)
      return this.countryService.searchByCountry(params.query)
    }
  })
}
