import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseRestrictionsComponent } from './course-restrictions.component';

describe('CourseRestrictionsComponent', () => {
  let component: CourseRestrictionsComponent;
  let fixture: ComponentFixture<CourseRestrictionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CourseRestrictionsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseRestrictionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
