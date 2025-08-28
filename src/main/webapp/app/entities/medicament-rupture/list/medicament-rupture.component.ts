import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Observable, Subject, Subscription } from 'rxjs';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { MedicamentRuptureService } from '../service/medicament-rupture.service';
import { IMedicament } from 'app/shared/model/medicament.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { AccountService } from 'app/core/auth/account.service';
import { IMedicamentRupture } from '../medicament-rupture.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

@Component({
  selector: 'jhi-medicament-rupture',
  templateUrl: './medicament-rupture.component.html',
  styleUrls: ['./medicament-rupture.component.scss'],
})
export class MedicamentRuptureComponent implements OnInit {
  currentAccount: any;
  gestionnaire!: IStructure;
  typeAssureur!: ITypeStructure;
  medicamentRupture?: IMedicamentRupture | null;
  medicamentRuptures?: IMedicamentRupture[] = [];
  medicaments: any[] = [];
  medicamentsAll: any[] = [];
  allItemsSelected = false;
  medicamentsRupts: number[] = [];
  isSaving?: boolean;
  structures?: IStructureTypeStructure[] = [];
  structure?: IStructureTypeStructure | null;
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
    protected medicamentRuptureService: MedicamentRuptureService,
    protected router: Router,
    protected modalService: NgbModal,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.medicamentRuptureService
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

    this.medicamentRuptureService.queryStructure().subscribe((res: HttpResponse<IStructureTypeStructure[]>) => {
      if (res.body) {
        this.structures = res.body;
        this.structures = this.structures.filter(
          structure => structure?.structure?.id === this.stateStorageService.getUserInfos().idStructure
        );
      }
    });
    this.filtrer = '';
  }

  transition(): void {
    this.router.navigate(['/medicament-rupture'], {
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
    this.medicamentsRupts = [];
    this.medicamentRuptures = [];
    this.handleNavigation();
  }

  /* registerChangeInMedicamentRuptures(): void {
    this.eventSubscriber = this.eventManager.subscribe('medicamentRuptureListModification', (response: any) => this.loadPage());
  } */

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  choixTypeAssureur(): void {
    console.log('this.structure?.structure?.id', this.structure?.id);
    console.log('this.stateStorageService.getUserInfos().idStructure', this.stateStorageService.getUserInfos().idStructure);

    this.medicamentsRupts = [];
    this.medicamentRuptures = [];
    for (const serv of this.medicaments) {
      serv.isChecked = false;
    }
    if (this.medicaments.length > 0) {
      this.medicamentRuptureService
        .queryMedicamentrupts({
          gestionnaireId: this.stateStorageService.getUserInfos().idStructure,
          typeStructureId: this.structure?.typeStructure?.id,
        })
        .subscribe((res: HttpResponse<IMedicamentRupture[]>) => {
          console.log('pp + ', res.body);
          if (res.body) {
            if (res?.body?.length > 0) {
              for (const serv of this.medicaments) {
                //  console.log("serv",serv)
                serv.isChecked = false;
                for (const s of res.body) {
                  // console.log("this.structure",this.structure)
                  if (this.structure !== null) {
                    //  console.log("s?.medicament?.id ",s?.medicament?.id,"serv.id",serv.id)
                    if (s?.medicament?.id === serv.id && s?.typeAssureur?.id === this.structure?.typeStructure?.id) {
                      serv.isChecked = true;
                      if (s.medicament?.id !== undefined && s.medicament?.id !== null) {
                        this.medicamentsRupts.push(s.medicament?.id);
                        console.log(' this.medicamentsRupts', this.medicamentsRupts);
                        this.medicamentRuptures?.push(s);
                        console.log(' this.medicamentRuptures', this.medicamentRuptures);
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
    console.log('this.structure', this.structure);
    if (this.structure === undefined || this.structure === null) {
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
          this.medicamentsRupts.push(serv.id);
        }
        console.log(this.stateStorageService.getUserInfos().idStructure);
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

        this.medicamentRupture = {
          id: undefined,
          gestionnaire: this.gestionnaire,
          medicament: serv,
          typeAssureur: this.structure.typeStructure,
        };
        this.subscribeToSaveResponse(this.medicamentRuptureService.create(this.medicamentRupture));
      } else {
        this.allItemsSelected = false;
        if (this.medicamentRuptures) {
          for (let i = 0; i < this.medicamentRuptures.length; i++) {
            if (this.medicamentRuptures[i]?.medicament?.id === serv.id) {
              serv.isChecked = false;
              this.medicamentRupture = this.medicamentRuptures[i];
              if (this.medicamentRupture.id !== undefined) {
                this.subscribeToDeleteResponse(this.medicamentRuptureService.delete(this.medicamentRupture.id));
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
      for (let i = 0; i < this.medicamentsRupts.length; i++) {
        if (this.medicamentsRupts[i] === serv.id) {
          this.medicamentsRupts.splice(i, 1);
          break;
        }
      }
    }
    if (event.target.checked === true) {
      for (const serv of this.medicaments) {
        serv.isChecked = true;
        this.medicamentsRupts.push(serv.id);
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
    if (this.structure !== undefined) {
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
      this.router.navigate(['/medicament-rupture'], {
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
      if (this.structure !== undefined) {
        this.choixTypeAssureur();
      }
      this.allItemsSelected = false;
    }

    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IMedicamentRupture>>): void {
    result.subscribe((res: HttpResponse<IMedicamentRupture>) => {
      if (res.body) {
        this.onSaveSuccess(res.body);
      }
    });
  }

  protected onSaveSuccess(es: IMedicamentRupture): void {
    this.isSaving = false;
    this.medicamentRuptures?.push(es);
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected subscribeToDeleteResponse(result: Observable<HttpResponse<IMedicamentRupture>>): void {
    result.subscribe(
      (res: HttpResponse<IMedicamentRupture>) => this.onDeleteSuccess(),
      (res: HttpErrorResponse) => this.onDeleteError()
    );
  }

  protected onDeleteSuccess(): void {
    this.isSaving = false;
    for (const serv of this.medicaments) {
      if (serv.id === this.medicamentRupture?.medicament?.id) {
        serv.isChecked = false;
        break;
      }
    }
    if (this.medicamentRuptures) {
      for (let i = 0; i < this.medicamentRuptures.length; i++) {
        if (this.medicamentRuptures[i].id === this.medicamentRupture?.id) {
          this.medicamentRuptures.splice(i, 1);
          break;
        }
      }
    }
  }

  protected onDeleteError(): void {
    this.isSaving = false;
    for (const serv of this.medicaments) {
      if (serv.id === this.medicamentRupture?.medicament?.id) {
        serv.isChecked = true;
        this.afficheMessage('Opération effectuée avec succès.', 'success');
      }
    }
  }
}
