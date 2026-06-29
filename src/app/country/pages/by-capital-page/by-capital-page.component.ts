import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';

import { InputSearchComponent } from "../../components/input-search/input-search.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital-page',
  templateUrl: './by-capital-page.component.html',
  imports: [InputSearchComponent, CountryListComponent],
})
export class ByCapitalPageComponent {

  countryService = inject(CountryService)

  // countryResources = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async ({ params }) => {
  //     if (!params.query) return []
  //     return await firstValueFrom(
  //       this.countryService.searchByCapital(params.query)
  //     )
  //   }
  // })

  activatedRoute = inject(ActivatedRoute)
  router = inject(Router)

  queryParam = this.activatedRoute.snapshot.queryParams['query'] ?? '';
  query = signal(this.queryParam);

  countryResources = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (!params.query) return of([])

      this.router.navigateByUrl(`/country/by-capital?query=${params.query}`)
      return this.countryService.searchByCapital(params.query)
    }
  })

  // isLoading = signal(false)
  // hasError = signal<string | null>(null)
  // countries = signal<Country[]>([])

  // onSearch(value: string) {
  //   if (this.isLoading()) return

  //   if (value && value != '') {
  //     this.isLoading.set(true)
  //     this.hasError.set(null)
  //     this.countryService.searchByCapital(value)
  //       .subscribe({
  //         error: (err) => {
  //           this.hasError.set(err)
  //           this.isLoading.set(false)
  //         },
  //         next:(data) => {
  //           this.isLoading.set(false)
  //           this.hasError.set(null)
  //           this.countries.set(data)
  //         },
  //       })
  //   }
  // }
}
