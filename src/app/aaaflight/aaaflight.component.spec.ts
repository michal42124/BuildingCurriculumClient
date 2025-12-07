import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AaaflightComponent } from './aaaflight.component';

describe('AaaflightComponent', () => {
  let component: AaaflightComponent;
  let fixture: ComponentFixture<AaaflightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AaaflightComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AaaflightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
