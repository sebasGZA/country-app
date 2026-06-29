import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, map, throwError } from 'rxjs';

import { environment } from '../../../environments/environment';
import { RESCountryResponse } from '../interfaces/country-response.interface';
import { CountryMapper } from '../mappers/country.mapper';

@Injectable({ providedIn: 'root' })
export class CountryService {
    private http = inject(HttpClient)

    searchByCapital(query: string) {
        query = query.toLowerCase()
        return this.http.get<RESCountryResponse>(`${environment.apiCountryUrl}/capitals`, {
            headers: {
                Authorization: `Bearer ${environment.apiKeyCountry}`
            },
            params: {
                q: query,
            }
        }).pipe(
            map(resp => CountryMapper.resCountryResponseToCountryArray(resp)),
            delay(3000),
            catchError((err) => {
                console.log(err)
                return throwError(() => new Error(`${query} not found`))
            })
        )
    }

    searchByCountry(query: string) {
        query = query.toLowerCase()
        return this.http.get<RESCountryResponse>(`${environment.apiCountryUrl}/names.common`, {
            headers: {
                Authorization: `Bearer ${environment.apiKeyCountry}`
            },
            params: {
                q: query,
            }
        }).pipe(
            map(resp => CountryMapper.resCountryResponseToCountryArray(resp)),
            delay(3000),
            catchError((err) => {
                console.log(err)
                return throwError(() => new Error(`${query} not found`))
            })
        )
    }

    searchByAlphaCode(code: string) {
        return this.http.get<RESCountryResponse>(`${environment.apiCountryUrl}/codes.alpha_2`, {
            headers: {
                Authorization: `Bearer ${environment.apiKeyCountry}`
            },
            params: {
                q: code,
            }
        }).pipe(
            map(resp => CountryMapper.resCountryResponseToCountryArray(resp)),
            map(resp => resp.at(0)),
            catchError((err) => {
                console.log(err)
                return throwError(() => new Error(`${code} not found`))
            })
        )
    }
}