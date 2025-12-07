import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstitutionDefinitionsComponent } from './institution-definitions.component';

describe('InstitutionDefinitionsComponent', () => {
  let component: InstitutionDefinitionsComponent;
  let fixture: ComponentFixture<InstitutionDefinitionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InstitutionDefinitionsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InstitutionDefinitionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
