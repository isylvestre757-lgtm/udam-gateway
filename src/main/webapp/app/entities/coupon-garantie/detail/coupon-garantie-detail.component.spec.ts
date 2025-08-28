import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { CouponGarantieDetailComponent } from './coupon-garantie-detail.component';

describe('Component Tests', () => {
  describe('CouponGarantie Management Detail Component', () => {
    let comp: CouponGarantieDetailComponent;
    let fixture: ComponentFixture<CouponGarantieDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [CouponGarantieDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ couponGarantie: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(CouponGarantieDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(CouponGarantieDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load couponGarantie on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.couponGarantie).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
