import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, delay, map, of, tap, throwError } from 'rxjs';

import { environment } from '../../../environments/environment';
import { RESCountryResponse } from '../interfaces/country-response.interface';
import { CountryMapper } from '../mappers/country.mapper';
import { Country } from '../interfaces/country.interface';

@Injectable({ providedIn: 'root' })
export class CountryService {
    private http = inject(HttpClient)
    private queryCapitalCache = new Map<string, Country[]>();
    private queryCountryCache = new Map<string, Country[]>();
    private queryRegionCache = new Map<string, Country[]>();

    searchByCapital(query: string) {
        query = query.toLowerCase()
        if (this.queryCapitalCache.has(query)) {
            return of(this.queryCapitalCache.get(query));
        }
        return this.http.get<RESCountryResponse>(`${environment.apiCountryUrl}/capitals`, {
            headers: {
                Authorization: `Bearer ${environment.apiKeyCountry}`
            },
            params: {
                q: query,
            }
        }).pipe(
            map(resp => CountryMapper.resCountryResponseToCountryArray(resp)),
            tap(countries => this.queryCapitalCache.set(query, countries)),
            delay(3000),
            catchError((err) => {
                console.log(err)
                return throwError(() => new Error(`${query} not found`))
            })
        )
    }

    searchByCountry(query: string) {
        query = query.toLowerCase()
        if (this.queryCountryCache.has(query)) {
            return of(this.queryCountryCache.get(query));
        }
        return this.http.get<RESCountryResponse>(`${environment.apiCountryUrl}/names.common`, {
            headers: {
                Authorization: `Bearer ${environment.apiKeyCountry}`
            },
            params: {
                q: query,
            }
        }).pipe(
            map(resp => CountryMapper.resCountryResponseToCountryArray(resp)),
            tap(countries => this.queryCountryCache.set(query, countries)),
            delay(3000),
            catchError((err) => {
                console.log(err)
                return throwError(() => new Error(`${query} not found`))
            })
        )
    }

    searchByRegion(region: string) {
        if (this.queryRegionCache.has(region)) {
            return of(this.queryRegionCache.get(region));
        }
        return this.http.get<RESCountryResponse>(`${environment.apiCountryUrl}/region`, {
            headers: {
                Authorization: `Bearer ${environment.apiKeyCountry}`
            },
            params: {
                q: region,
            }
        }).pipe(
            map(resp => CountryMapper.resCountryResponseToCountryArray(resp)),
            tap(countries => this.queryRegionCache.set(region, countries)),
            delay(3000),
            catchError((err) => {
                console.log(err)
                return throwError(() => new Error(`${region} not found`))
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