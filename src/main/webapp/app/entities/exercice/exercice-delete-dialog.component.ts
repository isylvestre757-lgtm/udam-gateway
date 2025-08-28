import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ExerciceService } from './exercice.service';
import { EtatExercice, IExercice } from './model/exercice.model';

@Component({
  selector: 'jhi-exercice-delete-dialog',
  templateUrl: './exercice-delete-dialog.component.html',
})
export class ExerciceDeleteDialogComponent {
  exercice?: IExercice;

  constructor(protected exerciceService: ExerciceService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(deleExercice: IExercice): void {
    if (deleExercice.etat === EtatExercice.OUVERT) {
      /* this.eventManager.broadcast({
                name: 'exerciceListModification',
                content: 'Impossible de supprimer : Exercice déjà OUVERT'
            }); */
      this.activeModal.dismiss(true);
    } else {
      if (deleExercice.id) {
        this.exerciceService.delete(deleExercice.id).subscribe(response => {
          /* this.eventManager.broadcast({
                        name: 'exerciceListModification',
                        content: 'Impossible de supprimer cette exercice'
                    }); */
          this.activeModal.dismiss(true);
        }),
          /* this.eventManager.broadcast({
                    name: 'exerciceListModification',
                    content: 'Impossible de supprimer cette exercice'
                }); */
          this.activeModal.dismiss(true);
      }
    }
  }
}

@Component({
  selector: 'jhi-exercice-delete-popup',
  template: '',
})
export class ExerciceDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ exercice }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(ExerciceDeleteDialogComponent as Component, {
          size: 'lg',
          backdrop: 'static',
          centered: true,
        });
        this.ngbModalRef.componentInstance.exercice = exercice;
        this.ngbModalRef.result.then(
          result => {
            this.router.navigate([{ outlets: { popup: null } }, { replaceUrl: true, queryParamsHandling: 'merge' }]);
            // this.ngbModalRef = null;
          },
          reason => {
            /* this.router.navigate([
                            '/exercices',
                            { outlets: { popup: null } },
                            { replaceUrl: true, queryParamsHandling: 'merge' }
                        ]);*/
            //this.ngbModalRef = null;
          }
        );
      }, 0);
    });
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy() ************ ');
  }
}
