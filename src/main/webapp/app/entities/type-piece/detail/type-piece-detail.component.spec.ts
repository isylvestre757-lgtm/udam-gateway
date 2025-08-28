import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TypePieceDetailComponent } from './type-piece-detail.component';

describe('Component Tests', () => {
  describe('TypePiece Management Detail Component', () => {
    let comp: TypePieceDetailComponent;
    let fixture: ComponentFixture<TypePieceDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TypePieceDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ typePiece: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TypePieceDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TypePieceDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load typePiece on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.typePiece).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
