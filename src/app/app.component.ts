import { Component } from '@angular/core';
import { ZipLoaderComponent } from './components/zip-loader/zip-loader.component';
import { CommonModule } from '@angular/common';
import { BackpackComponent } from './components/backpack/backpack.component';
import { ThreeCanvasComponent } from './components/three-canvas/three-canvas.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [CommonModule, ZipLoaderComponent, BackpackComponent, ThreeCanvasComponent]
})
export class AppComponent {
  showLoader = true;
  activeSection: string | null = null;

  onLoaderDone() {
    console.log('Loader done received, hiding loader');
    this.showLoader = false;
  }

  openSection(section: string) {
    this.activeSection = section;
  }
}
