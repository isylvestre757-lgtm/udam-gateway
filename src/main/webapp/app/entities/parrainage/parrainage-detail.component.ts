import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { IParrainage } from './parrainage.model';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import * as moment from 'moment';
import { IParrain } from '../parrain/parrain.model';
import { ParrainService } from '../parrain/parrain.service';
import { ParrainageService } from './parrainage.service';
import { JhiAlertService } from 'ng-jhipster';
import { filter, map } from 'rxjs/operators';
import { IBeneficiaireSunu, BeneficiaireSunu } from 'app/shared/model/beneficiaire-sunu.model';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IAdhesion } from 'app/shared/model/adhesion.model';
import { BeneficiaireSunuService } from './beneficiaire-sunu.service';
import { log } from 'node:console';
import { NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AddBeneficiaireDialogComponent } from './add-beneficiaire-dialog.component';
import { Beneficiaire } from '../beneficiaire/beneficiaire.model';
import Swal from 'sweetalert2';
import { IBeneficiaire } from '../beneficiaire/beneficiaire.model';
//import { BeneficiaireSunuService } from '../beneficiaire-sunu';

@Component({
  selector: 'jhi-parrainage-detail',
  templateUrl: './parrainage-detail.component.html',
})
export class ParrainageDetailComponent implements OnInit {
  parrainage?: IParrainage | null;
  isSaving?: boolean;

  parrains?: IParrain[];
  dateParrainage?: string | null;

  beneficiaireSunus?: IBeneficiaireSunu[];
  beneficiaireSunusRenseigne?: IBeneficiaireSunu[];
  id_structure_connect?: number;
  codeStructure?: any;

  assure?: IAdhesion;

  page: any;
  pageSize?: number;

  modalRef?: NgbModalRef;
  listAjouter?: Beneficiaire[] = [];
  sizeBeneficiaire?: number;
  idDept?: number;

  constructor(
    protected jhiAlertService: JhiAlertService,
    protected parrainageService: ParrainageService,
    protected parrainService: ParrainService,
    protected beneficiaireSunuService: BeneficiaireSunuService,
    protected activatedRoute: ActivatedRoute,
    protected confirmationDialogService: ConfirmationDialogService,
    private stateStorageService: StateStorageService,
    protected modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.page = 1;
    this.pageSize = 5;
    this.beneficiaireSunus = [];
    this.listAjouter = [];

    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.codeStructure = this.stateStorageService.getUserInfos().codeStructure;
    this.isSaving = false;

    this.activatedRoute.data.subscribe(({ parrainage }) => {
      this.parrainage = parrainage;
      this.sizeBeneficiaire = this.parrainage!.nombreBeneficiaire;
      this.idDept = this.parrainage!.idDepartement;
      this.dateParrainage = this.parrainage!.dateParrainage != null ? this.parrainage!.dateParrainage.format(DATE_TIME_FORMAT) : null;
    });

    console.log(' 1111 ::::::::::::::::', this.parrainage);
    console.log(' 2222 ::::::::::::::::', this.beneficiaireSunus);
  }

