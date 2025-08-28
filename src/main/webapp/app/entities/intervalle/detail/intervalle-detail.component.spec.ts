import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { IntervalleDetailComponent } from './intervalle-detail.component';

describe('Component Tests', () => {
  describe('Intervalle Management Detail Component', () => {
    let comp: IntervalleDetailComponent;
    let fixture: ComponentFixture<IntervalleDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [IntervalleDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ intervalle: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(IntervalleDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(IntervalleDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load intervalle on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.intervalle).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
