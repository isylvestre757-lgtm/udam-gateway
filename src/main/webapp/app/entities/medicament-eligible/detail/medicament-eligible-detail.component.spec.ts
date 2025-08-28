import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { MedicamentEligibleDetailComponent } from './medicament-eligible-detail.component';

describe('Component Tests', () => {
  describe('MedicamentEligible Management Detail Component', () => {
    let comp: MedicamentEligibleDetailComponent;
    let fixture: ComponentFixture<MedicamentEligibleDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [MedicamentEligibleDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ medicamentEligible: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(MedicamentEligibleDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(MedicamentEligibleDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load medicamentEligible on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.medicamentEligible).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
