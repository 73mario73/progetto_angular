import { NgStyle } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ServerObj } from '../models/ServerObj';

@Component({
  selector: 'app-server-item',
  imports: [NgStyle],
  templateUrl: './server-item.html',
  styleUrl: './server-item.css',
})
export class ServerItem {
  @Input() server: ServerObj | undefined;
  @Input() index: number | undefined;
  @Output() changedMonitor = new EventEmitter<number>();

  toggleMonitoring(): void {
    this.changedMonitor.emit(this.index);
  }

  getMonitorColor(): string {
    return this.server?.isActive ? 'green' : 'red';
  }
}
