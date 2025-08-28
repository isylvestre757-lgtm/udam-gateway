import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClasseService } from 'app/entities/classe';
import { TypeCompteService } from 'app/entities/type-compte';
import { TypePlanComptableService } from '../type-plan-comptable';
import { CompteService } from '../compte/compte.service';
import { Compte, ICompte } from '../compte/model/compte.model';
import { CompteStructure, ICompteStructure } from '../compte-structure/compte-structure.model';
import { IClasse } from '../classe/model/classe.model';
import { ITypeCompte } from '../type-compte/model/type-compte.model';
import { ICategorieCompte } from 'app/shared/model/categorie-compte.model';
import { CompteStructureService } from '../compte-structure/compte-structure.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITypePlanComptable } from './model/type-plan-comptable.model';

@Component({
  selector: 'jhi-compte-add-assureur',
  templateUrl: './compte-add-assureur.component.html',
})
export class CompteAddAssureurComponent implements OnInit {
  compte!: ICompte;

  compteStructure!: ICompteStructure;

  isSaving!: boolean;

  comptes!: ICompte[];

  classes!: IClasse[];

  typecomptes!: ITypeCompte[];

  classe!: IClasse;

  typeCompte!: ITypeCompte;

  compteAffilie!: ICompte;

  isVisible!: boolean;

  categorieCompte!: ICategorieCompte;

  id_type_structure_connect?: number;
  id_structure_connect?: number;

  constructor(
    protected compteService: CompteService,
    protected compteStructureService: CompteStructureService,
    protected classeService: ClasseService,
    protected typeCompteService: TypeCompteService,
    protected typePlanComptableService: TypePlanComptableService,
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; // L'Id du régime
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // L'Id Structure du régime

    this.compte = new Compte();
    this.activatedRoute.data.subscribe(({ compte }) => {
      this.compte.typePlanComptable = compte.typePlanComptable;
      this.compte.compteAffilie = compte;
      this.compte.classe = compte.classe;
      this.compte.typeCompte = compte.typeCompte;
    });

    this.typeCompteService.query().subscribe(
      (res: HttpResponse<ITypeCompte[]>) => {
        if (res.body) {
          this.typecomptes = res.body;
          this.typecomptes = this.typecomptes.filter(typecomptes => typecomptes.code === 'SC');
          this.compte.typeCompte = this.typecomptes[0];
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    this.compteService.findCategorieCompte('ASSUREUR').subscribe(
      (res: HttpResponse<ICategorieCompte>) => {
        if (res.body) {
          this.categorieCompte = res.body;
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

    this.compte.classe = this.classe;
    this.compte.typeCompte = this.typeCompte;

    this.compte.categorieCompte = this.categorieCompte;
    this.compteService.create(this.compte).subscribe(
      (res: HttpResponse<ICompte>) => {
        this.compteStructure = new CompteStructure();
        if (res.body) {
          this.compteStructure.compte = res.body;
          this.compteStructure.structureId = this.id_structure_connect;
          this.compteStructureService.create(this.compteStructure).subscribe(
            (resCompteStructure: HttpResponse<ICompteStructure>) => {
              console.log('', resCompteStructure);
            },
            (resCompteStructure: HttpErrorResponse) => {
              console.log('', resCompteStructure.error);
            }
          );

          this.onSaveSuccess();
        }
      }
      //  (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  trackCompteById(index: number, item: ICompte): any {
    return item.id;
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

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ICompte>>): void {
    result
      .subscribe
      // (res: HttpResponse<ICompte>) => this.onSaveSuccess(),
      // (res: HttpErrorResponse) => this.onSaveError()
      ();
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
    console.log(errorMessage);
  }
}
