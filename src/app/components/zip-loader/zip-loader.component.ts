import { Component, EventEmitter, OnInit, Output } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-zip-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './zip-loader.component.html',
  styleUrls: ['./zip-loader.component.css']
})
export class ZipLoaderComponent implements OnInit {
  @Output() done = new EventEmitter<void>();

  ngOnInit() {
    // faux animation time then emit done
    setTimeout(() => {
      console.log('ZipLoader done emitted');
      this.done.emit();
    }, 1800);
  }
}
