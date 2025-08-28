import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { AccountCotisationDetailComponent } from './account-cotisation-detail.component';

describe('Component Tests', () => {
  describe('AccountCotisation Management Detail Component', () => {
    let comp: AccountCotisationDetailComponent;
    let fixture: ComponentFixture<AccountCotisationDetailComponent>;

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [AccountCotisationDetailComponent],
        providers: [
          {
            provide: ActivatedRoute,
            useValue: { data: of({ accountCotisation: { id: 123 } }) },
          },
        ],
      })
        .overrideTemplate(AccountCotisationDetailComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(AccountCotisationDetailComponent);
      comp = fixture.componentInstance;
    });

    describe('OnInit', () => {
      it('Should load accountCotisation on init', () => {
        // WHEN
        comp.ngOnInit();

        // THEN
        expect(comp.accountCotisation).toEqual(expect.objectContaining({ id: 123 }));
      });
    });
  });
});
