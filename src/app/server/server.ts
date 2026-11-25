import { NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-server',
  imports: [FormsModule, NgStyle],
  templateUrl: './server.html',
  styleUrl: './server.css',
})
export class Server {
  newServerName: string = '';
  servers: string[] = [];
  isMonitoringActive: boolean[] = [];

  onServerCreation(): void {
    this.servers.push(this.newServerName);
    this.isMonitoringActive.push(false);
    this.newServerName = '';
  }

  toggleMonitoring(i: number): void {
    this.isMonitoringActive[i] = !this.isMonitoringActive[i];
  }

  getMonitorColor(i:number): string {
    return this.isMonitoringActive[i] ? 'green' : 'red';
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
