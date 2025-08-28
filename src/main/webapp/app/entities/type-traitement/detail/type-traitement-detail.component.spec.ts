import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TypeTraitementDetailComponent } from './type-traitement-detail.component';

describe('Component Tests', () => {
  describe('TypeTraitement Management Detail Component', () => {
    let comp: TypeTraitementDetailComponent;
    let fixture: ComponentFixture<TypeTraitementDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TypeTraitementDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ typeTraitement: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TypeTraitementDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TypeTraitementDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load typeTraitement on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.typeTraitement).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
