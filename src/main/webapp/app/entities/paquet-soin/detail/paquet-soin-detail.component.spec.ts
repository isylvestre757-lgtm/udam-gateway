import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { PaquetSoinDetailComponent } from './paquet-soin-detail.component';

describe('Component Tests', () => {
  describe('PaquetSoin Management Detail Component', () => {
    let comp: PaquetSoinDetailComponent;
    let fixture: ComponentFixture<PaquetSoinDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [PaquetSoinDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ paquetSoin: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(PaquetSoinDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(PaquetSoinDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load paquetSoin on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.paquetSoin).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
