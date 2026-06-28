import { Component } from '@angular/core';
import { CountryListComponent } from "../../components/country-list/country-list.component";

@Component({
  selector: 'by-state.component',
  imports: [CountryListComponent],
  templateUrl: './by-state-page.component.html',
})
export class ByStatePageComponent {}
