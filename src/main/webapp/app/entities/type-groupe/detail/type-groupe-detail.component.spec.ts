import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TypeGroupeDetailComponent } from './type-groupe-detail.component';

describe('Component Tests', () => {
  describe('TypeGroupe Management Detail Component', () => {
    let comp: TypeGroupeDetailComponent;
    let fixture: ComponentFixture<TypeGroupeDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TypeGroupeDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ typeGroupe: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TypeGroupeDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TypeGroupeDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load typeGroupe on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.typeGroupe).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
