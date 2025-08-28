import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CompteService } from 'app/entities/compte';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ICompte } from 'app/shared/model/compte.model';
import { IEtablissementBancaire } from 'app/entities/etablissement-bancaire/model/etablissement-bancaire.model';
import { EtablissementBancaireService } from 'app/entities/etablissement-bancaire';
import { ICompteBancaire } from 'app/entities/compte-bancaire/model/compte-bancaire.model';
import { CompteBancaireService } from 'app/entities/compte-bancaire/service/compte-bancaire.service';

@Component({
  selector: 'jhi-compte-bancaire-update',
  templateUrl: './compte-bancaire-update.component.html',
  styleUrls: ['./compte-bancaire.scss'],
})
export class CompteBancaireUpdateComponent implements OnInit {
  compteBancaire!: ICompteBancaire;
  isSaving?: boolean;

  etablissementbancaires?: IEtablissementBancaire[];

  comptes?: ICompte[];
  id_structure_connect?: number;

  constructor(
    protected compteBancaireService: CompteBancaireService,
    protected etablissementBancaireService: EtablissementBancaireService,
    protected compteService: CompteService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
    this.activatedRoute.data.subscribe(({ compteBancaire }) => {
      this.compteBancaire = compteBancaire;
    });
    this.etablissementBancaireService.query().subscribe(
      (res: HttpResponse<IEtablissementBancaire[]>) => {
        if (res.body) {
          this.etablissementbancaires = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
    if (this.id_structure_connect) {
      this.compteService.getComptesOfBankByStrcuture(this.id_structure_connect).subscribe(
        (res: HttpResponse<ICompte[]>) => {
          if (res.body) {
            this.comptes = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    if (this.compteBancaire.id !== undefined) {
      //UPDATE COMPTE BANCAIRE
      this.compteBancaire.structureId = this.id_structure_connect;
      this.subscribeToSaveResponse(this.compteBancaireService.update(this.compteBancaire));
    } else {
      //NOUVELLE COMPTE BANCAIRE
      this.compteBancaire.structureId = this.id_structure_connect;
      this.subscribeToSaveResponse(this.compteBancaireService.create(this.compteBancaire));
    }
  }

  trackEtablissementBancaireById(index: number, item: IEtablissementBancaire): any {
    return item.id;
  }

  trackCompteById(index: number, item: ICompte): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ICompteBancaire>>): void {
    result.subscribe(
      (res: HttpResponse<ICompteBancaire>) => this.onSaveSuccess(),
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

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage', errorMessage);
  }
}
