import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { CarteDetailComponent } from './carte-detail.component';

describe('Component Tests', () => {
  describe('Carte Management Detail Component', () => {
    let comp: CarteDetailComponent;
    let fixture: ComponentFixture<CarteDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [CarteDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ carte: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(CarteDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(CarteDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load carte on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.carte).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
