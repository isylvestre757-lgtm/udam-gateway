import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { ITitulaire, Titulaire } from '../titulaire.model';
import { TitulaireService } from '../service/titulaire.service';

@Component({
  selector: 'jhi-titulaire-update',
  templateUrl: './titulaire-update.component.html',
})
export class TitulaireUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    numero: [],
    beneficiaire: [],
  });

  constructor(protected titulaireService: TitulaireService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ titulaire }) => {
      this.updateForm(titulaire);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const titulaire = this.createFromForm();
    if (titulaire.id !== undefined) {
      this.subscribeToSaveResponse(this.titulaireService.update(titulaire));
    } else {
      this.subscribeToSaveResponse(this.titulaireService.create(titulaire));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITitulaire>>): void {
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

  protected updateForm(titulaire: ITitulaire): void {
    this.editForm.patchValue({
      id: titulaire.id,
      nom: titulaire.nom,
      prenom: titulaire.prenom,
    });
  }

  protected createFromForm(): ITitulaire {
    return {
      ...new Titulaire(),
      id: this.editForm.get(['id'])!.value,
      nom: this.editForm.get(['nom'])!.value,
      prenom: this.editForm.get(['prenom'])!.value,
    };
  }
}
