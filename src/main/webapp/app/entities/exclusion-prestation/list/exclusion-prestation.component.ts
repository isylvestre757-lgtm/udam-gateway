import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { combineLatest, Observable, Subject, Subscription } from 'rxjs';
import { IExclusionPrestation } from '../exclusion-prestation.model';
import { ExclusionPrestationService } from '../service/exclusion-prestation.service';
import { IPrestationDTO } from '../../../shared/model/prestation.model';

@Component({
  selector: 'jhi-exclusion-prestation',
  templateUrl: './exclusion-prestation.component.html',
  styleUrls: ['./exclusion-prestation.component.scss'],
})
export class ExclusionPrestationComponent implements OnInit {
  currentAccount: any;
  gestionnaire!: IStructure;
  typeAssureur!: ITypeStructure;
  exclusionPrestation?: IExclusionPrestation | null;
  exclusionPrestations?: IExclusionPrestation[] = [];

  prestations: any[] = [];
  prestationsAll: any[] = [];
  allItemsSelected = false;
  prestationsExclus: number[] = [];
  isSaving?: boolean;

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
    protected exclusionPrestationService: ExclusionPrestationService,
    protected router: Router,
    protected modalService: NgbModal,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.exclusionPrestationService
      .queryPrestations({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IPrestationDTO[]>) => {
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

    this.exclusionPrestationService.queryTypeStructure().subscribe((res: HttpResponse<IStructureTypeStructure[]>) => {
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
    this.router.navigate(['/exclusion-prestation'], {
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
    this.prestationsExclus = [];
    this.exclusionPrestations = [];

    this.handleNavigation();
  }

  /* registerChangeInExclusionPrestations(): void {
    this.eventSubscriber = this.eventManager.subscribe('exclusionPrestationListModification', (response: any) => this.loadPage());
  } */

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  choixTypeAssureur(): void {
    console.log(this.typeStructure?.typeStructure?.id);
    this.prestationsExclus = [];
    this.exclusionPrestations = [];
    for (const serv of this.prestations) {
      serv.isChecked = false;
    }
    if (this.prestations.length > 0) {
      this.exclusionPrestationService
        .queryPrestationExclus({
          gestionnaireId: this.stateStorageService.getUserInfos().idStructure,
          typeStructureId: this.typeStructure?.typeStructure?.id,
        })
        .subscribe((res: HttpResponse<IExclusionPrestation[]>) => {
          //  console.log("pp + ",res.body);
          if (res.body) {
            if (res?.body?.length > 0) {
              for (const serv of this.prestations) {
                serv.isChecked = false;
                for (const s of res.body) {
                  if (this.typeStructure !== null) {
                    if (s?.prestation?.id === serv.id && s?.typeAssureur?.id === this.typeStructure?.typeStructure?.id) {
                      serv.isChecked = true;
                      if (s.prestation?.id !== undefined && s.prestation?.id !== null) {
                        this.prestationsExclus.push(s.prestation?.id);

                        console.log('    this.prestationsExclus', this.prestationsExclus);

                        this.exclusionPrestations?.push(s);

                        console.log(' this.exclusionPrestations', this.exclusionPrestations);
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
          this.prestationsExclus.push(serv.id);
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

        this.exclusionPrestation = {
          id: undefined,
          gestionnaire: this.gestionnaire,
          prestation: serv,
          typeAssureur: this.typeStructure.typeStructure,
        };
        this.subscribeToSaveResponse(this.exclusionPrestationService.create(this.exclusionPrestation));
      } else {
        this.allItemsSelected = false;
        if (this.exclusionPrestations) {
          for (let i = 0; i < this.exclusionPrestations.length; i++) {
            if (this.exclusionPrestations[i]?.prestation?.id === serv.id) {
              serv.isChecked = false;
              this.exclusionPrestation = this.exclusionPrestations[i];
              if (this.exclusionPrestation.id !== undefined) {
                this.subscribeToDeleteResponse(this.exclusionPrestationService.delete(this.exclusionPrestation.id));
                break;
              }
            }
          }
        }
      }
    }
  }

  selectAll(event: any): void {
    for (const serv of this.prestations) {
      for (let i = 0; i < this.prestationsExclus.length; i++) {
        if (this.prestationsExclus[i] === serv.id) {
          this.prestationsExclus.splice(i, 1);
          break;
        }
      }
    }
    if (event.target.checked === true) {
      for (const serv of this.prestations) {
        serv.isChecked = true;
        this.prestationsExclus.push(serv.id);
      }
    } else {
      for (const serv of this.prestations) {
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

  protected paginateServices(data: IPrestationDTO[]): void {
    this.prestationsAll = data;
    this.prestations = [];
    this.prestations = this.prestationsAll;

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

  protected onSuccess(data: IPrestationDTO[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/exclusion-prestation'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    if (data) {
      this.prestationsAll = data;
      this.prestations = [];
      this.prestations = this.prestationsAll;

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

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IExclusionPrestation>>): void {
    result.subscribe((res: HttpResponse<IExclusionPrestation>) => {
      if (res.body) {
        this.onSaveSuccess(res.body);
      }
    });
  }

  protected onSaveSuccess(es: IExclusionPrestation): void {
    this.isSaving = false;
    this.exclusionPrestations?.push(es);
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected subscribeToDeleteResponse(result: Observable<HttpResponse<IExclusionPrestation>>): void {
    result.subscribe(
      (res: HttpResponse<IExclusionPrestation>) => this.onDeleteSuccess(),
      (res: HttpErrorResponse) => this.onDeleteError()
    );
  }

  protected onDeleteSuccess(): void {
    this.isSaving = false;
    for (const serv of this.prestations) {
      if (serv.id === this.exclusionPrestation?.prestation?.id) {
        serv.isChecked = false;
        break;
      }
    }
    if (this.exclusionPrestations) {
      for (let i = 0; i < this.exclusionPrestations.length; i++) {
        if (this.exclusionPrestations[i].id === this.exclusionPrestation?.id) {
          this.exclusionPrestations.splice(i, 1);
          break;
        }
      }
    }
  }

  protected onDeleteError(): void {
    this.isSaving = false;
    for (const serv of this.prestations) {
      if (serv.id === this.exclusionPrestation?.prestation?.id) {
        serv.isChecked = true;
        this.afficheMessage('Opération effectuée avec succès.', 'success');
      }
    }
  }
}
