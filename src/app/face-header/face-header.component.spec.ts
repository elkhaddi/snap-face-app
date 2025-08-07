import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaceHeaderComponent } from './face-header.component';

describe('FaceHeaderComponent', () => {
  let component: FaceHeaderComponent;
  let fixture: ComponentFixture<FaceHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaceHeaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaceHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
