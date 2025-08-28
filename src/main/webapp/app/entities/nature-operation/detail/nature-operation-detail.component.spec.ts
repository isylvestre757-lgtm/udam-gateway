import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { NatureOperationDetailComponent } from './nature-operation-detail.component';

describe('Component Tests', () => {
  describe('NatureOperation Management Detail Component', () => {
    let comp: NatureOperationDetailComponent;
    let fixture: ComponentFixture<NatureOperationDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [NatureOperationDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ natureOperation: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(NatureOperationDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(NatureOperationDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load natureOperation on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.natureOperation).toEqual(jasmine.objectContaining({ id: 123 }));
      });
    });
  });
});
