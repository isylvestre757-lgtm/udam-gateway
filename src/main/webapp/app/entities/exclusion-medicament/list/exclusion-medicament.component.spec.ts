import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExclusionMedicamentComponent } from './exclusion-medicament.component';

describe('ExclusionMedicamentComponent', () => {
  let component: ExclusionMedicamentComponent;
  let fixture: ComponentFixture<ExclusionMedicamentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExclusionMedicamentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExclusionMedicamentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
