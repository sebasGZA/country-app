import { Component, inject, linkedSignal, signal } from '@angular/core';
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { Region } from '../../types/region.type';
import { rxResource } from '@angular/core/rxjs-interop';
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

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
  queryParam = (this.activatedRoute.snapshot.queryParams['region'] ?? '') as Region;

  selectedRegion = linkedSignal<Region>(() => this.queryParam ?? 'Americas')

  countryResources = rxResource({
    params: () => ({ region: this.selectedRegion() }),
    stream: ({ params }) => {
      if (!params.region) return of([])

      this.router.navigateByUrl(`/country/by-region?region=${params.region}`)
      return this.countryService.searchByRegion(params.region)
    }
  })

}
