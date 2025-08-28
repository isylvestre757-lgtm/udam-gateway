import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TransfertDetailComponent } from './transfert-detail.component';

describe('Component Tests', () => {
  describe('Transfert Management Detail Component', () => {
    let comp: TransfertDetailComponent;
    let fixture: ComponentFixture<TransfertDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TransfertDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ transfert: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(TransfertDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TransfertDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load transfert on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.transfert).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
