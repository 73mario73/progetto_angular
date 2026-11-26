import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PokemonListResponse } from '../models/Pokemon';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PokedexApi {
  private http: HttpClient = inject(HttpClient)
  private URL: string = "https://pokeapi.co/api/v2/pokemon/" 

  getPokemonList(): Observable<PokemonListResponse> {
    return this.http.get<PokemonListResponse>(this.URL);
  }
}

