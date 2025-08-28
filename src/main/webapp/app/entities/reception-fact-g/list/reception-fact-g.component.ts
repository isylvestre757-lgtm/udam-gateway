import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { NgbAlert, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { combineLatest, from, Subject } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime } from 'rxjs/operators';
import { SaisieFactGService } from 'app/entities/saisie-fact-g/service/saisie-fact-g.service';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from 'app/entities/localite';
import { TypeStructureService } from 'app/entities/type-structure';
import { userInfo } from 'os';
import { IUserInfos } from 'app/shared/model/userInfos';
import { Console, log } from 'console';
import { ReceptionFactGService } from '../service/reception-fact-g.service';

@Component({
  selector: 'jhi-reception-fact-g',
  templateUrl: './reception-fact-g.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class ReceptionFactGComponent implements OnInit {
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

  v_typeStructure?: number;
  structures?: IStructure[];
  structuresTypestructure?: IStructure[];
  typestructuresCategorie?: ITypeStructure[];
  factureGlobalesRecherchees?: IFactureGlobale[];
  v_structure?: number;

  prestataires?: IPrestataire[] | null;
  prestataire?: IPrestataire;
  typePrestataires?: ITypePrestataire[];
  typePrestataire?: ITypePrestataire;

  typeStructures?: ITypeStructure[] | null;
  typeStructureId?: number;

  fromDate?: string;
  toDate?: string;
  regions?: ILocalite[] | null;
  departements?: ILocalite[] | null;
  regionId?: number;
  departementId?: number;
  prestataireId?: number;
  userInfo?: IUserInfos;

  codeRoleMetier?: string;

  montantInferieur?: number;
  montantSuperieur?: number;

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
    protected modalService: NgbModal,
    protected localiteService: LocaliteService,
    protected typeStructureService: TypeStructureService,
    protected receptionFactGService: ReceptionFactGService
  ) {}

  ngOnInit(): void {
    this.userInfo = this.stateStorageService.getUserInfos();
    this.codeRoleMetier = this.userInfo.codeRoleMetier;
    this.handleNavigation();
    this.getRegions();
    this.getDepartement();
    this.getTypeStructuresPrestataire();
    this.loadPage();
  }

  /*recherche(): void {
    this.loadPage();
  }*/

  /*  searchFactureGlobale(): void {
    if (this.numberSearched !== undefined && this.numberSearched !== '') {
      this.factureGlobales = [];
      this.saisieFactGService
        .findByNumero({
          numero: this.numberSearched,
          etat: EtatFactureGlobale.ENVOYE,
          structureId: this.stateStorageService.getUserInfos().idStructure,
        })
        .subscribe((res: HttpResponse<IFactureGlobale>) => {
          console.log('res.body', res.body);
          this.factureGlobale = res.body;
          // this.factureGlobale?.push(this.factureGlobale);
          // console.log('!!!!!!!!!!!!!', this.factureGlobale);
        });
    }
  }*/

  getPrestataireByRegionAndTypeStructure(typeStructureId: any, regionId: any): void {
    console.log('   1..................... ', typeStructureId);
    console.log('   2..................... ', regionId);
    this.prestataires = [];

    if (typeStructureId !== undefined && (regionId === undefined || regionId === null)) {
      this.saisieFactGService.queryPrestataireByTypeStructure(typeStructureId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.prestataires = res.body;
        console.log(' this.prestataires', this.prestataires);
      });
    } else if ((typeStructureId === undefined || typeStructureId === null) && regionId !== undefined) {
      this.saisieFactGService.queryPrestataireByRegion(regionId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.prestataires = res.body;
        console.log(' this.prestataires', this.prestataires);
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
    console.log('   1..................... ', typeStructureId);
    console.log('   2..................... ', regionId);
    this.prestataires = [];
  }

  searchFactureGlobale(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    if (this.userInfo?.codeRoleMetier === 'SR') {
      this.regionId = this.userInfo.idRegion;
    }

    console.log(' StructureId ::::', this.id_structure_connect);
    console.log(' RegionId ::::', this.regionId);
    console.log(' TypseStructureId ::::', this.typeStructureId);
    console.log(' PrestataireId ::::', this.prestataireId);
    console.log(' Date Debut ::::', this.fromDate);
    console.log(' Date Fin ::::', this.toDate);
    console.log(' Montant Inférieur ::::', this.montantInferieur);
    console.log(' Montant Supérieur ::::', this.montantSuperieur);
    let mntInferieur = this.montantInferieur;
    let mntSuperieur = this.montantSuperieur;

    if (this.montantInferieur === undefined || this.montantInferieur === null) {
      mntInferieur = 0;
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

    if (this.montantSuperieur === undefined || this.montantSuperieur === null) {
      mntSuperieur = 0;
    }

    if (this.regionId === undefined || this.regionId === null) {
      this.regionId = 0;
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
          etat: EtatFactureGlobale.ENVOYE,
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
          etat: EtatFactureGlobale.ENVOYEAUSR,
        })
        .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
          this.isLoading = false;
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
          etat: EtatFactureGlobale.ENVOYE,
        })
        .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
          console.log('res', res);
          this.isLoading = false;
          console.log('resoooooooooooooooooo', res.body);
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        });
    }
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

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(10000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  trackId(index: number, item: IFactureGlobale): number {
    return item.id!;
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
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

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.factureGlobales = [];
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;

    if (this.userInfo !== null && this.userInfo !== undefined && this.userInfo.codeRoleMetier?.toUpperCase() === 'SR') {
      //console.log('BRAVOOOOOOOOO', this.userInfo);
      this.receptionFactGService
        .getFactureGlobaleByRegionId({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          regionId: this.userInfo.idRegion,
          structureId: this.userInfo.idStructure,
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
        .getFactureEnvoyeNiveauCentral({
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
          .getFactureEnvoye({
            page: pageToLoad - 1,
            size: this.itemsPerPage,
            structureId: this.id_structure_connect,
          })
          .subscribe(
            (res1: HttpResponse<IFactureGlobale[]>) => {
              this.isLoading = false;

              console.log('My fact env', res1.body);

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
      this.router.navigate(['/reception-fact-g'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.factureGlobales = data ?? [];

    if (this.userInfo !== null && this.userInfo !== undefined && this.userInfo.codeRoleMetier?.toUpperCase() === 'SR') {
      for (let index = 0; index < this.factureGlobales.length; index++) {
        const c = this.factureGlobales[index];
        if (c.estGratuit === false || c.assureur?.structure?.code !== 'INITIATIVE_GRATUITE_CSU') {
          this.factureGlobales.slice(index);
        }
      }
    } else if (this.userInfo !== null && this.userInfo !== undefined && this.userInfo.codeRoleMetier?.toUpperCase() === 'ASSUREURCSU') {
      for (let index = 0; index < this.factureGlobales.length; index++) {
        const c = this.factureGlobales[index];
        if (c.estGratuit === false || c.assureur?.structure?.code !== 'INITIATIVE_GRATUITE_CSU') {
          this.factureGlobales.slice(index);
        }
      }
    } else {
      for (let index = 0; index < this.factureGlobales.length; index++) {
        const c = this.factureGlobales[index];
        if (c.estGratuit === true || c.assureur?.structure?.code !== 'INITIATIVE_GRATUITE_CSU') {
          this.factureGlobales.slice(index);
        }
      }
    }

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
