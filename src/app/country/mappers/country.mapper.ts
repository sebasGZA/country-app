import { RESCountry, RESCountryResponse } from "../interfaces/country-response.interface";
import { Country } from "../interfaces/country.interface";

export class CountryMapper {
    static resCountryToCountry(resCountry: RESCountry): Country {
        return {
            code: resCountry.codes.alpha_2,
            name: resCountry.names.common,
            capital: resCountry.capitals[0]?.name ?? 'N/A',
            flag: resCountry.flag.emoji,
            svg: resCountry.flag.url_svg,
            population: resCountry.population,
            currency: resCountry.currencies[0].name,
            currencySymbol: resCountry.currencies[0].symbol,
            region: resCountry.region,
            subRegion: resCountry.subregion ?? 'N/A',
        }
    }

    static resCountryResponseToCountryArray({ data: { objects } }: RESCountryResponse){
        return objects.map(this.resCountryToCountry)
    }
}