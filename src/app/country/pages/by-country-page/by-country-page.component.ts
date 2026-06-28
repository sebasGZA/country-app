import { Component } from '@angular/core';
import { InputSearchComponent } from "../../components/input-search/input-search.component";
import { CountryListComponent } from '../../components/country-list/country-list.component';

@Component({
  selector: 'by-country.component',
  imports: [InputSearchComponent, CountryListComponent],
  templateUrl: './by-country-page.component.html',
})
export class ByCountryPageComponent {}
