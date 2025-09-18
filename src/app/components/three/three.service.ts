import { Injectable } from '@angular/core';
import * as THREE from 'three';
// @ts-ignore
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

@Injectable({ providedIn: 'root' })
export class ThreeService {
	scene!: THREE.Scene;
	camera!: THREE.PerspectiveCamera;
	renderer!: THREE.WebGLRenderer;
	clock = new THREE.Clock();

	init(container: HTMLElement) {
		this.scene = new THREE.Scene();
		this.camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
		this.camera.position.set(0, 1.2, 2.5);

		this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
		this.renderer.setSize(container.clientWidth, container.clientHeight);
		container.appendChild(this.renderer.domElement);

		const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
		this.scene.add(light);

		const grid = new THREE.GridHelper(10, 10);
		grid.position.y = -1.2;
		this.scene.add(grid);

		window.addEventListener('resize', () => {
			this.camera.aspect = container.clientWidth / container.clientHeight;
			this.camera.updateProjectionMatrix();
			this.renderer.setSize(container.clientWidth, container.clientHeight);
		});

		this.animate();
	}

	loadHand(url: string): Promise<THREE.Object3D> {
				const loader: any = new GLTFLoader();
				return new Promise((resolve, reject) => {
					loader.load(url, (gltf: any) => {
						const obj = gltf.scene;
						this.scene.add(obj);
						resolve(obj);
					}, undefined, (err: any) => reject(err));
				});
			}
	
			
	animate() {
		requestAnimationFrame(() => this.animate());
		const delta = this.clock.getDelta();
		// simple rotate
		this.scene.rotation.y += delta * 0.05;
		this.renderer.render(this.scene, this.camera);
	}
}