import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { HistoriquebenefquitteDetailComponent } from './historiquebenefquitte-detail.component';

describe('Component Tests', () => {
  describe('Historiquebenefquitte Management Detail Component', () => {
    let comp: HistoriquebenefquitteDetailComponent;
    let fixture: ComponentFixture<HistoriquebenefquitteDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [HistoriquebenefquitteDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ historiquebenefquitte: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(HistoriquebenefquitteDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(HistoriquebenefquitteDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load historiquebenefquitte on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.historiquebenefquitte).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
