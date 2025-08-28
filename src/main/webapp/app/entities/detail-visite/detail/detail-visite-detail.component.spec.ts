import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { DetailVisiteDetailComponent } from './detail-visite-detail.component';

describe('Component Tests', () => {
  describe('DetailVisite Management Detail Component', () => {
    let comp: DetailVisiteDetailComponent;
    let fixture: ComponentFixture<DetailVisiteDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [DetailVisiteDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ detailVisite: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(DetailVisiteDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(DetailVisiteDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load detailVisite on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.detailVisite).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
