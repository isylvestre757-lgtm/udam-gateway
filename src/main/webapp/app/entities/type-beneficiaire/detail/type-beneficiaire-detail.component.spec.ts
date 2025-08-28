import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TypeBeneficiaireDetailComponent } from './type-beneficiaire-detail.component';

describe('Component Tests', () => {
  describe('TypeBeneficiaire Management Detail Component', () => {
    let comp: TypeBeneficiaireDetailComponent;
    let fixture: ComponentFixture<TypeBeneficiaireDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TypeBeneficiaireDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ typeBeneficiaire: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TypeBeneficiaireDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TypeBeneficiaireDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load typeBeneficiaire on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.typeBeneficiaire).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
