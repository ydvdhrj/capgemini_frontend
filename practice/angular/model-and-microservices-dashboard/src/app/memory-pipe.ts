import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'memory',
})
export class MemoryPipe implements PipeTransform {
  transform(value: number): string {
    return (value / 1024).toFixed(2) + 'GB';
  }
}
