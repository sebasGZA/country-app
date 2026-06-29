import { Component, inject, linkedSignal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';

import { CountryService } from '../../services/country.service';
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { Region } from '../../types/region.type';

function validateQueryParam(queryParam: string): Region {
  const validRegion: Record<string, Region> = {
    'africa': 'Africa',
    'americas': 'Americas',
    'asia': 'Asia',
    'europe': 'Europe',
    'oceania': 'Oceania',
    'antartics': 'Antartics'
  }

  return validRegion[queryParam] ?? 'Americas'
}

@Component({
  selector: 'by-region-page',
  imports: [CountryListComponent],
  templateUrl: './by-region-page.component.html',
})
export class ByRegionPageComponent {
  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antartics',
  ]

  countryService = inject(CountryService)

  activatedRoute = inject(ActivatedRoute)
  router = inject(Router)
  queryParam = this.activatedRoute.snapshot.queryParams['region'];

  selectedRegion = linkedSignal<Region>(() => validateQueryParam(this.queryParam))

  countryResources = rxResource({
    params: () => ({ region: this.selectedRegion() }),
    stream: ({ params }) => {
      if (!params.region) return of([])

      this.router.navigateByUrl(`/country/by-region?region=${params.region}`)
      return this.countryService.searchByRegion(params.region)
    }
  })

}
