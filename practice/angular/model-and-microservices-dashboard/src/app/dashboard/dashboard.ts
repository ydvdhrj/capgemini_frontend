import { Component } from '@angular/core';
import { ServiceCard } from '../service-card/service-card';

@Component({
  selector: 'app-dashboard',
  imports: [ServiceCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  systemTasks: any[] = [
    {
      id: 1,
      name: 'EfficientNet-B0 Training',
      status: 'running',
      memoryAllocated: 8192,
      startTime: new Date('2026-04-27T08:30:00')
    },
    {
      id: 2,
      name: 'FastAPI Gateway',
      status: 'running',
      memoryAllocated: 1024,
      startTime: new Date('2026-04-27T09:00:00')
    },
    {
      id: 3,
      name: 'Spring Boot Eureka',
      status: 'stopped',
      memoryAllocated: 2048,
      startTime: new Date('2026-04-26T18:45:00')
    },
    {
      id: 4,
      name: 'Kafka Stream Processor',
      status: 'failed',
      memoryAllocated: 4096,
      startTime: new Date('2026-04-27T07:15:00')
    },
    {
      id: 5,
      name: 'Redis Cache Service',
      status: 'running',
      memoryAllocated: 512,
      startTime: new Date('2026-04-27T06:50:00')
    },
    {
      id: 6,
      name: 'TensorFlow Model Serving',
      status: 'running',
      memoryAllocated: 6144,
      startTime: new Date('2026-04-27T08:10:00')
    },
    {
      id: 7,
      name: 'Node.js Auth Service',
      status: 'failed',
      memoryAllocated: 1024,
      startTime: new Date('2026-04-27T05:30:00')
    }
  ];
  handleStatusChange(taskId: number) {
    console.log(`action requested for task id: ${taskId}`);
  }
}
