import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TitulaireDetailComponent } from './titulaire-detail.component';

describe('Component Tests', () => {
  describe('Titulaire Management Detail Component', () => {
    let comp: TitulaireDetailComponent;
    let fixture: ComponentFixture<TitulaireDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TitulaireDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ titulaire: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TitulaireDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TitulaireDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load titulaire on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.titulaire).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
