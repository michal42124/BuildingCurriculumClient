import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AaapackageComponent } from './aaapackage.component';

describe('AaapackageComponent', () => {
  let component: AaapackageComponent;
  let fixture: ComponentFixture<AaapackageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AaapackageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AaapackageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
