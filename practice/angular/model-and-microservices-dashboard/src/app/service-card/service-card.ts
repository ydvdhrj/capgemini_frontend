import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemoryPipe } from '../memory-pipe';

@Component({
  selector: 'app-service-card',
  imports: [CommonModule, MemoryPipe],
  templateUrl: './service-card.html',
  styleUrl: './service-card.css',
})
export class ServiceCard {
  @Input() task: any;

  @Output() actionRequest = new EventEmitter<number>();

  triggerAction() {
    this.actionRequest.emit(this.task.id);
  }
}
