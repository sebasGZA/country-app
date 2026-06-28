import { Routes } from "@angular/router";
import { CountryLayoutComponent } from "./layouts/country-layout.component";
import { ByCapitalPageComponent } from "./pages/by-capital-page/by-capital-page.component";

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
                path: '**',
                redirectTo: 'by-capital',
            }
        ],
    }
]

export default countryRoute;