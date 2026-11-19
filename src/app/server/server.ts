import { Component } from '@angular/core';

@Component({
  selector: 'app-server',
  imports: [],
  templateUrl: './server.html',
  styleUrl: './server.css',
})
export class Server {
  serverId: number = 3;
  serverStatus: string = "online";
  serverCreationStatus: string = "No server created";

  // abilità o disabilità il pulsante per nuovi server
  allowNewServer: boolean = true;

  intervalHandler!: ReturnType<typeof setInterval>;

  // Non funzionante al momento perchè non re-renderizza il componente
  // on change del valore.
  // Ogni 2 secondi inverte il valore di allowNewServer, abilitando
  // o disabilitando il bottone in maniera adeguata.
  /* ngOnInit(): void {
    this.intervalHandler = setInterval(() => {
      this.allowNewServer = !this.allowNewServer;
    }, 2000)
  } */

  onServerCreation(): void {
    this.serverCreationStatus = "Server Created!";
    this.allowNewServer = false;
  }

  getServerStatus(): string {
    return this.serverStatus;
  }
}
