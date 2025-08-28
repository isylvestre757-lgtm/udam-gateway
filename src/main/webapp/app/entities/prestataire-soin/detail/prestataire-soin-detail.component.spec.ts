import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { PrestataireSoinDetailComponent } from './prestataire-soin-detail.component';

describe('Component Tests', () => {
  describe('PrestataireSoin Management Detail Component', () => {
    let comp: PrestataireSoinDetailComponent;
    let fixture: ComponentFixture<PrestataireSoinDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [PrestataireSoinDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ prestataireSoin: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(PrestataireSoinDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(PrestataireSoinDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load prestataireSoin on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.prestataireSoin).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
