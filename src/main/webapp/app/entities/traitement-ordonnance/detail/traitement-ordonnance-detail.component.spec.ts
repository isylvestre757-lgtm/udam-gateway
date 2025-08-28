import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TraitementOrdonnanceDetailComponent } from './traitement-ordonnance-detail.component';

describe('Component Tests', () => {
  describe('TraitementOrdonnance Management Detail Component', () => {
    let comp: TraitementOrdonnanceDetailComponent;
    let fixture: ComponentFixture<TraitementOrdonnanceDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TraitementOrdonnanceDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ traitementOrdonnance: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TraitementOrdonnanceDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TraitementOrdonnanceDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load traitementOrdonnance on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.traitementOrdonnance).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
