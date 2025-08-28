import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExclusionServiceComponent } from './exclusion-service.component';

describe('ExclusionServiceComponent', () => {
  let component: ExclusionServiceComponent;
  let fixture: ComponentFixture<ExclusionServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExclusionServiceComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExclusionServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
