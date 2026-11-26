import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Server } from "./server/server"
import { Counter } from './counter/counter';
import { Pokedex } from './pokedex/pokedex';

@Component({
  selector: 'app-root',
  imports: [/* Server, Counter,  */Pokedex],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('progetto_angular_01');
}
