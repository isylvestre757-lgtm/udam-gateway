import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, Subscription } from 'rxjs';

import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { debounceTime } from 'rxjs/operators';
import { ICompteBancaire } from 'app/entities/compte-bancaire/model/compte-bancaire.model';
import { CompteBancaireService } from 'app/entities/compte-bancaire/service/compte-bancaire.service';
import { CompteBancaireDeleteDialogComponent } from 'app/entities/compte-bancaire/delete/compte-bancaire-delete-dialog.component';

@Component({
  selector: 'jhi-compte-bancaire',
  templateUrl: './compte-bancaire.component.html',
})
export class CompteBancaireComponent implements OnInit {
  isLoading = false;
  isSaving = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  currentAccount: any;
  compteBancaires?: ICompteBancaire[];
  compteBancairesFiltres?: ICompteBancaire[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;

  id_structure_connect?: number;

  ngbModalRef?: NgbModalRef;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    protected compteBancaireService: CompteBancaireService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService,
    protected router: Router,
    private modalService: NgbModal
  ) {}

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(15000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  loadAll(): void {
    if (this.id_structure_connect) {
      this.compteBancaireService.getCompteBancaireByStructure(this.id_structure_connect).subscribe(
        (res: HttpResponse<ICompteBancaire[]>) => {
          if (res.body) {
            this.compteBancairesFiltres = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  ngOnInit(): void {
    this.initMessage();
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //L'Id Structure du régime
    this.loadAll();
  }

  trackId(index: number, item: ICompteBancaire): any {
    return item.id;
  }

  deleteCompteBancaire(compteBancaire: ICompteBancaire): void {
    console.log(' =======================', compteBancaire);
    this.ngbModalRef = this.modalService.open(CompteBancaireDeleteDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    this.ngbModalRef.componentInstance.compteBancaire = compteBancaire;
    this.ngbModalRef.result.then(
      result => {
        this.loadAll();
      },
      reason => {
        this.loadAll();
      }
    );

    this.ngbModalRef;
  }

  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'danger');
  }
}
