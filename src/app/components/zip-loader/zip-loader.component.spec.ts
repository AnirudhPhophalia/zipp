import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ZipLoaderComponent } from './zip-loader.component';

describe('ZipLoaderComponent', () => {
  let component: ZipLoaderComponent;
  let fixture: ComponentFixture<ZipLoaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ZipLoaderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZipLoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
