import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { combineLatest, Subject, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { CompteAssureurService } from '../service/compte-assureur.service';
import { CompteAssureurDeleteUserDialogComponent } from 'app/entities/compte-assureur/delete/compte-assureur-delete-user-dialog.component';
import { IUser } from 'app/admin/user-management/user-management.model';
import { IUserTab } from 'app/shared/model/userTab.model';
import { IUserInfos } from 'app/shared/model/userInfos';

@Component({
  selector: 'jhi-compte-assureur-list',
  templateUrl: './compte-assureur-list.component.html',
  styleUrls: ['./compte-assureur-list.component.scss'],
})
export class CompteAssureurListComponent implements OnInit {
  currentAccount: any;
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  previousPage: any;
  reverse: any;
  motCles?: string;
  personnes?: IUserInfos[];
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  id_structure_connect?: number;
  _success = new Subject<string>();
  comptes?: IUser[];
  ngbModalRefDelete?: NgbModalRef;

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;
  ngbModalRef?: NgbModalRef;

  constructor(
    protected compteAssureurService: CompteAssureurService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    private stateStorageService: StateStorageService,
    protected modalService: NgbModal
  ) {}
  refreshState(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  deleteUser(comptes: any): void {
    console.log('compte= ', comptes);
    this.ngbModalRefDelete = this.modalService.open(CompteAssureurDeleteUserDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    this.ngbModalRefDelete.componentInstance.compte = comptes;
    this.ngbModalRefDelete.componentInstance.personne = this.personnes;
    this.refreshState();
    this.ngbModalRefDelete.result.then(
      result => {
        this.refreshState();
        this.ngbModalRefDelete = undefined;
      },
      reason => {
        this.refreshState();
        this.ngbModalRefDelete = undefined;
      }
    );

    this.ngbModalRefDelete;
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    if (this.motCles) {
      /*this.compteAssureurService
            .queryPersonnesGestamByMotcles(this.motCles, {
                page: pageToLoad - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
        .subscribe(
          (res: HttpResponse<IUserInfos[]>) => {
            this.isLoading = false;
            this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
          },
          (res: HttpErrorResponse) => {
            this.isLoading = false;
            this.onError(res.message);
          }
        );*/
    }
  }

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
    this.motCles = '';
    this.initMessage();
    this.handleNavigation();
  }

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  recherche(): void {
    this.loadPage();
  }

  trackId(index: number, item: IUserTab): number | null {
    if (item.idUser) {
      item.actif;
      return item.idUser;
    } else {
      return null;
    }
  }

  previousState(): void {
    window.history.back();
  }

  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'error');
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected onSuccess(data: IUserTab[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.personnes = data ?? [];
    this.ngbPaginationPage = this.page;
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber, true);
      }
    });
  }
}
