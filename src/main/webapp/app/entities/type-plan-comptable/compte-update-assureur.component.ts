import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClasseService } from 'app/entities/classe';
import { TypeCompteService } from 'app/entities/type-compte';
import { TypePlanComptableService } from '../type-plan-comptable';
import { ICompte } from '../compte/model/compte.model';
import { IClasse } from '../classe/model/classe.model';
import { ITypeCompte } from '../type-compte/model/type-compte.model';
import { ICompteStructure } from '../compte-structure/compte-structure.model';
import { CompteStructureService } from '../compte-structure/compte-structure.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITypePlanComptable } from './model/type-plan-comptable.model';

@Component({
  selector: 'jhi-compte-update-assureur',
  templateUrl: './compte-update-assureur.component.html',
})
export class CompteUpdateAssureurComponent implements OnInit {
  compte!: ICompte;
  isSaving?: boolean;

  comptes?: ICompte[];

  classes?: IClasse[];

  typecomptes?: ITypeCompte[];
  typeplancomptables?: ITypePlanComptable[];

  id_type_structure_connect?: number;
  id_structure_connect?: number;
  compteStructure?: ICompteStructure;
  estFeuille?: boolean;

  constructor(
    // protected jhiAlertService: JhiAlertService,
    protected compteStructureService: CompteStructureService,
    protected classeService: ClasseService,
    protected typeCompteService: TypeCompteService,
    protected typePlanComptableService: TypePlanComptableService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; // L'Id du régime
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // L'Id Structure du régime
    this.activatedRoute.data.subscribe(({ compte }) => {
      this.compte = compte;
      if (this.id_structure_connect && this.compte?.id) {
        this.compteStructureService.findByCompteAndStructure(this.id_structure_connect, this.compte.id).subscribe(
          (res: HttpResponse<ICompteStructure>) => {
            if (res.body) {
              this.compteStructure = res.body;
              this.estFeuille = this.compteStructure.estFeuille;
            }
          },
          (res: HttpErrorResponse) => this.onError(res.message)
        );
      }
    });
    this.classeService.query().subscribe(
      (res: HttpResponse<IClasse[]>) => {
        if (res.body) {
          this.classes = res.body.filter(classes => classes?.typePlanComptable?.id === this.compte?.typePlanComptable?.id);
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
    this.typeCompteService.query().subscribe(
      (res: HttpResponse<ITypeCompte[]>) => {
        if (res.body) {
          this.typecomptes = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
    this.typePlanComptableService.query().subscribe(
      (res: HttpResponse<ITypePlanComptable[]>) => {
        if (res.body) {
          this.typeplancomptables = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    if (this.compte?.id && this.compteStructure) {
      this.compteStructure.estFeuille = this.estFeuille;

      this.subscribeToSaveResponse(this.compteStructureService.update(this.compteStructure));
    }
  }

  trackClasseById(index: number, item: IClasse): any {
    return item.id;
  }

  trackTypeCompteById(index: number, item: ITypeCompte): any {
    return item.id;
  }

  trackTypePlanComptableById(index: number, item: ITypePlanComptable): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ICompteStructure>>): void {
    result.subscribe();
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onError(errorMessage: string): void {
    //  this.jhiAlertService.error(errorMessage, null, null);
    console.log('   !!!!!!!!!!!!!!!!!  ', errorMessage);
  }
}
