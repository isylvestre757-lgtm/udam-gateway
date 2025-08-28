import { DatePipe } from '@angular/common';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { LocaliteService } from 'app/entities/localite';
import { IStructure } from 'app/shared/model/structure.model';
import { combineLatest, Subject, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { AssureurService } from '../service/assureur.service';
import { ILocalite } from 'app/shared/model/localite.model';

@Component({
  selector: 'jhi-assureur',
  templateUrl: './assureur.component.html',
  styleUrls: ['./assureur.component.scss'],
})
export class AssureurComponent implements OnInit {
  structures?: IStructure[];
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  id_structure_connect?: number;

  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  currentAccount: any;
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  previousPage: any;
  reverse: any;

  regions?: ILocalite[];

  departement?: ILocalite;
  departements?: ILocalite[];
  localitesDept?: ILocalite[];

  communes?: ILocalite[];
  localitesCommune?: ILocalite[];

  regionId?: number;
  departementId?: number;
  communeId?: number;
  motCles?: string;

  searchContainer?: boolean;

  private CODE_REGION = 'RG';
  private CODE_DEPARTEMENT = 'DP';
  private CODE_COMMUNE = 'CM';

  constructor(
    public datepipe: DatePipe,
    protected assureurService: AssureurService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    protected stateStorageService: StateStorageService,
    protected accountService: AccountService,
    protected localiteService: LocaliteService
  ) {}

  ngOnInit(): void {
    this.searchContainer = false;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
    this.motCles = '';
    this.accountService.identity().subscribe(account => {
      this.currentAccount = account;
    });

    this.getRegions();
    //this.getDepartements();
    //this.getCommunes();
    this.handleNavigation();
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    if (this.id_structure_connect !== undefined) {
      console.log('this.id_structure_connect', this.id_structure_connect);
      this.assureurService
        .queryStructurePagination(this.id_structure_connect, {
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          //sort: this.sort(),
        })
        .subscribe(
          (res: HttpResponse<IStructure[]>) => {
            this.isLoading = false;
            this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
          },
          (res: HttpErrorResponse) => {
            this.isLoading = false;
            this.onError(res.message);
          }
        );
    }
  }

  reload(): void {
    this.regionId = undefined;
    this.departementId = undefined;
    this.communeId = undefined;
    this.departements = [];
    this.communes = [];
    this.getDepartementByRegion(this.regionId);
    this.getCommunesByDepartement(this.regionId, this.departementId);
    console.log('refresh');
    this.loadPage();
  }

  transition(): void {
    this.router.navigate(['/assureur'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    });
    this.loadPage();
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

  trackId(index: number, item: IStructure): number {
    return item.id!;
  }

  getRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
      (res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.regions = res.body;
        }

        //  this.regions.sort((a, b) => a.libelle.localeCompare(b.libelle));
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getDepartementByRegion(idRegion: number | undefined): void {
    this.motCles = '';
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    if (idRegion) {
      this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
        (res: HttpResponse<ILocalite[]>) => {
          if (res.body) {
            this.departements = res.body;
            //  this.departements.sort((a, b) => a.libelle.localeCompare(b.libelle));
            this.departementId = undefined;
            this.communes = [];
            this.communeId = undefined;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
      if (this.id_structure_connect) {
        this.assureurService.findStructuresByGestionnaireAndRegion(this.id_structure_connect, idRegion).subscribe(
          (resList: HttpResponse<IStructure[]>) => {
            if (resList.body) {
              this.structures = resList.body;
            }

            //  this.structures.sort((a, b) => a.libelle.localeCompare(b.libelle));
          },
          (resList: HttpErrorResponse) => this.onError(resList.message)
        );
      }
    } else {
      this.departementId = undefined;
      this.communeId = undefined;
      this.loadPage();
    }
  }

  getDepartements(): void {
    this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe(
      (res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.departements = res.body;
          if (this.departements.length > 0) {
            //      this.departements.sort((a, b) => a.libelle.localeCompare(b.libelle));
          }
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getCommunes(): void {
    this.localiteService.findLocalitesByType(this.CODE_COMMUNE).subscribe(
      (res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.communes = res.body;
        }
        /* if (this.communes.length > 0) {
                  this.communes.sort((a, b) => a.libelle.localeCompare(b.libelle));
              }*/
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getCommunesByDepartement(idRegion: number | undefined, idDepartement: number | undefined): void {
    this.motCles = '';
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    if (idDepartement) {
      this.localiteService.findLocalitesByRattachement(idDepartement).subscribe(
        (res: HttpResponse<ILocalite[]>) => {
          if (res.body) {
            this.communes = res.body;
            //  this.communes.sort((a, b) => a.libelle.localeCompare(b.libelle));
            this.communeId = undefined;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
      if (this.id_structure_connect) {
        this.assureurService.findStructuresByGestionnaireAndDepartement(this.id_structure_connect, idDepartement).subscribe(
          (resList: HttpResponse<IStructure[]>) => {
            if (resList.body) {
              this.structures = resList.body;
            }

            //  this.structures.sort((a, b) => a.libelle.localeCompare(b.libelle));
          },
          (resList: HttpErrorResponse) => this.onError(resList.message)
        );
      }
    } else {
      this.communeId = undefined;
      this.getDepartementByRegion(idRegion);
    }
  }

  getStructuresByCommune(idRegion: number | undefined, idDepartement: number | undefined, idCommune: number | undefined): void {
    this.motCles = '';
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    if (idCommune && this.id_structure_connect) {
      this.assureurService.findStructuresByGestionnaireAndCommune(this.id_structure_connect, idCommune).subscribe(
        (resList: HttpResponse<IStructure[]>) => {
          if (resList.body) {
            this.structures = resList.body;
          }

          //    this.structures.sort((a, b) => a.libelle.localeCompare(b.libelle));
        },
        (resList: HttpErrorResponse) => this.onError(resList.message)
      );
    } else {
      this.communeId = undefined;
      this.getCommunesByDepartement(idRegion, idDepartement);
    }
  }

  getStructuresByMotsCles(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    if (this.motCles && this.id_structure_connect) {
      this.assureurService.findStructuresByGestionnaireAndMotcles(this.id_structure_connect, this.motCles).subscribe(
        (resList: HttpResponse<IStructure[]>) => {
          if (resList.body) {
            this.structures = resList.body;
          }

          //    this.structures.sort((a, b) => a.libelle.localeCompare(b.libelle));
        },
        (resList: HttpErrorResponse) => this.onError(resList.message)
      );
      this.regionId = undefined;
      this.departementId = undefined;
      this.communeId = undefined;
    }
  }

  trackRegionById(index: number, item: ILocalite): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  trackDepartementById(index: number, item: ILocalite): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  trackCommuneById(index: number, item: ILocalite): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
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

  protected onSuccess(data: IStructure[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.structures = data ?? [];
    console.log('####structure', this.structures);
    this.ngbPaginationPage = this.page;
  }

  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'error');
    this.ngbPaginationPage = this.page ?? 1;
  }
}
