import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { FactGTraiteesDetailComponent } from './fact-g-traitees-detail.component';

describe('Component Tests', () => {
  describe('FactGTraitees Management Detail Component', () => {
    let comp: FactGTraiteesDetailComponent;
    let fixture: ComponentFixture<FactGTraiteesDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [FactGTraiteesDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ factGTraitees: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(FactGTraiteesDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(FactGTraiteesDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load factGTraitees on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.factGTraitees).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
