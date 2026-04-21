import { NONE_TYPE } from '@angular/compiler';
import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class Highlight {
  constructor(private element: ElementRef) { }
  @Input('appHighlight') color: string | null | undefined = 'yellow';
  @HostListener('mouseenter')
  onmouseenter() {
    this.element.nativeElement.style.backgroundColor = this.color;
  }
  @HostListener('mouseleave')
  onmouseleave() {
    this.element.nativeElement.style.backgroundColor = null;
  }

}
