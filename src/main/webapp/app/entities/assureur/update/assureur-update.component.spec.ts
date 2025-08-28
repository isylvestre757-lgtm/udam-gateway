import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssureurUpdateComponent } from './assureur-update.component';

describe('AssureurUpdateComponent', () => {
  let component: AssureurUpdateComponent;
  let fixture: ComponentFixture<AssureurUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssureurUpdateComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssureurUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
