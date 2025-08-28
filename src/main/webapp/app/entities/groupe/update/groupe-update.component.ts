import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IGroupe, Groupe } from '../groupe.model';
import { GroupeService } from '../service/groupe.service';
import { ITypeGroupe } from 'app/entities/type-groupe/type-groupe.model';
import { TypeGroupeService } from 'app/entities/type-groupe/service/type-groupe.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';

@Component({
  selector: 'jhi-groupe-update',
  templateUrl: './groupe-update.component.html',
  styleUrls: ['./groupe-update.component.scss'],
})
export class GroupeUpdateComponent implements OnInit {
  isSaving = false;

  typeGroupesSharedCollection: ITypeGroupe[] = [];
  typeBeneficiairesSharedCollection: ITypeBeneficiaire[] = [];
  groupe?: IGroupe;
  groupes?: IGroupe[];

  title!: string;
  nbrMembre?: number;

  montantAcompte = 0;
  montantAdhesion?: any;

  editForm = this.fb.group({
    id: [],
    description: [],
    denomination: [],
    montantAcompte: [],
    montantAdhesion: [],
    etat: [],
    nbrMembre: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    typeGroupe: [],
    typeBeneficiaire: [],

    structureId: this.stateStorageService.getUserInfos().idStructure,
  });

  constructor(
    protected groupeService: GroupeService,
    protected typeGroupeService: TypeGroupeService,
    protected typeBeneficiaireService: TypeBeneficiaireService,

    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder,
    protected stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ groupe }) => {
      const today = dayjs();

      if (groupe.id === undefined) {
        groupe.dateInsert = today;
        groupe.dateUpdate = today;
        groupe.userInsertId = this.stateStorageService.getUserInfos().id;
        this.title = 'Ajouter une nouvelle adhesion';
      }
      if (groupe.id !== undefined) {
        groupe.dateUpdate = today;
        groupe.userUpdateId = this.stateStorageService.getUserInfos().id;

        this.title = " Modification de l'adhesion ";
      }
      console.log('grouuuupe', groupe);
      this.updateForm(groupe);

      this.loadRelationshipsOptions();
    });
    // this.montantAdhesion = this.nbrMembre! * 1000;
  }
  calculMontant(): any {
    this.montantAdhesion = this.nbrMembre! * 1000;
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const groupe = this.createFromForm();
    if (groupe.id !== undefined) {
      this.subscribeToSaveResponse(this.groupeService.update(groupe));
    } else {
      this.subscribeToSaveResponse(this.groupeService.create(groupe));
    }
  }

  trackTypeGroupeById(index: number, item: ITypeGroupe): number {
    return item.id!;
  }
  trackTypeBeneficiaireById(index: number, item: ITypeBeneficiaire): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IGroupe>>): void {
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

  protected updateForm(groupe: IGroupe): void {
    this.editForm.patchValue({
      id: groupe.id,
      description: groupe.description,
      denomination: groupe.denomination,
      etat: groupe.etat,
      nbrMembre: groupe.nbrMembre,
      montantAcompte: groupe.montantAcompte,
      montantAdhesion: groupe.nbrMembre! * 1000,
      // userInsertId: this.stateStorageService.getUserInfos().id,
      userUpdateId: this.stateStorageService.getUserInfos().id,
      dateInsert: groupe.dateInsert ? groupe.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: groupe.dateUpdate ? groupe.dateUpdate.format(DATE_TIME_FORMAT) : null,
      typeGroupe: groupe.typeGroupe,
      typeBeneficiaire: groupe.typeBeneficiaire,

      structureId: this.stateStorageService.getUserInfos().idStructure,
    });

    this.typeGroupesSharedCollection = this.typeGroupeService.addTypeGroupeToCollectionIfMissing(
      this.typeGroupesSharedCollection,
      groupe.typeGroupe
    );
    this.typeBeneficiairesSharedCollection = this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
      this.typeBeneficiairesSharedCollection,
      groupe.typeBeneficiaire
    );
  }

  protected loadRelationshipsOptions(): void {
    this.typeGroupeService
      .query()
      .pipe(map((res: HttpResponse<ITypeGroupe[]>) => res.body ?? []))
      .pipe(
        map((typeGroupes: ITypeGroupe[]) =>
          this.typeGroupeService.addTypeGroupeToCollectionIfMissing(typeGroupes, this.editForm.get('typeGroupe')!.value)
        )
      )
      .subscribe((typeGroupes: ITypeGroupe[]) => (this.typeGroupesSharedCollection = typeGroupes));

    this.typeBeneficiaireService
      .query()
      .pipe(map((res: HttpResponse<ITypeBeneficiaire[]>) => res.body ?? []))
      .pipe(
        map((typeBeneficiaires: ITypeBeneficiaire[]) =>
          this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
            typeBeneficiaires,
            this.editForm.get('typeBeneficiaire')!.value
          )
        )
      )
      .subscribe((typeBeneficiaires: ITypeBeneficiaire[]) => (this.typeBeneficiairesSharedCollection = typeBeneficiaires));
  }

  protected createFromForm(): IGroupe {
    return {
      ...new Groupe(),
      id: this.editForm.get(['id'])!.value,
      description: this.editForm.get(['description'])!.value,
      denomination: this.editForm.get(['denomination'])!.value,
      montantAcompte: this.editForm.get(['montantAcompte'])!.value,
      montantAdhesion: this.editForm.get(['montantAdhesion'])!.value,
      etat: this.editForm.get(['etat'])!.value,
      nbrMembre: this.editForm.get(['nbrMembre'])!.value,
      // nbrMembre: this.nbrMembre,
      userInsertId: this.stateStorageService.getUserInfos().id,
      userUpdateId: this.stateStorageService.getUserInfos().id,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      typeGroupe: this.editForm.get(['typeGroupe'])!.value,
      typeBeneficiaire: this.editForm.get(['typeBeneficiaire'])!.value,

      structureId: this.stateStorageService.getUserInfos().idStructure,
    };
  }
}
