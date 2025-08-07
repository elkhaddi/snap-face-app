import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SnapFaceComponent } from './snap-face.component';

describe('SnapFaceComponent', () => {
  let component: SnapFaceComponent;
  let fixture: ComponentFixture<SnapFaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SnapFaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SnapFaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
