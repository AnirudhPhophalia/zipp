import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-zipper',
  templateUrl: './zipper.component.html',
  styleUrls: ['./zipper.component.css']
})
export class ZipperComponent {
  @Input() label: string = '';
  @Output() clicked = new EventEmitter<void>();

  open = false;

  onClick() {
    this.open = true;
    setTimeout(() => this.clicked.emit(), 600);
  }
}
