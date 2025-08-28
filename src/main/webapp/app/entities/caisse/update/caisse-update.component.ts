import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ICaisse } from 'app/entities/caisse/model/caisse.model';
import { ITypeCaisse } from 'app/shared/model/type-caisse.model';
import { ICompte } from 'app/shared/model/compte.model';
import { CaisseService } from 'app/entities/caisse/service/caisse.service';
import { TypeCaisseService } from 'app/entities/type-caisse';
import { CompteService } from 'app/entities/compte';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
  selector: 'jhi-caisse-update',
  templateUrl: './caisse-update.component.html',
})
export class CaisseUpdateComponent implements OnInit {
  caisse!: ICaisse;
  isSaving?: boolean;

  typecaisses?: ITypeCaisse[];

  comptes?: ICompte[];
  comptesCaisse?: ICompte[];

  id_structure_connect?: number;

  constructor(
    // protected jhiAlertService: JhiAlertService,
    protected caisseService: CaisseService,
    protected typeCaisseService: TypeCaisseService,
    protected compteService: CompteService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
    this.activatedRoute.data.subscribe(({ caisse }) => {
      this.caisse = caisse;
    });
    this.typeCaisseService.query().subscribe(
      (res: HttpResponse<ITypeCaisse[]>) => {
        if (res.body) {
          this.typecaisses = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
    if (this.id_structure_connect) {
      this.compteService.getComptesByStructureAndCaisses(this.id_structure_connect).subscribe(
        (res: HttpResponse<ICompte[]>) => {
          if (res.body) {
            this.comptes = res.body;
          }

          console.log(' !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!', this.comptes);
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
    if (this.caisse.id !== undefined) {
      //UPDATE CAISSE
      this.caisse.structureId = this.id_structure_connect;
      this.subscribeToSaveResponse(this.caisseService.update(this.caisse));
    } else {
      //NOUVELLE CAISSE
      this.caisse.structureId = this.id_structure_connect;
      this.subscribeToSaveResponse(this.caisseService.create(this.caisse));
    }
  }

  getComptesCaisse(id: number): void {
    //Filtrer Compte
    this.comptesCaisse = [];
    if (this.comptes) {
      this.comptesCaisse = this.comptes.filter(compte => compte.id === id);
    }
  }

  trackTypeCaisseById(index: number, item: ITypeCaisse): any {
    return item.id;
  }

  trackCompteById(index: number, item: ICompte): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ICaisse>>): void {
    result.subscribe(
      (res: HttpResponse<ICaisse>) => this.onSaveSuccess(),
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
  }
}
