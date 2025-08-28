import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { BonPharmacieDetailComponent } from './bon-pharmacie-detail.component';

describe('Component Tests', () => {
  describe('BonPharmacie Management Detail Component', () => {
    let comp: BonPharmacieDetailComponent;
    let fixture: ComponentFixture<BonPharmacieDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [BonPharmacieDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ bonPharmacie: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(BonPharmacieDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(BonPharmacieDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load bonPharmacie on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.bonPharmacie).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
