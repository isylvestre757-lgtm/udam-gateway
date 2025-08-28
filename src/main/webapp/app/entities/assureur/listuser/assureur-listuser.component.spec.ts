import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssureurListuserComponent } from './assureur-listuser.component';

describe('AssureurListuserComponent', () => {
  let component: AssureurListuserComponent;
  let fixture: ComponentFixture<AssureurListuserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssureurListuserComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssureurListuserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
