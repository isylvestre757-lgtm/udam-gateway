jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { AccountCotisationService } from '../service/account-cotisation.service';
import { IAccountCotisation, AccountCotisation } from '../account-cotisation.model';

import { AccountCotisationUpdateComponent } from './account-cotisation-update.component';

describe('Component Tests', () => {
  describe('AccountCotisation Management Update Component', () => {
    let comp: AccountCotisationUpdateComponent;
    let fixture: ComponentFixture<AccountCotisationUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let accountCotisationService: AccountCotisationService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [AccountCotisationUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(AccountCotisationUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(AccountCotisationUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      accountCotisationService = TestBed.inject(AccountCotisationService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const accountCotisation: IAccountCotisation = { id: 456 };

        activatedRoute.data = of({ accountCotisation });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(accountCotisation));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject<HttpResponse<AccountCotisation>>();
        const accountCotisation = { id: 123 };
        jest.spyOn(accountCotisationService, 'update').mockReturnValue(saveSubject);
        jest.spyOn(comp, 'previousState');
        activatedRoute.data = of({ accountCotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: accountCotisation }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(accountCotisationService.update).toHaveBeenCalledWith(accountCotisation);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject<HttpResponse<AccountCotisation>>();
        const accountCotisation = new AccountCotisation();
        jest.spyOn(accountCotisationService, 'create').mockReturnValue(saveSubject);
        jest.spyOn(comp, 'previousState');
        activatedRoute.data = of({ accountCotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: accountCotisation }));
        saveSubject.complete();

        // THEN
        expect(accountCotisationService.create).toHaveBeenCalledWith(accountCotisation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject<HttpResponse<AccountCotisation>>();
        const accountCotisation = { id: 123 };
        jest.spyOn(accountCotisationService, 'update').mockReturnValue(saveSubject);
        jest.spyOn(comp, 'previousState');
        activatedRoute.data = of({ accountCotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(accountCotisationService.update).toHaveBeenCalledWith(accountCotisation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});
