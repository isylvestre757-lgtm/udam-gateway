import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IParrainageBeneficiaire } from './parrainage-beneficiaire.model';
import { ParrainageBeneficiaireService } from './parrainage-beneficiaire.service';

@Component({
  selector: 'jhi-parrainage-beneficiaire-delete-dialog',
  templateUrl: './parrainage-beneficiaire-delete-dialog.component.html',
})
export class ParrainageBeneficiaireDeleteDialogComponent {
  parrainageBeneficiaire?: IParrainageBeneficiaire;

  constructor(
    protected parrainageBeneficiaireService: ParrainageBeneficiaireService,
    public activeModal: NgbActiveModal,
    protected eventManager: JhiEventManager
  ) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(id: number): void {
    this.parrainageBeneficiaireService.delete(id).subscribe(response => {
      this.eventManager.broadcast({
        name: 'parrainageBeneficiaireListModification',
        content: 'Deleted an parrainageBeneficiaire',
      });
      this.activeModal.dismiss(true);
    });
  }
}

@Component({
  selector: 'jhi-parrainage-beneficiaire-delete-popup',
  template: '',
})
export class ParrainageBeneficiaireDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ parrainageBeneficiaire }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(ParrainageBeneficiaireDeleteDialogComponent as Component, {
          size: 'lg',
          backdrop: 'static',
        });
        this.ngbModalRef.componentInstance.parrainageBeneficiaire = parrainageBeneficiaire;
        this.ngbModalRef.result.then(
          result => {
            this.router.navigate(['/parrainage-beneficiaire', { outlets: { popup: null } }]);
            this.ngbModalRef = undefined;
          },
          reason => {
            this.router.navigate(['/parrainage-beneficiaire', { outlets: { popup: null } }]);
            this.ngbModalRef = undefined;
          }
        );
      }, 0);
    });
  }

  ngOnDestroy(): void {
    this.ngbModalRef = undefined;
  }
}
