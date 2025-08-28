import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { ReceptionFactGDetailComponent } from './reception-fact-g-detail.component';

describe('Component Tests', () => {
  describe('ReceptionFactG Management Detail Component', () => {
    let comp: ReceptionFactGDetailComponent;
    let fixture: ComponentFixture<ReceptionFactGDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [ReceptionFactGDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ receptionFactG: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(ReceptionFactGDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(ReceptionFactGDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load receptionFactG on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.receptionFactG).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
