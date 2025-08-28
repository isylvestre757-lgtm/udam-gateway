import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { VisiteDetailComponent } from './visite-detail.component';

describe('Component Tests', () => {
  describe('Visite Management Detail Component', () => {
    let comp: VisiteDetailComponent;
    let fixture: ComponentFixture<VisiteDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [VisiteDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ visite: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(VisiteDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(VisiteDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load visite on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.visite).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
