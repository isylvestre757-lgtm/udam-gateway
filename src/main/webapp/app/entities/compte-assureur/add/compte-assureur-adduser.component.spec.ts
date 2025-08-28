import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteAssureurAdduserComponent } from './compte-assureur-adduser.component';

describe('CompteAssureurAdduserComponent', () => {
  let component: CompteAssureurAdduserComponent;
  let fixture: ComponentFixture<CompteAssureurAdduserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CompteAssureurAdduserComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompteAssureurAdduserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
