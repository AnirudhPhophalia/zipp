import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ZipperComponent } from '../zipper/zipper.component';

@Component({
  selector: 'app-backpack',
  templateUrl: './backpack.component.html',
  styleUrls: ['./backpack.component.css'],
  imports: [CommonModule, CardModule, ZipperComponent]
})
export class BackpackComponent {
  @Output() openSection = new EventEmitter<string>();

  zips = [
    { key: 'About', label: 'About Me' },
    { key: 'Tech', label: 'Tech Stack' },
    { key: 'Projects', label: 'Projects' },
    { key: 'Resume', label: 'Resume' },
  ];

  onZipClick(zip: any) {
    this.openSection.emit(zip.label);
  }
}
