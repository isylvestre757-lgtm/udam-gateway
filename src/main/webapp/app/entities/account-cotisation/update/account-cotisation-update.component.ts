import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IAccountCotisation, AccountCotisation } from '../account-cotisation.model';
import { AccountCotisationService } from '../service/account-cotisation.service';

@Component({
  selector: 'jhi-account-cotisation-update',
  templateUrl: './account-cotisation-update.component.html',
})
export class AccountCotisationUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    montant: [],
    dateEnregistrement: [],
    typeCotisation: [],
  });

  constructor(
    protected accountCotisationService: AccountCotisationService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ accountCotisation }) => {
      if (accountCotisation.id === undefined) {
        const today = dayjs().startOf('day');
        accountCotisation.dateEnregistrement = today;
      }

      this.updateForm(accountCotisation);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const accountCotisation = this.createFromForm();
    if (accountCotisation.id !== undefined) {
      this.subscribeToSaveResponse(this.accountCotisationService.update(accountCotisation));
    } else {
      this.subscribeToSaveResponse(this.accountCotisationService.create(accountCotisation));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IAccountCotisation>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(accountCotisation: IAccountCotisation): void {
    this.editForm.patchValue({
      id: accountCotisation.id,
      montant: accountCotisation.montant,
      dateEnregistrement: accountCotisation.dateEnregistrement ? accountCotisation.dateEnregistrement.format(DATE_TIME_FORMAT) : null,
      typeCotisation: accountCotisation.typeCotisation,
    });
  }

  protected createFromForm(): IAccountCotisation {
    return {
      ...new AccountCotisation(),
      id: this.editForm.get(['id'])!.value,
      montant: this.editForm.get(['montant'])!.value,
      dateEnregistrement: this.editForm.get(['dateEnregistrement'])!.value
        ? dayjs(this.editForm.get(['dateEnregistrement'])!.value, DATE_TIME_FORMAT)
        : undefined,
      typeCotisation: this.editForm.get(['typeCotisation'])!.value,
    };
  }
}
