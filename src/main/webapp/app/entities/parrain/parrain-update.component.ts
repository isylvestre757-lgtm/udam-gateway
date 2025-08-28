import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { IParrain } from './parrain.model';
import { ParrainService } from './parrain.service';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'jhi-parrain-update',
  templateUrl: './parrain-update.component.html',
})
export class ParrainUpdateComponent implements OnInit {
  parrain?: IParrain;
  isSaving?: boolean;
  dateInscription?: string | null;

  editForm = this.fb.group({
    id: [],
    dateAdhesion: [],
    denomination: [],
    adhesionType: [],
    numeroRNU: [],
    nbrMembre: [],
    nbrMembreInsert: [],
    nom: [],
    statut: [],
    prenom: [],
    dateNaissance: [],
    lieuNaissance: [],
    adresse: [],
    telephone: [],
    numeroPiece: [],
    typePiece: [],
    email: [],
    sexe: [],
    estPaye: [],
    nbrAdherent: [],
    userInsertId: [],
    dateDebutc: [],
    dateFinc: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    cotisation: [],
    typeGroupe: [],
    photo: [],
    commune: [],
    photoContentType: [],
    typeBeneficiaire: [],
  });

  constructor(protected parrainService: ParrainService, protected fb: FormBuilder, protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ parrain }) => {
      this.parrain = parrain;
      this.dateInscription = this.parrain!.dateInscription != null ? this.parrain!.dateInscription.format(DATE_TIME_FORMAT) : null;
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    this.parrain!.dateInscription = this.dateInscription != null ? moment(this.dateInscription, DATE_TIME_FORMAT) : undefined;
    if (this.parrain!.id !== undefined) {
      this.subscribeToSaveResponse(this.parrainService.update(this.parrain!));
    } else {
      this.subscribeToSaveResponse(this.parrainService.create(this.parrain!));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IParrain>>): void {
    result.subscribe(
      (res: HttpResponse<IParrain>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }
}
