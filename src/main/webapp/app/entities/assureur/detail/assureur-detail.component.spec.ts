import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssureurDetailComponent } from './assureur-detail.component';

describe('AssureurDetailComponent', () => {
  let component: AssureurDetailComponent;
  let fixture: ComponentFixture<AssureurDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssureurDetailComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssureurDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
