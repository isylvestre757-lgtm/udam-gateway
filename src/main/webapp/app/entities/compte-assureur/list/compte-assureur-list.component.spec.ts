import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteAssureurListComponent } from './compte-assureur-list.component';

describe('CompteAssureurListComponent', () => {
  let component: CompteAssureurListComponent;
  let fixture: ComponentFixture<CompteAssureurListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CompteAssureurListComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompteAssureurListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
