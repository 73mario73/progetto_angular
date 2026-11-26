import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServerItem } from '../server-item/server-item';
import { ServerObj } from '../models/ServerObj';
import { NewServer } from '../new-server/new-server';

@Component({
  selector: 'app-server',
  imports: [FormsModule, ServerItem, NewServer],
  templateUrl: './server.html',
  styleUrl: './server.css',
})
export class Server {
  servers: ServerObj[] = [];
  newServerName: string = '';

  onServerCreation(newServer: ServerObj): void {
    this.servers.push(newServer);
  }

  toggleMonitoring(i: number): void {
    this.servers[i].isActive = !this.servers[i].isActive;
  }
}

/* 
export class Server {
  serverId: number = 3;
  serverStatus: string = "online";
  serverCreationStatus: string = "No server created";
  serverName: string = "";

  // abilità o disabilità il pulsante per nuovi server
  allowNewServer: boolean = true;

  intervalHandler!: ReturnType<typeof setInterval>;

  onServerCreation(): void {
    this.serverCreationStatus = "Server Created!";
    this.allowNewServer = false;
  }

  getServerStatus(): string {
    return this.serverStatus;
  } */

// Non funzionante al momento perchè non re-renderizza il componente
// on change del valore.
// Ogni 2 secondi inverte il valore di allowNewServer, abilitando
// o disabilitando il bottone in maniera adeguata.
/* ngOnInit(): void {
    setInterval(() => {
      this.allowNewServer = !this.allowNewServer;
    }, 2000)
  } 
}
*/

