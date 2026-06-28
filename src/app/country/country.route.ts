import { Routes } from "@angular/router";
import { CountryLayoutComponent } from "./layouts/country-layout.component";
import { ByCapitalPageComponent } from "./pages/by-capital-page/by-capital-page.component";
import { ByCountryPageComponent } from "./pages/by-country-page/by-country-page.component";
import { ByStatePageComponent } from "./pages/by-state-page/by-state-page.component";
import { CountryPageComponent } from "./pages/country-page/country-page.component";

export const countryRoute: Routes = [
    {
        path: '',
        component: CountryLayoutComponent,
        children: [
            {
                path: 'by-capital',
                component: ByCapitalPageComponent,
            },
            {
                path: 'by-country',
                component: ByCountryPageComponent,
            },
            {
                path: 'by-state',
                component: ByStatePageComponent,
            },
            {
                path:'by/:country',
                component: CountryPageComponent,
            },
            {
                path: '**',
                redirectTo: 'by-capital',
            }
        ],
    }
]

export default countryRoute;