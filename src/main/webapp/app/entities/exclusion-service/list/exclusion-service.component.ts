import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeService } from 'app/shared/model/type-service.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { combineLatest, Observable, Subject, Subscription } from 'rxjs';
import { IExclusionService } from '../exclusion-service.model';
import { ExclusionServiceService } from '../service/exclusion-service.service';
@Component({
  selector: 'jhi-exclusion-service',
  templateUrl: './exclusion-service.component.html',
  styleUrls: ['./exclusion-service.component.scss'],
})
export class ExclusionServiceComponent implements OnInit {
  currentAccount: any;
  gestionnaire!: IStructure;
  typeAssureur!: ITypeStructure;
  exclusionService?: IExclusionService | null;
  exclusionServices?: IExclusionService[] = [];

  typeservices?: ITypeService[] | null;
  serviceOfferts: any[] = [];
  serviceOffertsAll: any[] = [];
  allItemsSelected = false;
  serviceOffertsExclus: number[] = [];
  isSaving?: boolean;

  typeService?: ITypeService | null;

  typeStructures?: IStructureTypeStructure[] = [];
  typeStructure?: IStructureTypeStructure | null;

  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  eventSubscriber?: Subscription;
  eventManager: any;
  filtrer: any;

  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();
  reverse: any;
  previousPage: any;

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    private stateStorageService: StateStorageService,
    protected exclusionServiceService: ExclusionServiceService,
    protected router: Router,
    protected modalService: NgbModal,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.exclusionServiceService
      .queryServices({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IServiceOffert[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );

    this.accountService.identity().subscribe((account: any) => {
      this.currentAccount = account;
    });
    this.exclusionServiceService.queryTypeServices().subscribe((res: HttpResponse<ITypeService[]>) => {
      this.typeservices = res.body;
    });

    this.exclusionServiceService.queryTypeStructure().subscribe((res: HttpResponse<IStructureTypeStructure[]>) => {
      if (res.body) {
        this.typeStructures = res.body;
        this.typeStructures = this.typeStructures.filter(
          typeStructure => typeStructure?.structure?.id === this.stateStorageService.getUserInfos().idStructure
        );
      }
    });
    this.filtrer = '';
  }

  transition(): void {
    this.router.navigate(['/exclusion-service'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    });
    this.loadPage();
  }

  ngOnInit(): void {
    this.isSaving = false;
    this.serviceOffertsExclus = [];
    this.exclusionServices = [];
    this.handleNavigation();
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  choixTypeAssureur(): void {
    console.log(this.typeStructure?.typeStructure?.id);
    this.serviceOffertsExclus = [];
    this.exclusionServices = [];
    for (const serv of this.serviceOfferts) {
      serv.isChecked = false;
    }
    if (this.serviceOfferts.length > 0) {
      this.exclusionServiceService
        .queryServiceExclus({
          gestionnaireId: this.stateStorageService.getUserInfos().idStructure,
          typeStructureId: this.typeStructure?.typeStructure?.id,
        })
        .subscribe((res: HttpResponse<IExclusionService[]>) => {
          //  console.log("pp + ",res.body);
          if (res.body) {
            if (res?.body?.length > 0) {
              for (const serv of this.serviceOfferts) {
                serv.isChecked = false;
                for (const s of res.body) {
                  if (this.typeStructure !== null) {
                    if (s?.serviceOffert?.id === serv.id && s?.typeAssureur?.id === this.typeStructure?.typeStructure?.id) {
                      serv.isChecked = true;
                      if (s.serviceOffert?.id !== undefined && s.serviceOffert?.id !== null) {
                        this.serviceOffertsExclus.push(s.serviceOffert?.id);

                        console.log('    this.serviceOffertsExclus', this.serviceOffertsExclus);

                        this.exclusionServices?.push(s);

                        console.log(' this.exclusionServices', this.exclusionServices);
                      }
                    }
                  }
                }
              }
            }
          }
        });
    }
  }

  add(event: any, serv: any): void {
    console.log(this.typeStructure);
    if (this.typeStructure === undefined || this.typeStructure === null) {
      if (event.target.checked === true) {
        event.target.checked = false;
      } else {
        event.target.checked = true;
      }
      this.afficheMessage('Vous devez dabord choisir le régime et cocher les services à exclure', 'error');
    } else {
      serv.isChecked = true;
      if (event.target.checked === true) {
        if (serv.id) {
          this.serviceOffertsExclus.push(serv.id);
        }
        console.log(this.stateStorageService.getUserInfos().idTypeStructure);
        this.isSaving = true;
        this.typeAssureur = {
          id: this.stateStorageService.getUserInfos().idTypeStructure,
          code: '',
          libelle: '',
          categorie: undefined,
        };

        this.gestionnaire = {
          id: this.stateStorageService.getUserInfos().idStructure,
          code: '',
          libelle: '',
          type: this.typeAssureur,
        };

        this.exclusionService = {
          id: undefined,
          gestionnaire: this.gestionnaire,
          serviceOffert: serv,
          typeAssureur: this.typeStructure.typeStructure,
        };
        this.subscribeToSaveResponse(this.exclusionServiceService.create(this.exclusionService));
      } else {
        this.allItemsSelected = false;
        if (this.exclusionServices) {
          for (let i = 0; i < this.exclusionServices.length; i++) {
            if (this.exclusionServices[i]?.serviceOffert?.id === serv.id) {
              serv.isChecked = false;
              this.exclusionService = this.exclusionServices[i];
              if (this.exclusionService.id !== undefined) {
                this.subscribeToDeleteResponse(this.exclusionServiceService.delete(this.exclusionService.id));
                break;
              }
            }
          }
        }
      }
    }
  }

  selectAll(event: any): void {
    for (const serv of this.serviceOfferts) {
      for (let i = 0; i < this.serviceOffertsExclus.length; i++) {
        if (this.serviceOffertsExclus[i] === serv.id) {
          this.serviceOffertsExclus.splice(i, 1);
          break;
        }
      }
    }
    if (event.target.checked === true) {
      for (const serv of this.serviceOfferts) {
        serv.isChecked = true;
        this.serviceOffertsExclus.push(serv.id);
      }
    } else {
      for (const serv of this.serviceOfferts) {
        serv.isChecked = false;
      }
    }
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

  protected paginateServices(data: IServiceOffert[]): void {
    this.serviceOffertsAll = data;
    this.serviceOfferts = [];
    if (this.typeService === undefined) {
      this.serviceOfferts = this.serviceOffertsAll;
    }
    if (this.typeStructure !== undefined) {
      this.choixTypeAssureur();
    }
    this.allItemsSelected = false;
  }
  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected onSuccess(data: IServiceOffert[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/exclusion-service'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    if (data) {
      this.serviceOffertsAll = data;
      this.serviceOfferts = [];
      if (this.typeService === undefined) {
        this.serviceOfferts = this.serviceOffertsAll;
      }
      if (this.typeStructure !== undefined) {
        this.choixTypeAssureur();
      }
      this.allItemsSelected = false;
    }

    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IExclusionService>>): void {
    result.subscribe((res: HttpResponse<IExclusionService>) => {
      if (res.body) {
        this.onSaveSuccess(res.body);
      }
    });
  }

  protected onSaveSuccess(es: IExclusionService): void {
    this.isSaving = false;
    this.exclusionServices?.push(es);
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected subscribeToDeleteResponse(result: Observable<HttpResponse<IExclusionService>>): void {
    result.subscribe(
      (res: HttpResponse<IExclusionService>) => this.onDeleteSuccess(),
      (res: HttpErrorResponse) => this.onDeleteError()
    );
  }

  protected onDeleteSuccess(): void {
    this.isSaving = false;
    for (const serv of this.serviceOfferts) {
      if (serv.id === this.exclusionService?.serviceOffert?.id) {
        serv.isChecked = false;
        break;
      }
    }
    if (this.exclusionServices) {
      for (let i = 0; i < this.exclusionServices.length; i++) {
        if (this.exclusionServices[i].id === this.exclusionService?.id) {
          this.exclusionServices.splice(i, 1);
          break;
        }
      }
    }
  }

  protected onDeleteError(): void {
    this.isSaving = false;
    for (const serv of this.serviceOfferts) {
      if (serv.id === this.exclusionService?.serviceOffert?.id) {
        serv.isChecked = true;
        this.afficheMessage('Opération effectuée avec succès.', 'success');
      }
    }
  }
}
