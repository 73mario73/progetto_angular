import { Component, inject, signal, WritableSignal } from '@angular/core';
import { PokedexApi } from './pokedex-api';
import { Subscription } from 'rxjs';
import { Pokemon, PokemonListResponse } from '../models/Pokemon';

@Component({
  selector: 'app-pokedex',
  imports: [],
  templateUrl: './pokedex.html',
  styleUrl: './pokedex.css',
})
export class Pokedex {
  private api: PokedexApi = inject(PokedexApi);
  private subs: Subscription = new Subscription();
  pokemonList: WritableSignal<Pokemon[]> = signal([]);

  constructor() {
    this.getPokemonList();
  }

  getPokemonList(): void {
    this.subs.add(
      this.api.getPokemonList().subscribe({
        next: (response: PokemonListResponse): void => {
          this.pokemonList.set(response.results);
          console.log(this.pokemonList);
        },
        error: (e: any): never => {
          throw Error(`Can't access API ${e}`);
        },
      }),
    );
  }
}
