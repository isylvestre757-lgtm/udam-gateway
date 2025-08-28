import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteAssureurUpdateComponent } from './compte-assureur-update.component';

describe('CompteAssureurUpdateComponent', () => {
  let component: CompteAssureurUpdateComponent;
  let fixture: ComponentFixture<CompteAssureurUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CompteAssureurUpdateComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompteAssureurUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
