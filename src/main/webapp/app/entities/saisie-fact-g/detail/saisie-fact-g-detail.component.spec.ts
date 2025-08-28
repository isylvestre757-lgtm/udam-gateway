import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SaisieFactGDetailComponent } from './saisie-fact-g-detail.component';

describe('Component Tests', () => {
  describe('SaisieFactG Management Detail Component', () => {
    let comp: SaisieFactGDetailComponent;
    let fixture: ComponentFixture<SaisieFactGDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [SaisieFactGDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ saisieFactG: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(SaisieFactGDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(SaisieFactGDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load saisieFactG on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.saisieFactG).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
