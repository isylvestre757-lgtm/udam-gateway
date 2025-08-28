import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { PaquetSoinServiceOffertDetailComponent } from './paquet-soin-service-offert-detail.component';

describe('Component Tests', () => {
  describe('PaquetSoinServiceOffert Management Detail Component', () => {
    let comp: PaquetSoinServiceOffertDetailComponent;
    let fixture: ComponentFixture<PaquetSoinServiceOffertDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [PaquetSoinServiceOffertDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ paquetSoinServiceOffert: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(PaquetSoinServiceOffertDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(PaquetSoinServiceOffertDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load paquetSoinServiceOffert on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.paquetSoinServiceOffert).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
