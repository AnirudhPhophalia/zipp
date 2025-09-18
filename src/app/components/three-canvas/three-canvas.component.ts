import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { ThreeService } from '../three/three.service';
import * as THREE from 'three';

@Component({
  selector: 'app-three-canvas',
  templateUrl: './three-canvas.component.html',
  styleUrls: ['./three-canvas.component.css']
})
export class ThreeCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvasWrapper', { static: true }) canvasWrapper!: ElementRef;
  hand?: THREE.Object3D;

  constructor(private three: ThreeService) {}

  async ngAfterViewInit() {
    const container = this.canvasWrapper.nativeElement;
    this.three.init(container);
    this.hand = await this.three.loadHand('assets/models/hand.glb');

    // spawn demo cards
    this.spawnCards();
  }

  spawnCards() {
    for (let i = 0; i < 3; i++) {
      const geometry = new THREE.PlaneGeometry(0.8, 1.2);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(`hsl(${i * 120},70%,60%)`),
        side: THREE.DoubleSide
      });
      const card = new THREE.Mesh(geometry, material);
      card.position.set(i - 1, 0, -1.5);
      this.three.scene.add(card);
    }
  }

  ngOnDestroy() {
    if (this.three.renderer) {
      this.canvasWrapper.nativeElement.removeChild(this.three.renderer.domElement);
    }
  }
}
