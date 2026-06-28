import { Component } from '@angular/core';
import { InputSearchComponent } from "../../components/input-search/input-search.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";

@Component({
  selector: 'app-by-capital-page',
  templateUrl: './by-capital-page.component.html',
  imports: [InputSearchComponent, CountryListComponent],
})
export class ByCapitalPageComponent {
  
  onSearch(value: string){
    console.log({value})
  }
}
