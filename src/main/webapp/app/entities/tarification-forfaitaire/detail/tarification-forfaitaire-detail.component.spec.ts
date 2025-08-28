import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TarificationForfaitaireDetailComponent } from './tarification-forfaitaire-detail.component';

describe('Component Tests', () => {
  describe('TarificationForfaitaire Management Detail Component', () => {
    let comp: TarificationForfaitaireDetailComponent;
    let fixture: ComponentFixture<TarificationForfaitaireDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TarificationForfaitaireDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ tarificationForfaitaire: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TarificationForfaitaireDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TarificationForfaitaireDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load tarificationForfaitaire on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.tarificationForfaitaire).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
