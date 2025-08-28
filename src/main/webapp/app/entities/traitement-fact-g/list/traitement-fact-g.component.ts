import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { NgbAlert, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { combineLatest, Subject } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime } from 'rxjs/operators';
import { SaisieFactGService } from 'app/entities/saisie-fact-g/service/saisie-fact-g.service';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { ILocalite } from 'app/shared/model/localite.model';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { LocaliteService } from 'app/entities/localite';
import { TypeStructureService } from 'app/entities/type-structure';
import { IUserInfos } from 'app/shared/model/userInfos';

@Component({
  selector: 'jhi-traitement-fact-g',
  templateUrl: './traitement-fact-g.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class TraitementFactGComponent implements OnInit {
  factureGlobales?: IFactureGlobale[];
  factureGlobale!: IFactureGlobale | null;

  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  typeMessage?: string;
  id_structure_connect?: number;
  assureur?: IMutuelle;

  fromDate?: string;
  toDate?: string;
  regions?: ILocalite[] | null;
  departements?: ILocalite[] | null;
  regionId?: number;
  departementId?: number;
  prestataireId?: number;
  typeStructures?: ITypeStructure[] | null;
  typeStructureId?: number;
  prestataires?: IPrestataire[] | null;
  prestataire?: IPrestataire;
  typePrestataires?: ITypePrestataire[];
  typePrestataire?: ITypePrestataire;
  montantInferieur?: number;
  montantSuperieur?: number;
  userInfo?: IUserInfos;
  codeRoleMetier?: string;

  _success = new Subject<string>();

  numberSearched?: string;

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  ngbPaginationPage = 1;

  motCles!: string;

  private CODE_REGION = 'RG';
  private CODE_CATEGORIE_PRESTATAIRE = 'PRESTATAIRE';

  constructor(
    protected saisieFactGService: SaisieFactGService,
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected localiteService: LocaliteService,
    protected typeStructureService: TypeStructureService,
    protected modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.userInfo = this.stateStorageService.getUserInfos();
    this.codeRoleMetier = this.userInfo.codeRoleMetier;

    //console.log('user', this.userInfo);

    this.handleNavigation();
    this.getRegions();
    this.getDepartement();
    this.getTypeStructuresPrestataire();
  }

  /*recherche(): void {
    this.loadPage();
  }*/

  getPrestataireByRegionAndTypeStructure(typeStructureId: any, regionId: any): void {
    this.prestataires = [];

    if (typeStructureId !== undefined && (regionId === undefined || regionId === null)) {
      this.saisieFactGService.queryPrestataireByTypeStructure(typeStructureId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.prestataires = res.body;
      });
    } else if ((typeStructureId === undefined || typeStructureId === null) && regionId !== undefined) {
      this.saisieFactGService.queryPrestataireByRegion(regionId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.prestataires = res.body;
      });
    } else if (typeStructureId !== undefined && regionId !== undefined) {
      this.saisieFactGService
        .queryPrestataireRegionAndTypeStructure(typeStructureId, regionId)
        .subscribe((res: HttpResponse<IPrestataire[]>) => {
          // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
          this.prestataires = res.body;
        });
    }
  }

  getPrestataireByDepartementAndTypeStructure(typeStructureId: any, regionId: any): void {
    /*     console.log('   1..................... ', typeStructureId);
    console.log('   2..................... ', regionId); */
    this.prestataires = [];
  }

  getRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
      //  this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      this.regions = res.body;
    });
  }

  getDepartement(): void {
    this.localiteService.findLocalitesByRattachement(this.userInfo!.idRegion!).subscribe((res: HttpResponse<ILocalite[]>) => {
      //  this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      this.departements = res.body;
    });
  }

  getTypeStructuresPrestataire(): void {
    this.typeStructureService.findByCodeCategorie(this.CODE_CATEGORIE_PRESTATAIRE).subscribe((res: HttpResponse<ITypeStructure[]>) => {
      // this.typeStructures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      this.typeStructures = res.body;
    });
  }

  searchFactureGlobale(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    /* console.log(' StructureId ::::', this.id_structure_connect);
    console.log(' RegionId ::::', this.regionId);
    console.log(' TypseStructureId ::::', this.typeStructureId);
    console.log(' PrestataireId ::::', this.prestataireId);
    console.log(' Date Debut ::::', this.fromDate);
    console.log(' Date Fin ::::', this.toDate);
    console.log(' Montant Inférieur ::::', this.montantInferieur);
    console.log(' Montant Supérieur ::::', this.montantSuperieur); */

    let mntInferieur = this.montantInferieur;
    let mntSuperieur = this.montantSuperieur;

    if (this.montantInferieur === undefined || this.montantInferieur === null) {
      mntInferieur = 0;
    }

    if (this.montantSuperieur === undefined || this.montantSuperieur === null) {
      mntSuperieur = 0;
    }

    if (this.regionId === undefined || this.regionId === null) {
      this.regionId = 0;
    }

    if (this.departementId === undefined || this.departementId === null) {
      this.departementId = 0;
    }

    if (this.fromDate === undefined || this.fromDate === null) {
      this.fromDate = '';
    }

    if (this.toDate === undefined || this.toDate === null) {
      this.toDate = '';
    }

    if (this.typeStructureId === undefined || this.typeStructureId === null) {
      this.typeStructureId = 0;
    }

    if (this.prestataireId === undefined || this.prestataireId === null) {
      this.prestataireId = 0;
    }
    this.handleNavigation();
    if (this.userInfo?.codeRoleMetier === 'SR') {
      this.saisieFactGService
        .filterFactureGlobalesSR({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          // sort: this.sort(),
          structureId: this.id_structure_connect,
          prestataireId: this.prestataireId,
          departementId: this.departementId,
          typeStructureId: this.typeStructureId,
          dateDebut: this.fromDate,
          dateFin: this.toDate,
          montantInferieur: mntInferieur,
          montantSuperieur: mntSuperieur,
          etat: EtatFactureGlobale.RECEPTIONNE,
        })
        .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
          console.log('res', res);
          this.isLoading = false;
          console.log('resoooooooooooooooooo', res.body);
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        });
    } else if (this.userInfo?.codeRoleMetier === 'ASSUREURCSU') {
      this.saisieFactGService
        .filterFactureGlobalesNC({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          // sort: this.sort(),
          structureId: this.id_structure_connect,
          prestataireId: this.prestataireId,
          regionId: this.regionId,
          typeStructureId: this.typeStructureId,
          dateDebut: this.fromDate,
          dateFin: this.toDate,
          montantInferieur: mntInferieur,
          montantSuperieur: mntSuperieur,
          etat: EtatFactureGlobale.RECEPTIONNE,
        })
        .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
          console.log('res', res);
          this.isLoading = false;
          console.log('resoooooooooooooooooo', res.body);
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        });
    } else {
      this.saisieFactGService
        .filterFactureGlobales({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          // sort: this.sort(),
          structureId: this.id_structure_connect,
          prestataireId: this.prestataireId,
          regionId: this.regionId,
          typeStructureId: this.typeStructureId,
          dateDebut: this.fromDate,
          dateFin: this.toDate,
          montantInferieur: mntInferieur,
          montantSuperieur: mntSuperieur,
          etat: EtatFactureGlobale.RECEPTIONNE,
        })
        .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
          console.log('res', res);
          this.isLoading = false;
          console.log('resoooooooooooooooooo', res.body);
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        });
    }
  }

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(10000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  clear(): void {
    this.regionId = undefined;
    this.departementId = undefined;
    this.typeStructureId = undefined;
    this.prestataireId = undefined;
    this.toDate = '';
    this.fromDate = '';
    this.montantInferieur = undefined;
    this.montantSuperieur = undefined;
    this.loadPage();
  }

  trackId(index: number, item: IFactureGlobale): number {
    return item.id!;
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  /* loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.factureGlobales = [];
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    // console.log(' this.id_structure_connect=!!!',  this.id_structure_connect);
    if (this.id_structure_connect !== undefined) {
      this.saisieFactGService.findAssureurByStructure(this.id_structure_connect).subscribe(
        (res: HttpResponse<IMutuelle>) => {
          if (res.body) {
            this.assureur = res.body;
          }

          if (this.assureur) {
            this.saisieFactGService
              .getFactureReceptionne({
                page: pageToLoad - 1,
                size: this.itemsPerPage,
                assureurId: this.assureur.id,
              })
              .subscribe(
                (res1: HttpResponse<IFactureGlobale[]>) => {
                  this.isLoading = false;
                  this.onSuccess(res1.body, res1.headers, pageToLoad, !dontNavigate);
                },
                (res1: HttpErrorResponse) => {
                  this.isLoading = false;
                  this.onError();
                }
              );
          }
        },
        (res: HttpErrorResponse) => {
          this.onError();
        }
      );
    }
  }*/

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.factureGlobales = [];
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    // console.log(' this.id_structure_connect=!!!',  this.id_structure_connect);

    if (this.userInfo !== null && this.userInfo !== undefined && this.userInfo.codeRoleMetier?.toUpperCase() === 'SR') {
      this.saisieFactGService
        .queryByRegionId({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          structureId: this.id_structure_connect,
          regionId: this.userInfo.idRegion,
        })
        .subscribe(
          (res1: HttpResponse<IFactureGlobale[]>) => {
            this.isLoading = false;
            this.onSuccess(res1.body, res1.headers, pageToLoad, !dontNavigate);
          },
          (res1: HttpErrorResponse) => {
            this.isLoading = false;
            this.onError();
          }
        );
    } else if (this.userInfo !== null && this.userInfo !== undefined && this.userInfo.codeRoleMetier?.toUpperCase() === 'ASSUREURCSU') {
      this.saisieFactGService
        .queryByNiveauCentralId({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          structureId: this.id_structure_connect,
        })
        .subscribe(
          (res1: HttpResponse<IFactureGlobale[]>) => {
            this.isLoading = false;
            this.onSuccess(res1.body, res1.headers, pageToLoad, !dontNavigate);
          },
          (res1: HttpErrorResponse) => {
            this.isLoading = false;
            this.onError();
          }
        );
    } else {
      if (this.id_structure_connect !== undefined) {
        this.saisieFactGService
          .getFactureReceptionne({
            page: pageToLoad - 1,
            size: this.itemsPerPage,
            structureId: this.id_structure_connect,
          })
          .subscribe(
            (res1: HttpResponse<IFactureGlobale[]>) => {
              this.isLoading = false;
              this.onSuccess(res1.body, res1.headers, pageToLoad, !dontNavigate);
            },
            (res1: HttpErrorResponse) => {
              this.isLoading = false;
              this.onError();
            }
          );
      }
    }
  }

  protected onSuccess(data: IFactureGlobale[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    console.log(' this.totalItems ', this.totalItems);
    this.page = page;
    if (navigate) {
      this.router.navigate(['/traitement-fact-g'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.factureGlobales = data ?? [];

    // this.factIndivGensRecherchees = data ?? [];
    console.log(' this.page', this.page);
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const sort = ['asc', 'desc'];
      //const sort = (params.get('sort') ?? data['defaultSort']).split(',');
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
