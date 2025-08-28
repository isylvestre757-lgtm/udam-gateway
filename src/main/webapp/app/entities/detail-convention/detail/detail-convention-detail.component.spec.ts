import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { DetailConventionDetailComponent } from './detail-convention-detail.component';

describe('Component Tests', () => {
  describe('DetailConvention Management Detail Component', () => {
    let comp: DetailConventionDetailComponent;
    let fixture: ComponentFixture<DetailConventionDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [DetailConventionDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ detailConvention: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(DetailConventionDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(DetailConventionDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load detailConvention on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.detailConvention).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
