import { Component, computed, EventEmitter, Output, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServerObj } from '../models/ServerObj';

@Component({
  selector: 'app-new-server',
  imports: [FormsModule],
  templateUrl: './new-server.html',
  styleUrl: './new-server.css',
})
export class NewServer {
  id: number= 0;
  serverName: WritableSignal<string> = signal("");
  nameOver3: Signal<boolean> = computed(() => this.serverName().length >= 3 );
  nameAlphaNum: Signal<boolean> = computed(() => /^[a-zA-Z0-9]+$/.test(this.serverName()) );
  @Output() addServer = new EventEmitter<ServerObj>();

  onServerCreation(): void {
    if (this.nameOver3() && this.nameAlphaNum()) {
      this.addServer.emit({id: this.id, name: this.serverName(), isActive: false})
      this.serverName.set("");
      this.id += 1;
    }
  }
}
