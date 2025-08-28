import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { ServiceOffertConventionDetailComponent } from './service-offert-convention-detail.component';

describe('Component Tests', () => {
  describe('ServiceOffertConvention Management Detail Component', () => {
    let comp: ServiceOffertConventionDetailComponent;
    let fixture: ComponentFixture<ServiceOffertConventionDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [ServiceOffertConventionDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ serviceOffertConvention: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(ServiceOffertConventionDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(ServiceOffertConventionDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load serviceOffertConvention on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.serviceOffertConvention).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