  addNewBenef(): void {
    this.modalRef = this.modalService.open(AddBeneficiaireDialogComponent, {
      size: 'xl',
      backdrop: 'static',
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.list = this.listAjouter ? [...this.listAjouter] : [];
    contentComponentInstance.idDept = this.idDept;

    contentComponentInstance.clickevent.subscribe((event: { type: string; data: any }) => {
      this.isSaving = false;
      if (event.type === 'success ajout') {
        this.listAjouter = [...event.data];
        console.log('Liste mise à jour dans le parent:', this.listAjouter);
        Swal.fire('Succès', 'Bénéficiaire ajouté avec succès', 'success');
      }
    });
  }

  updateBeneficiaire(beneficiaire: IBeneficiaire): void {
    this.modalRef = this.modalService.open(AddBeneficiaireDialogComponent, {
      size: 'xl',
      backdrop: 'static',
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.beneficiaire = beneficiaire;
    contentComponentInstance.list = this.listAjouter ? [...this.listAjouter] : [];
    contentComponentInstance.idDept = this.idDept;

    contentComponentInstance.clickevent.subscribe((event: { type: string; data: any }) => {
      this.isSaving = false;
      if (event.type === 'success ajout') {
        this.listAjouter = [...event.data];
        console.log('Liste mise à jour dans le parent:', this.listAjouter);
        Swal.fire('Succès', 'Bénéficiaire modifié avec succès', 'success');
      }
    });
  }

  deleteBeneficiaire(index: number): void {
    Swal.fire({
      title: 'Êtes-vous sûr?',
      text: 'Vous ne pourrez pas revenir en arrière!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer!',
      cancelButtonText: 'Annuler',
    }).then(result => {
      if (result.isConfirmed) {
        this.listAjouter!.splice(index, 1);
        Swal.fire('Supprimé!', 'Le bénéficiaire a été supprimé.', 'success');
      }
    });
  }

  getBenefiniciaireSunuByParrainage(parrainageId: number): void {
    this.beneficiaireSunuService.findBeneficiairesByParainage({ parrainageId: this.parrainage!.id }).subscribe(
      (res: HttpResponse<IBeneficiaireSunu[]>) => {
        if (res.body) {
          this.beneficiaireSunus = res.body;
        }

        let nbrBeneficiaireNonValide;
        if (this.beneficiaireSunus !== undefined && this.beneficiaireSunus !== null) {
          nbrBeneficiaireNonValide = this.parrainage!.nombreBeneficiaire! - this.beneficiaireSunus.length;
        } else {
          nbrBeneficiaireNonValide = this.parrainage!.nombreBeneficiaire;
        }

        if (nbrBeneficiaireNonValide) {
          for (let i = 0; i < nbrBeneficiaireNonValide; i++) {
            this.beneficiaireSunus!.push(new BeneficiaireSunu());
          }
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    console.log(' LISTE BENEFS 1 ::::::::::::::::', this.parrainage!.beneficiaireSunus);
    console.log(' LISTE BENEFS 2 ::::::::::::::::', this.beneficiaireSunus);
    this.beneficiaireSunusRenseigne = [];

    /*for (const benef of this.beneficiaireSunus!) {
      if (benef.codeAssure !== undefined && benef.codeAssure !== null) {
        this.parrainageService.findAdhesionByStructureAndCodeAssure(this.id_structure_connect!, benef.codeAssure).subscribe(
          (res: HttpResponse<IAdhesion>) => {
            if (res.body) {
              this.assure = res.body;
            }

            if (this.assure !== undefined && this.assure !== null) {
              console.log(' LISTE BENEFS ::::::::::::::::', this.beneficiaireSunus);
              //this.parrainage.dateParrainage = this.dateParrainage != null ? moment(this.dateParrainage, DATE_TIME_FORMAT) : null;

              this.beneficiaireSunusRenseigne!.push(benef);
            }
          },
          (res: HttpErrorResponse) => {
            this.jhiAlertService.error("Veuillez vérifier que l'assuré est bien enrgistrée dans la mutuelle.", null, undefined);
          }
        );
      }
    }*/

    for (const benef of this.listAjouter!) {
      benef.regionId = this.parrainage!.idRegion;
      benef.departementId = this.parrainage!.idDepartement;
    }

    console.log(' List Beneficiaire dem', this.listAjouter);
    //this.parrainage!.beneficiaireSunus = this.beneficiaireSunusRenseigne;

    this.confirmationDialogService
      .confirm('Confirmation validation parrainage..', 'Etes vous sûr de bien vouloir valider ce parrainge ?')
      .then(confirmed => {
        if (confirmed) {
          if (this.parrainage!.id !== undefined) {
            this.parrainage!.codeMutuelle = this.codeStructure;
            this.parrainage!.beneficiaireSunus = this.beneficiaireSunus;
            this.parrainage!.beneficiaires = this.listAjouter;
            this.parrainage!.structureId = this.id_structure_connect;
            this.subscribeToSaveResponse(this.parrainageService.validation(this.parrainage!));
          } else {
            this.subscribeToSaveResponse(this.parrainageService.create(this.parrainage!));
          }
        }
      })
      .catch(() => console.log('Vous avez fermé la boite de dialog en cliquant sur ESC ou en cliquant or de la boite !'));

    //this.parrainage!.beneficiaireSunus = this.beneficiaireSunusRenseigne;
  }

  verifAllFieldBeneficiaire(): boolean {
    if (
      this.beneficiaireSunus!.every(
        benef =>
          benef.nom !== undefined &&
          benef.nom !== null &&
          benef.prenom !== undefined &&
          benef.prenom !== null &&
          benef.telephone !== undefined &&
          benef.telephone !== null
      )
    ) {
      console.log('Tous les champs sont renseignés');
      this.beneficiaireSunusRenseigne = this.beneficiaireSunus;
      return true;
    }

    console.log(this.beneficiaireSunus);
    console.log('Tous les champs ne sont pas renseignés');

    return false;
  }

  trackParrainById(index: number, item: IParrain): any {
    return item.id;
  }

  countNbrBeneficiaire(): any {
    // return new Array(this.parrainage!.nombreBeneficiaire);
    return 1;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IParrainage>>): void {
    result.subscribe(
      (res: HttpResponse<IParrainage>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
    Swal.fire('Succès', 'Parrainage validé avec succès', 'success');
  }

  protected onSaveError(): void {
    this.isSaving = false;
    Swal.fire('Erreur', 'Parrainage non validé', 'error');
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null, undefined);
  }
}
