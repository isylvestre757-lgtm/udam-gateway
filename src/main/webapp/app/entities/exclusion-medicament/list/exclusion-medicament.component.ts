import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IMedicament } from 'app/shared/model/medicament.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { combineLatest, Observable, Subject, Subscription } from 'rxjs';
import { IExclusionMedicament } from '../exclusion-medicament.model';
import { ExclusionMedicamentService } from '../service/exclusion-medicament.service';
@Component({
  selector: 'jhi-exclusion-medicament',
  templateUrl: './exclusion-medicament.component.html',
  styleUrls: ['./exclusion-medicament.component.scss'],
})
export class ExclusionMedicamentComponent implements OnInit {
  currentAccount: any;
  gestionnaire!: IStructure;
  typeAssureur!: ITypeStructure;
  exclusionMedicament?: IExclusionMedicament | null;
  exclusionMedicaments?: IExclusionMedicament[] = [];
  medicaments: any[] = [];
  medicamentsAll: any[] = [];
  allItemsSelected = false;
  medicamentsExclus: number[] = [];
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
    protected exclusionMedicamentService: ExclusionMedicamentService,
    protected router: Router,
    protected modalService: NgbModal,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.exclusionMedicamentService
      .queryMedicaments({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IMedicament[]>) => {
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

    this.exclusionMedicamentService.queryTypeStructure().subscribe((res: HttpResponse<IStructureTypeStructure[]>) => {
      if (res.body) {
        console.log('resbody ', res.body);
        this.typeStructures = res.body;
        this.typeStructures = this.typeStructures.filter(
          typeStructure => typeStructure?.structure?.id === this.stateStorageService.getUserInfos().idStructure
        );
      }
    });
    this.filtrer = '';
  }

  transition(): void {
    this.router.navigate(['/exclusion-medicament'], {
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
    this.medicamentsExclus = [];
    this.exclusionMedicaments = [];
    this.handleNavigation();
  }

  /* registerChangeInExclusionMedicaments(): void {
    this.eventSubscriber = this.eventManager.subscribe('exclusionMedicamentListModification', (response: any) => this.loadPage());
  } */

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  choixTypeAssureur(): void {
    console.log('aaa', this.typeStructure?.typeStructure?.id, 'rr', this.stateStorageService.getUserInfos().idStructure);

    this.medicamentsExclus = [];
    this.exclusionMedicaments = [];
    for (const serv of this.medicaments) {
      serv.isChecked = false;
    }
    if (this.medicaments.length > 0) {
      this.exclusionMedicamentService
        .queryMedicamentExclus({
          gestionnaireId: this.stateStorageService.getUserInfos().idStructure,
          typeStructureId: this.typeStructure?.typeStructure?.id,
        })
        .subscribe((res: HttpResponse<IExclusionMedicament[]>) => {
          //  console.log("pp + ",res.body);
          if (res.body) {
            if (res?.body?.length > 0) {
              for (const serv of this.medicaments) {
                serv.isChecked = false;
                for (const s of res.body) {
                  if (this.typeStructure !== null) {
                    if (s?.medicament?.id === serv.id && s?.typeAssureur?.id === this.typeStructure?.typeStructure?.id) {
                      serv.isChecked = true;
                      if (s.medicament?.id !== undefined && s.medicament?.id !== null) {
                        this.medicamentsExclus.push(s.medicament?.id);
                        console.log(' this.medicamentsExclus', this.medicamentsExclus);
                        this.exclusionMedicaments?.push(s);
                        console.log(' this.exclusionMedicaments', this.exclusionMedicaments);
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
      this.afficheMessage('Vous devez dabord choisir le régime et cocher les Medicaments à exclure', 'error');
    } else {
      serv.isChecked = true;
      if (event.target.checked === true) {
        if (serv.id) {
          this.medicamentsExclus.push(serv.id);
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

        this.exclusionMedicament = {
          id: undefined,
          gestionnaire: this.gestionnaire,
          medicament: serv,
          typeAssureur: this.typeStructure.typeStructure,
        };
        this.subscribeToSaveResponse(this.exclusionMedicamentService.create(this.exclusionMedicament));
      } else {
        this.allItemsSelected = false;
        if (this.exclusionMedicaments) {
          for (let i = 0; i < this.exclusionMedicaments.length; i++) {
            if (this.exclusionMedicaments[i]?.medicament?.id === serv.id) {
              serv.isChecked = false;
              this.exclusionMedicament = this.exclusionMedicaments[i];
              if (this.exclusionMedicament.id !== undefined) {
                this.subscribeToDeleteResponse(this.exclusionMedicamentService.delete(this.exclusionMedicament.id));
                break;
              }
            }
          }
        }
      }
    }
  }

  selectAll(event: any): void {
    for (const serv of this.medicaments) {
      for (let i = 0; i < this.medicamentsExclus.length; i++) {
        if (this.medicamentsExclus[i] === serv.id) {
          this.medicamentsExclus.splice(i, 1);
          break;
        }
      }
    }
    if (event.target.checked === true) {
      for (const serv of this.medicaments) {
        serv.isChecked = true;
        this.medicamentsExclus.push(serv.id);
      }
    } else {
      for (const serv of this.medicaments) {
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

  protected paginateMedicaments(data: IMedicament[]): void {
    this.medicamentsAll = data;
    this.medicaments = [];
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

  protected onSuccess(data: IMedicament[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/exclusion-medicament'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    if (data) {
      this.medicamentsAll = data;
      this.medicaments = [];
      // if (this.typeService === undefined) {
      this.medicaments = this.medicamentsAll;
      //  }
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

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IExclusionMedicament>>): void {
    result.subscribe((res: HttpResponse<IExclusionMedicament>) => {
      if (res.body) {
        this.onSaveSuccess(res.body);
      }
    });
  }

  protected onSaveSuccess(es: IExclusionMedicament): void {
    this.isSaving = false;
    this.exclusionMedicaments?.push(es);
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected subscribeToDeleteResponse(result: Observable<HttpResponse<IExclusionMedicament>>): void {
    result.subscribe(
      (res: HttpResponse<IExclusionMedicament>) => this.onDeleteSuccess(),
      (res: HttpErrorResponse) => this.onDeleteError()
    );
  }

  protected onDeleteSuccess(): void {
    this.isSaving = false;
    for (const serv of this.medicaments) {
      if (serv.id === this.exclusionMedicament?.medicament?.id) {
        serv.isChecked = false;
        break;
      }
    }
    if (this.exclusionMedicaments) {
      for (let i = 0; i < this.exclusionMedicaments.length; i++) {
        if (this.exclusionMedicaments[i].id === this.exclusionMedicament?.id) {
          this.exclusionMedicaments.splice(i, 1);
          break;
        }
      }
    }
  }

  protected onDeleteError(): void {
    this.isSaving = false;
    for (const serv of this.medicaments) {
      if (serv.id === this.exclusionMedicament?.medicament?.id) {
        serv.isChecked = true;
        this.afficheMessage('Opération effectuée avec succès.', 'success');
      }
    }
  }
}
