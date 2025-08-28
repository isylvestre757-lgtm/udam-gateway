// import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { HttpResponse } from '@angular/common/http';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { FormBuilder } from '@angular/forms';
import { combineLatest } from 'rxjs';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { IInfosPrestataire } from 'app/shared/model/infos-prestataire';
import { IInfosConventionPaquetBen } from 'app/shared/model/infos-convention-paquetBen.model';
import { IPaquetSoinUnitePrestation } from 'app/entities/paquet-soin-service-offert/paquet-soin-unite-prestation.model';
import { IUnitePrestation, UnitePrestation } from 'app/shared/model/unite-prestation.model';
import { UniteprestationPrestationService } from 'app/entities/uniteprestation-prestation';
import { IPrestation } from 'app/entities/forfait/prestation.model';
import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';

@Component({
  templateUrl: './convention-paquet-unite-prestation.component.html',
})
export class ConventionPaquetPrestationComponent implements OnInit {
  @Input() paquetBenef?: IInfosConventionPaquetBen;
  @Output() clickevent = new EventEmitter<string>();

  unitePs?: IPaquetSoinUnitePrestation[];
  unitePsPrestation?: IUniteprestationPrestation[];
  prestation?: IPrestation[];
  isLoading = false;

  @Output() @Input() prestationNonChoisi?: IPrestation[];

  constructor(
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    protected fb: FormBuilder,
    protected conventionService: ConventionService,
    protected uniteprestationPrestationService: UniteprestationPrestationService,
    private stateStorageService: StateStorageService,
    public activeModal: NgbActiveModal
  ) {}

  ngOnInit(): void {
    this.unitePs = [];
    this.unitePsPrestation = [];
    if (this.prestationNonChoisi === null || this.prestationNonChoisi === undefined || this.prestationNonChoisi.length < 0) {
      this.prestationNonChoisi = [];
    }

    console.log(this.paquetBenef);

    if (this.paquetBenef !== null && this.paquetBenef !== undefined) {
      this.loadUnite(this.paquetBenef);
    } else {
      this.closeError();
    }
  }

  addUnite(event: any, unite: IPaquetSoinUnitePrestation): void {
    console.log('event', event.target.checked);
    if (!event.target.checked) {
      unite.unitePrestation!.isChecked = false;
      unite.prestations?.forEach(e => {
        e.isChecked = false;
        this.prestationNonChoisi?.push(e);
      });
    } else {
      unite.unitePrestation!.isChecked = true;
      unite.prestations?.forEach(e => {
        e.isChecked = true;

        if (this.prestationNonChoisi!.length >= 0) {
          for (let i = 0; i < this.prestationNonChoisi!.length; i++) {
            if (this.prestationNonChoisi![i].id === e.id) {
              this.prestationNonChoisi!.splice(i, 1);
            }
          }
        }
      });
    }
  }

  addPrest(event: any, prest: IPrestation): void {
    if (!event.target.checked) {
      prest.isChecked = false;
      this.prestationNonChoisi?.push(prest);
    } else {
      prest.isChecked = true;
      for (let i = 0; i < this.prestationNonChoisi!.length; i++) {
        if (this.prestationNonChoisi![i].id === prest.id) {
          this.prestationNonChoisi!.splice(i, 1);
        }
      }
    }
  }

  closeOtherPrest(unite: IPaquetSoinUnitePrestation): void {
    this.unitePs?.forEach(e => {
      if (e.uniteId !== unite.uniteId) {
        e.showPrestation = false;
      }
    });
  }

  loadPrestation(event: any, unite: IPaquetSoinUnitePrestation): void {
    unite.showPrestation = !unite.showPrestation;
    this.closeOtherPrest(unite);

    //unite.showPrestation = !unite.showPrestation;
  }

  close(): void {
    this.clickevent.emit('Succès');
    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('Succès');
  }

  closeError(): void {
    this.clickevent.emit('error');

    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('error');
  }

  savePrestation(): void {
    console.log('nbcb', this.prestationNonChoisi);

    if (this.prestationNonChoisi!.length > 0) {
      this.close();
    } else {
      this.closeError();
    }
  }

  loadUnite(paquetBen: IInfosConventionPaquetBen): void {
    this.conventionService.queryUniteByPaquet({ paquetSoinId: paquetBen.idPs }).subscribe(res => {
      if (res.body) {
        this.unitePs = res.body;
        this.unitePs.forEach(e => {
          e.isChecked = true;
          e.showPrestation = false;
          this.uniteprestationPrestationService.queryPrestationsByUnite(e.uniteId!).subscribe(result => {
            if (result.body) {
              e.prestations = result.body;
              e.prestations.forEach(prest => {
                prest.isChecked = true;
              });
            }
          });
        });
      }
    });
  }
}
