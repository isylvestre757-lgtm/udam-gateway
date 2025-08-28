import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TraitementFactGDetailComponent } from './traitement-fact-g-detail.component';

describe('Component Tests', () => {
  describe('TraitementFactG Management Detail Component', () => {
    let comp: TraitementFactGDetailComponent;
    let fixture: ComponentFixture<TraitementFactGDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TraitementFactGDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ traitementFactG: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TraitementFactGDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TraitementFactGDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load traitementFactG on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.traitementFactG).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
