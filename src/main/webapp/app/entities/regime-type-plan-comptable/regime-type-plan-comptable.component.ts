import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, Observable, Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { RegimeTypePlanComptableService } from './regime-type-plan-comptable.service';
import { TypePlanComptableService } from '../type-plan-comptable/type-plan-comptable.service';
import { RegimeTypePlanComptableDeleteDialogComponent } from './regime-type-plan-comptable-delete-dialog.component';
import { NgbModalRef, NgbModal, NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { RegimeTypePlanComptableDialogComponent } from './regime-type-plan-comptable-dialog.component';
import { IRegimeTypePlanComptable } from './regime-type-plan-comptable.model';
import { ITypePlanComptable } from '../type-plan-comptable/model/type-plan-comptable.model';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { CompteRegimeService } from '../compte-regime/compte-regime.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { ICompteRegime } from '../compte-regime/compte-regime.model';

@Component({
  selector: 'jhi-regime-type-plan-comptable',
  templateUrl: './regime-type-plan-comptable.component.html',
  styleUrls: ['./regime-type-plan-comptable.scss'],
})
export class RegimeTypePlanComptableComponent implements OnInit {
  currentAccount: any;
  regimeTypePlanComptables?: IRegimeTypePlanComptable[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  totalItems: any;
  itemsPerPage: any;
  page: any;
  predicate?: string;
  previousPage: any;
  reverse?: string;
  typeplancomptable?: ITypePlanComptable[];
  radiotpc?: ITypePlanComptable[];
  isSaving?: boolean;
  regimeTypePlanComptable?: IRegimeTypePlanComptable;
  id_type_structure_connect?: number;
  id_structure_connect?: number;
  ngbModalRef?: NgbModalRef;

  ascending!: boolean;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    protected regimeTypePlanComptableService: RegimeTypePlanComptableService,
    protected typePlanComptableService: TypePlanComptableService,
    // protected parseLinks: JhiParseLinks,
    // protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    // protected eventManager: JhiEventManager,
    private stateStorageService: StateStorageService,
    protected compteRegimeService: CompteRegimeService,
    private modalService: NgbModal
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.routeData = this.activatedRoute.data.subscribe(data => {
      this.page = data.pagingParams.page;
      this.previousPage = data.pagingParams.page;
      this.reverse = data.pagingParams.ascending;
      this.predicate = data.pagingParams.predicate;
    });
  }
  /* ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  } */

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
    this.regimeTypePlanComptableService
      .queryByStructure({
        structureId: this.id_structure_connect,
      })
      .subscribe(
        (res: HttpResponse<IRegimeTypePlanComptable[]>) => {
          if (res.body) {
            this.paginateRegimeTypePlanComptables(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    this.typePlanComptableService.query().subscribe(
      (res: HttpResponse<ITypePlanComptable[]>) => {
        if (res.body) {
          this.typeplancomptable = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  loadPage(page: number): void {
    if (page !== this.previousPage) {
      this.previousPage = page;
      this.transition();
    }
  }

  transition(): void {
    this.router.navigate(['/regime-type-plan-comptable'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.sort(),
      },
    });
    this.loadAll();
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/regime-type-plan-comptable',
      {
        page: this.page,
        sort: this.sort(),
      },
    ]);
    this.loadAll();
  }

  ngOnInit(): void {
    this.initMessage();
    this.isSaving = false;
    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; // L'Id Type Structure du régime

    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // L'Id Structure du régime

    this.loadAll();
    /* this.accountService.identity().then(account => {
            this.currentAccount = account;
        }); */
    // this.registerChangeInRegimeTypePlanComptables();
  }

  /* ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    } */

  trackId(index: number, item: IRegimeTypePlanComptable): any {
    return item.id;
  }

  /* registerChangeInRegimeTypePlanComptables(): void {
        this.eventSubscriber = this.eventManager.subscribe('regimeTypePlanComptableAddSuccess', response => {
            this.loadAll();
        });

        this.eventSubscriber = this.eventManager.subscribe('regimeTypePlanComptableDelete', response => {
            this.onError(response.content);
            this.loadAll();
        });
    } */

  /* sort(): any {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    } */

  save(): void {
    this.isSaving = true;
    if (this.regimeTypePlanComptable) {
      this.regimeTypePlanComptable.typeStructureId = this.id_type_structure_connect;
      this.subscribeToSaveResponse(this.regimeTypePlanComptableService.create(this.regimeTypePlanComptable));
    }
  }

  /* delete(regimeTypePlanComptable: IRegimeTypePlanComptable): void {
    const modalRef = this.modalService.open(RegimeTypePlanComptableDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.adhesionPersonneMorale = adhesionPersonneMorale;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPage();
      } else {
        this.afficheMessage(reason, 'danger');
      }
    });
  } */

  deleteRegimeTypePlanComptable(regimeTypePlanComptable: IRegimeTypePlanComptable): void {
    if (regimeTypePlanComptable.typeStructureId && regimeTypePlanComptable?.typePlanComptable?.id) {
      this.compteRegimeService
        .findByTypeStructureAndTypePlanComptable(regimeTypePlanComptable.typeStructureId, regimeTypePlanComptable.typePlanComptable.id)
        .subscribe(
          (res: HttpResponse<ICompteRegime[]>) => {
            if (res.body === undefined) {
              const modalRef = this.modalService.open(RegimeTypePlanComptableDeleteDialogComponent, {
                size: 'lg',
                backdrop: 'static',
                centered: true,
              });
              modalRef.componentInstance.regimeTypePlanComptable = regimeTypePlanComptable;
              // unsubscribe not needed because closed completes on modal close
              /* modalRef.closed.subscribe(reason => {
                if (reason === 'deleted') {
                  this.loadPage();
                } else {
                  this.afficheMessage(reason, 'danger');
                }
              }); */

              /* this.ngbModalRef = this.modalService.open(RegimeTypePlanComptableDeleteDialogComponent as Component, {
                size: 'lg',
                backdrop: 'static',
              });
              this.ngbModalRef.componentInstance.regimeTypePlanComptable = regimeTypePlanComptable; */
              /* this.ngbModalRef.result.then(
                result => {
                  // this.ngbModalRef = null;
                  this.ngbModalRef?.dismiss();
                },
                reason => {
                  // this.ngbModalRef = null;
                  this.ngbModalRef?.dismiss();
                }
              ); */
            } else {
              this.afficheMessage('Impossible de supprimer cette ligne, des comptes sont associés à ce Plan comptable !', 'danger');
              // this.onError('Impossible de supprimer cette ligne, des comptes sont associés à ce Plan comptable !');
            }
          },
          (res: HttpErrorResponse) => {
            console.log('res ************ ', res);
          }
        );
    }
  }

  popupChoixComptable(): void {
    this.ngbModalRef = this.modalService.open(RegimeTypePlanComptableDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });

    this.ngbModalRef.result
      .then
      // result => {

      //   // this.ngbModalRef = null;
      //   this.ngbModalRef?.dismiss();
      // },
      // reason => {
      //   // this.ngbModalRef = null;
      //   this.ngbModalRef?.dismiss();
      // }
      ();

    this.ngbModalRef;
  }

  protected paginateRegimeTypePlanComptables(data: IRegimeTypePlanComptable[]): void {
    this.regimeTypePlanComptables = data;
  }

  protected onError(errorMessage: string): void {
    errorMessage.toString;
    // this.jhiAlertService.error(errorMessage, null, null);
  }

  protected onSuccess(infoMessage: string): void {
    infoMessage.toString;
    // this.jhiAlertService.info(infoMessage, null, null);
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRegimeTypePlanComptable>>): void {
    result
      .subscribe
      // (res: HttpResponse<IRegimeTypePlanComptable>) => this.onSaveSuccess(),
      // (res: HttpErrorResponse) => this.onSaveError()
      ();
  }

  /* protected sort(): string[] {
        const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
          result.push('id');
        }
        return result;
    } */

  protected sort(): string[] {
    let result: string[];
    result = [];
    if (this.predicate && this.reverse) {
      const trie = `${this.predicate},${this.reverse ? 'asc' : 'desc'}`;
      // trie = `${this.predicate},${(this.reverse ? 'asc' : 'desc')}`;
      // const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
      result = [trie];
      if (this.predicate !== 'id') {
        result.push('id');
      }
    }
    return result;
  }
}
