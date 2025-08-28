import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegimeTypePlanComptableService } from './regime-type-plan-comptable.service';
import { TypePlanComptableService } from 'app/entities/type-plan-comptable';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { CompteService } from '../compte';
import { IRegimeTypePlanComptable } from './regime-type-plan-comptable.model';
import { ITypePlanComptable, TypePlanComptable } from '../type-plan-comptable/model/type-plan-comptable.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ICompte } from '../compte/model/compte.model';
import { CompteStructureService } from '../compte-structure/compte-structure.service';
import { ICompteStructure } from '../compte-structure/compte-structure.model';

@Component({
  selector: 'jhi-regime-type-plan-comptable-update',
  templateUrl: './regime-type-plan-comptable-update.component.html',
  styleUrls: ['./regime-type-plan-comptable.scss'],
})
export class RegimeTypePlanComptableUpdateComponent implements OnInit {
  regimeTypePlanComptable?: IRegimeTypePlanComptable;
  compteStructure?: ICompteStructure;
  isSaving?: boolean;

  typeplancomptables?: ITypePlanComptable[];
  typePlanComptableChoisi?: ITypePlanComptable;
  id_type_structure_connect?: number;
  id_structure_connect?: number;
  structurestypestructures?: IStructureTypeStructure[];
  structures?: IStructure[];
  comptes?: ICompte[];
  typestructureIds?: number[];
  isSavingRegime?: boolean;

  constructor(
    // protected jhiAlertService: JhiAlertService,
    protected regimeTypePlanComptableService: RegimeTypePlanComptableService,
    protected typePlanComptableService: TypePlanComptableService,
    protected compteService: CompteService,
    protected compteStructureService: CompteStructureService,
    // protected structureService: StructureSer,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.isSavingRegime = false;
    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; // L'Id du régime
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // L'Id Structure du régime
    // console.log('this.id_structure_connect ************ ', + this.id_structure_connect);
    this.typePlanComptableChoisi = new TypePlanComptable();
    this.structurestypestructures = [];
    this.structures = [];
    this.comptes = [];
    this.typestructureIds = [];

    this.activatedRoute.data.subscribe(({ regimeTypePlanComptable }) => {
      this.regimeTypePlanComptable = regimeTypePlanComptable;

      this.typePlanComptableService
        .query()
        /* .pipe(
                filter((mayBeOk: HttpResponse<ITypePlanComptable[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypePlanComptable[]>) => response.body)
            ) */
        .subscribe(
          (res: HttpResponse<ITypePlanComptable[]>) => {
            if (res.body) {
              this.typeplancomptables = res.body;
              if (this.regimeTypePlanComptable?.id !== undefined) {
                this.typePlanComptableChoisi = this.regimeTypePlanComptable.typePlanComptable;
              }
            }
          },
          (res: HttpErrorResponse) => this.onError(res.message)
        );
    });

    this.regimeTypePlanComptableService
      .queryStructureTypeStructure({ structureId: this.id_structure_connect })
      /* .pipe(
                filter((mayBeOk: HttpResponse<IStructureTypeStructure[]>) => mayBeOk.ok),
                map((response: HttpResponse<IStructureTypeStructure[]>) => response.body)
            ) */
      .subscribe(
        (res: HttpResponse<IStructureTypeStructure[]>) => {
          if (res.body) {
            this.structurestypestructures = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    // console.log('VOir regimeTypePlanComptable 1 ************ ', +this.regimeTypePlanComptable);
    this.isSaving = true;
    console.log('this.structurestypestructures ************ ', this.structurestypestructures);

    // this.regimeTypePlanComptable.typePlanComptable = this.typeplancomptableChoisi;
    // console.log('VOir regimeTypePlanComptable 2 ************ ', +this.regimeTypePlanComptable);
    if (this.regimeTypePlanComptable?.id !== undefined) {
      this.subscribeToSaveResponse(this.regimeTypePlanComptableService.update(this.regimeTypePlanComptable));
    } else {
      if (this.structurestypestructures) {
        this.typestructureIds = [];
        for (const sts of this.structurestypestructures) {
          if (sts?.typeStructure?.id && this.regimeTypePlanComptable) {
            this.typestructureIds.push(sts.typeStructure.id);
            this.regimeTypePlanComptable.typeStructureId = sts.typeStructure.id;
            this.subscribeToSaveResponse(this.regimeTypePlanComptableService.create(this.regimeTypePlanComptable));
          }
        }
      }

      // this.saveComptesStructure(); // MYC STAND-BY
    }
  }

  saveComptesStructure(): void {
    //    if(this.isSavingRegime)
    //    {
    /* INSERTION DANS COMPTE- STRUCTURE*/
    if (this.regimeTypePlanComptable?.typePlanComptable?.id) {
      this.compteService.findCompteByTypePlanComptable(this.regimeTypePlanComptable.typePlanComptable.id).subscribe(
        (res: HttpResponse<ICompte[]>) => {
          if (res.body) {
            this.comptes = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
    if (this.typestructureIds) {
      this.regimeTypePlanComptableService.queryStructures(this.typestructureIds).subscribe(
        (res: HttpResponse<IStructure[]>) => {
          if (res.body) {
            this.structures = res.body;
            console.log('this.structures ************ ', this.structures);
            /* PARCOURIR LA LISTE DES STRUCTURES SELON LE TYPE STRUCTURE */
            console.log('this.structures saveComptesStructure************ ', this.structures);
            console.log('this.comptes ************ ', this.comptes);
            for (const struct of this.structures) {
              /* PARCOURIR LA LISTE DES COMPTES SELON LE TYPE DE PLAN COMPTABLE */
              if (this.comptes) {
                for (const cpt of this.comptes) {
                  if (this.compteStructure) {
                    this.compteStructure.structureId = struct.id;
                    this.compteStructure.compte = cpt;
                    this.compteStructure.etat = 'ACTIVE';
                    this.compteStructureService.create(this.compteStructure);
                  }
                }
              }
            }
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }

    // }
  }

  tpcchoisi(tpc: ITypePlanComptable): void {
    if (this.regimeTypePlanComptable) {
      this.regimeTypePlanComptable.typePlanComptable = tpc;
    }
  }

  // getRegimeByTypeStruct(id_type_structure_connect) {}

  trackTypePlanComptableById(index: number, item: ITypePlanComptable): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRegimeTypePlanComptable>>): void {
    result
      .subscribe
      // (res: HttpResponse<IRegimeTypePlanComptable>) => this.onSaveSuccessRegime(),
      // (res: HttpErrorResponse) => this.onSaveErrorRegime()
      ();
  }

  protected onSaveSuccessRegime(): void {
    this.isSaving = false;
    this.isSavingRegime = true;
    console.log('this.isSavingRegime onSaveSuccessRegime************ ', this.isSavingRegime);
    this.previousState();
  }

  protected onSaveErrorRegime(): void {
    this.isSaving = false;
    this.isSavingRegime = false;
  }

  protected onError(errorMessage: string): void {
    errorMessage.toString;
  }
}
