import { NgStyle } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-server-item',
  imports: [NgStyle],
  templateUrl: './server-item.html',
  styleUrl: './server-item.css',
})
export class ServerItem {
  @Input() serverName: string | undefined;
  @Input() index: number | undefined;
  @Input() isMonitoringActive: boolean | undefined;
  @Output() changedMonitor = new EventEmitter<number>();

  toggleMonitoring(): void {
    this.changedMonitor.emit(this.index);
  }

  getMonitorColor(): string {
    return this.isMonitoringActive ? 'green' : 'red';
  }
}
