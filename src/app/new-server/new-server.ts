import { Component, computed, EventEmitter, Output, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServerObj } from '../models/ServerObj';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-new-server',
  imports: [FormsModule, NgStyle],
  templateUrl: './new-server.html',
  styleUrl: './new-server.css',
})
export class NewServer {
  serverName: WritableSignal<string> = signal("");
  nameOver3: Signal<boolean> = computed(() => this.serverName().length >= 3 );
  nameAlphaNum: Signal<boolean> = computed(() => /^[a-zA-Z0-9]+$/.test(this.serverName()) );
  @Output() addServer = new EventEmitter<ServerObj>();

  onServerCreation(): void {
    if (this.nameOver3() && this.nameAlphaNum()) {
      this.addServer.emit({id: Math.random(), name: this.serverName(), isActive: false})
      this.serverName.set("");
    }
  }
}
