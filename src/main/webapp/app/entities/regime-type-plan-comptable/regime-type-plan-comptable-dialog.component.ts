import { Component, OnInit } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { RegimeTypePlanComptableService } from './regime-type-plan-comptable.service';
import { TypePlanComptableService } from 'app/entities/type-plan-comptable';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { IRegimeTypePlanComptable, RegimeTypePlanComptable } from './regime-type-plan-comptable.model';
import { ITypePlanComptable } from '../type-plan-comptable/model/type-plan-comptable.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';

@Component({
  selector: 'jhi-regime-type-plan-comptable-dialog',
  templateUrl: './regime-type-plan-comptable-dialog.component.html',
})
export class RegimeTypePlanComptableDialogComponent implements OnInit {
  regimeTypePlanComptable?: IRegimeTypePlanComptable;
  id_structure_connect?: number;
  typePlanComptables?: ITypePlanComptable[];
  typePlanComptableSelected?: boolean;
  typeStructures?: ITypeStructure[];
  typeStructure?: ITypeStructure;
  isSaving?: boolean;

  constructor(
    protected regimeTypePlanComptableService: RegimeTypePlanComptableService,
    public activeModal: NgbActiveModal,
    protected typePlanComptableService: TypePlanComptableService,
    protected stateStorageService: StateStorageService // protected jhiAlertService: JhiAlertService, // protected eventManager: JhiEventManager
  ) {}

  ngOnInit(): void {
    this.regimeTypePlanComptable = new RegimeTypePlanComptable();
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // L'Id Structure du régime
    this.typePlanComptableSelected = false;
    this.typePlanComptableService.query().subscribe(
      (res: HttpResponse<ITypePlanComptable[]>) => {
        if (res.body) {
          this.typePlanComptables = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    this.regimeTypePlanComptableService
      .queryStructureTypeStructure({ structureId: this.stateStorageService.getUserInfos().idStructure })
      .subscribe(
        (res: HttpResponse<IStructureTypeStructure[]>) => {
          this.typeStructures = [];
          if (res.body) {
            for (const strctTypeStructure of res.body) {
              if (strctTypeStructure.typeStructure !== undefined) {
                this.typeStructures.push(strctTypeStructure.typeStructure);
              }
            }
            console.log('  ------------------------------------------------', this.typeStructures);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
  }

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  previousState(): void {
    window.history.back();
  }

  confirmRegimeTypePanComptable(): void {
    console.log(' !!!!!!!!!!!!!!!!!!!!!!!!!!!!!');
    if (this.regimeTypePlanComptable?.typeStructureId !== undefined && this.regimeTypePlanComptable.typePlanComptable !== undefined) {
      this.subscribeToSaveResponse(this.regimeTypePlanComptableService.create(this.regimeTypePlanComptable));
      this.activeModal.dismiss(true);
    }
  }

  getSelectedTypePlanComptable(type: ITypePlanComptable): void {
    console.log(' ################### ', type);
    if (this.regimeTypePlanComptable) {
      this.regimeTypePlanComptable.typePlanComptable = type;
      this.regimeTypePlanComptable.gestionnaireId = this.id_structure_connect;
    }
  }

  choixTypeAssureur(typeStructure: ITypeStructure): void {
    console.log(' §§§§§§§§§§§§§§§ ', typeStructure);
    if (this.regimeTypePlanComptable) {
      this.regimeTypePlanComptable.typeStructureId = this.typeStructure?.id;
    }
  }

  protected onError(errorMessage: string): void {
    console.log(' ################### ', errorMessage);
    // this.jhiAlertService.error(errorMessage, null, null);
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRegimeTypePlanComptable>>): void {
    result.subscribe(
      (res: HttpResponse<IRegimeTypePlanComptable>) => {
        res.status;
        this.onSaveSuccess();
      },
      (res: HttpErrorResponse) => {
        if (res.error.errorKey === 'idRTPCexists') {
          // this.jhiAlertService.error(res.error.title, null, null);
        }

        this.onSaveError();
      }
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;

    /*  this.eventManager.broadcast({
            name: 'regimeTypePlanComptableAddSuccess',
            content: 'Ajout RegimeTypePlanComptable réussie!'
        }); */

    /* this.jhiAlertService.info(
            'Le plan comptable ' +
                this.regimeTypePlanComptable.typePlanComptable.code +
                ' a été choisi pour le régime ' +
                this.typeStructure.code +
                ' !',
            null,
            null
        ); */
  }
}
