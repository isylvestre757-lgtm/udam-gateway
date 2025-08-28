import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TypeCotisationDetailComponent } from './type-cotisation-detail.component';

describe('Component Tests', () => {
  describe('TypeCotisation Management Detail Component', () => {
    let comp: TypeCotisationDetailComponent;
    let fixture: ComponentFixture<TypeCotisationDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TypeCotisationDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ typeCotisation: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TypeCotisationDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TypeCotisationDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load typeCotisation on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.typeCotisation).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
