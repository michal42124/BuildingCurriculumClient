import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetBuildingCurriculumComponent } from './get-building-curriculum.component';

describe('GetBuildingCurriculumComponent', () => {
  let component: GetBuildingCurriculumComponent;
  let fixture: ComponentFixture<GetBuildingCurriculumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetBuildingCurriculumComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetBuildingCurriculumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
