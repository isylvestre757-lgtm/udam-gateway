import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { MutuelleDetailComponent } from './mutuelle-detail.component';

describe('Component Tests', () => {
  describe('Mutuelle Management Detail Component', () => {
    let comp: MutuelleDetailComponent;
    let fixture: ComponentFixture<MutuelleDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [MutuelleDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ mutuelle: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(MutuelleDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(MutuelleDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load mutuelle on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.mutuelle).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
