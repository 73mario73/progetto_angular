import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Server } from "./server/server"
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [Server, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('progetto_angular_01');
}
