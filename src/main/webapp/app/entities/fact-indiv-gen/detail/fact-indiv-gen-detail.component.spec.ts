import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { FactIndivGenDetailComponent } from './fact-indiv-gen-detail.component';

describe('Component Tests', () => {
  describe('FactIndivGen Management Detail Component', () => {
    let comp: FactIndivGenDetailComponent;
    let fixture: ComponentFixture<FactIndivGenDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [FactIndivGenDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ factIndivGen: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(FactIndivGenDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(FactIndivGenDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load factIndivGen on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.factIndivGen).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
