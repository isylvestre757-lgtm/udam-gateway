import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { PharmacieDetailComponent } from './pharmacie-detail.component';

describe('Component Tests', () => {
  describe('Pharmacie Management Detail Component', () => {
    let comp: PharmacieDetailComponent;
    let fixture: ComponentFixture<PharmacieDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [PharmacieDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ pharmacie: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(PharmacieDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(PharmacieDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load pharmacie on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.pharmacie).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
