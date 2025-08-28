import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { combineLatest, Observable } from 'rxjs';
import { NgbAlert, NgbModal, NgbModalRef, NgbNavChangeEvent } from '@ng-bootstrap/ng-bootstrap';

import { IBeneficiaire } from '../beneficiaire.model';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { BeneficiaireService } from '../service/beneficiaire.service';
import * as XLSX from 'xlsx';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import * as dayjs from 'dayjs';
import { CotisationService } from 'app/entities/cotisation/service/cotisation.service';
import { ErreurImportation, IErreurImportation } from 'app/shared/model/erreur-importation';
import { IStatistiqueImportation, StatistiqueImportation } from 'app/shared/model/statistiques-importation';
import { IResponse } from 'app/shared/model/response.model';
import Swal from 'sweetalert2';
import { StatistiqueImportationComponent } from 'app/entities/beneficiaire/popup/statistique-importation';
import { DatePipe } from '@angular/common';
import { IBeneficiaireCotisation } from 'app/shared/model/beneficiaireCotisation.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeStructureService } from 'app/entities/type-structure/type-structure.service';
import { ILocalite } from 'app/shared/model/localite.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { LocaliteService } from 'app/entities/localite';
import { AssureurService } from 'app/entities/assureur/service/assureur.service';
import { IStructure } from 'app/shared/model/structure.model';
import { IModelToDownload } from 'app/shared/model/i-model-to-download.model';
import { IModelToDownloadAJour } from 'app/shared/model/i-model-to-download-a-jour.model';
import { UserInfo } from 'os';
import { UserInfos } from 'app/shared/model/userInfos';
import { IModelNational } from 'app/shared/model/i-model_national.model';
import { get } from 'http';
import { forkJoin } from 'rxjs';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

//import { BeneficiaireService } from 'app/entities/beneficiaireNonAJour/service/beneficiaire.service';

//import { IBeneficiaire } from '../../beneficiaire/beneficiaire.model';

@Component({
  selector: 'jhi-beneficiaire',
  templateUrl: './beneficiaire.component.html',
})
export class BeneficiaireAjourComponent implements OnInit {
  beneficiaires?: IBeneficiaireCotisation[] = [];
  beneficiaireNonAjour?: IBeneficiaire[] = [];
  allBeneficiaires?: IBeneficiaire[] = [];
  beneficiaireAEcheance?: IBeneficiaire[] = [];
  beneficiaireEnAttente?: IBeneficiaire[] = [];
  beneficiaireRejete?: IBeneficiaire[] = [];
  isLoading = false;
  totalItems = 0;
  totalItemsBenefAjour = 0;
  totalItemsBenefNonAjour = 0;
  totalItemsBenefAEcheance = 0;
  totalItemsBenefEnAttente = 0;
  totalItemsBenefRejete = 0;
  itemsPerPage = 25;
  page?: number;
  pageAjour?: number;
  pageNonAjour?: number;
  pageAEcheance?: number;
  pageEnAttente?: number;
  pageRejete?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  adhesion?: IAdhesion;
  beneficiaire?: IBeneficiaire;
  roleMetier?: string = '';
  //Variables pour les fichiers Excels
  fileName?: string;
  file?: File;
  isSaving = false;
  arrayBuffer: any;
  isImport = false;
  statistiqueImportation?: IStatistiqueImportation;
  erreurs?: IErreurImportation[];

  //Model du list a exporté
  listToExport?: IModelToDownload[];
  listToExportNational: IModelNational[] = [];
  varModel?: IModelToDownload;
  listAJourToExport?: IModelToDownloadAJour[];
  typeAssureurList?: ITypeStructure[] = [];

  nbreLigne = 0;
  nbreLigneEchec = 0;
  cotisationId?: any;
  nbreLigneImporte = 0;
  listErreur?: string[];
  errorsMsg?: string = 'Veuillez faire une recherche, la liste est vide !';

  idA?: number;

  //Recherche
  code?: string;
  nom?: string;
  prenom?: string;
  adresse?: string;
  numeroPiece?: string;
  typePiece?: string;
  motClesAll?: string;
  motClesAJour?: string;
  motClesNonAJour?: string;
  motClesAEcheance?: string;
  motClesEnAttente?: string;
  motClesRejete?: string;
  dateDebut?: string;
  dateFin?: string;
  typeBeneficiaireAll?: string | null = null;
  typeBeneficiaireAJour?: string | null = null;
  typeBeneficiaireNonAJour?: string | null = null;
  typeBeneficiaireAEcheance: string | null = null;
  typeBeneficiaireEnAttente: string | null = null;
  typeBeneficiaireRejete: string | null = null;
  typeBeneficiaireList?: ITypeBeneficiaire[];

  communeAll?: string | null = null;
  typeAssureurAll?: number | null = null;
  communeAJour?: string | null = null;
  communeNonAJour?: string;
  communeAEcheance?: string;
  communeEnAttente?: string;
  communeRejete?: string;
  structureConnecte?: IStructure;
  departement?: ILocalite;
  communes?: ILocalite[];

  regions: ILocalite[] = [];
  departements: ILocalite[] = [];

  regionselected?: number | null = null;
  departementselected?: number | null = null;
  regionselectedAjour?: number | null = null;
  departementselectedAjour?: number | null = null;
  regionselectedNonAJour?: number | null = null;
  departementselectedNonAJour?: number | null = null;
  regionselectedAecheance?: number | null = null;
  departementselectedAecheance?: number | null = null;
  regionselectedEnAttente?: number | null = null;
  departementselectedEnAttente?: number | null = null;
  regionselectedRejeter?: number | null = null;
  departementselectedRejeter?: number | null = null;

  //Today
  today = dayjs();
  idd: any;

  data: any;

  countAEcheance?: number;

  countEnAttente?: number;

  countRejete?: number;

  clickExport?: boolean = false;

  //import des modals
  modalRef?: NgbModalRef;
  id_structure_connect?: number;

  currentstructure?: UserInfos;
  structureCSU?: IStructure;

  region?: string;
  departementBen?: string;

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  private CODE_REGION = 'RG';

  constructor(
    private stateStorageService: StateStorageService,
    protected beneficiaireService: BeneficiaireService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    private datePipe: DatePipe,
    protected adhesionService: AdhesionService,
    protected cotisationService: CotisationService,
    private http: HttpClient,
    private typeBeneficiaireService: TypeBeneficiaireService,
    private localiteService: LocaliteService,
    private assureurService: AssureurService,
    private typeStructureService: TypeStructureService,
  ) { }

  ngOnInit(): void {
    this.motClesAll = '';
    this.motClesNonAJour = '';
    this.motClesAJour = '';
    this.roleMetier = this.stateStorageService.getUserInfos().codeRoleMetier;
    this.activatedRoute.data.subscribe(({ beneficiaire }) => {
      this.idd = beneficiaire;
    });

    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.currentstructure = this.stateStorageService.getUserInfos();
    if (this.currentstructure.codeTypeStructure === 'SRMSD') {
      console.log('SRMSD structure');

      this.beneficiaireService.getStructureCSU('CSU').subscribe(
        (res: HttpResponse<IStructure>) => {
          if (res.body) {
            this.structureCSU = res.body;

            this.handleNavigation();
            this.getCountBeneficiaireAEcheance();
            this.getCountBeneficiaireEnAttente();
            this.getCountBeneficiaireRejete();
            this.getAllTypeBenef();
            this.getTypeStructures();
            this.getStructure();
          } else {
            console.error('❌ Aucune structure trouvée pour le code CSU');
            // Option 1 : afficher une alerte à l'utilisateur

            // Option 2 : naviguer vers une autre page
            this.router.navigate(['/erreur-structure']);

            // Option 3 : mettre un comportement de secours
            // this.structureCSU = { id: 0, nom: 'Structure par défaut' };
            // ... ne pas appeler les méthodes dépendantes
          }
        },
        error => {
          console.error('Erreur HTTP lors de la récupération de la structure CSU', error);
        }
      );
    } else {
      // Pour les autres types de structure, on peut appeler directement
      this.handleNavigation();
      this.getCountBeneficiaireAEcheance();
      this.getCountBeneficiaireEnAttente();
      this.getCountBeneficiaireRejete();
      this.getAllTypeBenef();
      this.getStructure();
    }

    if (this.currentstructure.codeStructure === 'CSU') {
      this.getAllRegions();
    } else {
      this.getDepartementByRegion(this.currentstructure.idRegion!);
    }

    /* this.loadAllBeneficiaire(1);
    this.getCountBeneficiaireAEcheance();
    this.getCountBeneficiaireEnAttente();
    this.getCountBeneficiaireRejete();
    this.loadBeneficiaireNonAJour(1);
    this.loadBeneficiaireAEcheance(1);
    this.loadBeneficiaireEnAttente(1);
    this.loadBeneficiaireRejete(1);
    this.getStructure();
    this.handleNavigation(); */
  }

  loadBeneficiaireNonAJour(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = this.pageNonAjour ?? this.pageNonAjour ?? 1;
    if (this.motClesNonAJour === undefined) {
      this.motClesNonAJour = '';
    }
    if (this.typeBeneficiaireNonAJour === undefined) {
      this.typeBeneficiaireNonAJour = null;
    }
    if (this.communeNonAJour === undefined) {
      this.communeNonAJour = '';
    }

    if (
      this.currentstructure!.codeTypeStructure === 'SRMSD' &&
      (this.regionselectedNonAJour === undefined || this.regionselectedNonAJour === null)
    ) {
      this.regionselectedNonAJour = this.currentstructure!.idRegion;
    }

    if (
      this.motClesNonAJour !== undefined &&
      this.motClesNonAJour !== '' &&
      this.motClesNonAJour !== null &&
      (this.typeBeneficiaireNonAJour === undefined || this.typeBeneficiaireNonAJour === '' || this.typeBeneficiaireNonAJour === null) &&
      (this.communeNonAJour === undefined || this.communeNonAJour === '' || this.communeNonAJour === null) &&
      (this.regionselectedNonAJour === undefined || this.regionselectedNonAJour === null) &&
      (this.departementselectedNonAJour === undefined || this.departementselectedNonAJour === null)
    ) {
      this.searchBeneficiaireNonaJourByMotCle(this.motClesNonAJour, page!, pageToLoad, dontNavigate);
      //this.searchBeneficiaireAllInList(this.motClesAll);
    } else if (
      this.typeBeneficiaireNonAJour !== undefined &&
      this.typeBeneficiaireNonAJour !== '' &&
      this.typeBeneficiaireNonAJour !== null &&
      (this.motClesNonAJour === undefined || this.motClesNonAJour === '' || this.motClesNonAJour === null) &&
      (this.communeNonAJour === undefined || this.communeNonAJour === '' || this.communeNonAJour === null) &&
      (this.regionselectedNonAJour === undefined || this.regionselectedNonAJour === null) &&
      (this.departementselectedNonAJour === undefined || this.departementselectedNonAJour === null)
    ) {
      this.searchBeneficiaireNonaJourByType(this.typeBeneficiaireNonAJour, page!, pageToLoad, dontNavigate);
    } else if (
      this.communeNonAJour !== undefined &&
      this.communeNonAJour !== '' &&
      this.communeNonAJour !== null &&
      (this.typeBeneficiaireNonAJour === undefined || this.typeBeneficiaireNonAJour === '' || this.typeBeneficiaireNonAJour === null) &&
      (this.motClesNonAJour === undefined || this.motClesNonAJour === '' || this.motClesNonAJour === null) &&
      (this.regionselectedNonAJour === undefined || this.regionselectedNonAJour === null) &&
      (this.departementselectedNonAJour === undefined || this.departementselectedNonAJour === null)
    ) {
      this.searchBeneficiaireNonaJourByCommune(this.communeNonAJour, page!, pageToLoad, dontNavigate);
    } else if (
      (this.communeNonAJour === undefined || this.communeNonAJour === '' || this.communeNonAJour === null) &&
      (this.typeBeneficiaireNonAJour === undefined || this.typeBeneficiaireNonAJour === '' || this.typeBeneficiaireNonAJour === null) &&
      (this.motClesNonAJour === undefined || this.motClesNonAJour === '' || this.motClesNonAJour === null) &&
      (this.regionselectedNonAJour === undefined || this.regionselectedNonAJour === null) &&
      (this.departementselectedNonAJour === undefined || this.departementselectedNonAJour === null)
    ) {
      //this.queryAllBeneficiaireNonAjourBy(pageToLoad, page!, dontNavigate);
      this.beneficiaireNonAjour = [];
    } else {
      this.searchBeneficiaireNonaJourByMulticritere(
        this.motClesNonAJour,
        this.typeBeneficiaireNonAJour!,
        this.communeNonAJour,
        this.regionselectedNonAJour!,
        this.departementselectedNonAJour!,
        page!,
        pageToLoad,
        dontNavigate
      );
    }

    //this.queryAllBeneficiaireNonAjourByType(pageToLoad, page, dontNavigate);
  }

  queryAllBeneficiaireNonAjourBy(pageToLoad: number, page: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService
      .queryBeneficiaireNonAjour(idStructure!, this.motClesNonAJour!, {
        page: pageToLoad - 1,
        size: this.itemsPerPage,
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 3);
          this.isLoading = false;
          this.totalItemsBenefNonAjour = Number(res.headers.get('X-Total-Count'));
          this.pageNonAjour = page;
          // this.allBeneficiaires = res.body;
          this.ngbPaginationPage = this.pageNonAjour;
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  searchBeneficiaireNonaJourByType(type: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService
      .queryBeneficiaireNonAjourByType({
        structureId: idStructure,
        page: pageToLoad - 1,
        typeBeneficiaire: type,
        size: this.itemsPerPage,
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 3);
          this.isLoading = false;
          this.totalItemsBenefNonAjour = Number(res.headers.get('X-Total-Count'));
          this.pageNonAjour = page;
          // this.allBeneficiaires = res.body;
          this.ngbPaginationPage = this.pageNonAjour;
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  searchBeneficiaireNonaJourByCommune(communeB: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService
      .queryBeneficiaireNonAjourByCommune({
        structureId: idStructure,
        page: pageToLoad - 1,
        commune: communeB,
        size: this.itemsPerPage,
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 3);
          this.isLoading = false;
          this.totalItemsBenefNonAjour = Number(res.headers.get('X-Total-Count'));
          this.pageNonAjour = page;
          // this.allBeneficiaires = res.body;
          this.ngbPaginationPage = this.pageNonAjour;
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  searchBeneficiaireNonaJourByMotCle(motcle: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService
      .queryBeneficiaireNonAjourByMotCle({
        structureId: idStructure,
        page: pageToLoad - 1,
        motCle: motcle,
        size: this.itemsPerPage,
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 3);
          this.isLoading = false;
          this.totalItemsBenefNonAjour = Number(res.headers.get('X-Total-Count'));
          this.pageNonAjour = page;
          // this.allBeneficiaires = res.body;
          this.ngbPaginationPage = this.pageNonAjour;
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  searchBeneficiaireNonaJourByMulticritere(
    motcle: string,
    type: string,
    communeB: string,
    regionId: number | null,
    departementId: number | null,
    page: number,
    pageToLoad: number,
    dontNavigate?: boolean
  ): void {
    this.isLoading = true;
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService
      .queryBeneficiaireNonAjourByMulticritere({
        structureId: idStructure,
        commune: communeB,
        region: regionId,
        departement: departementId,
        typeBeneficiaire: type,
        page: pageToLoad - 1,
        motCle: motcle,
        size: this.itemsPerPage,
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 3);
          this.isLoading = false;
          this.totalItemsBenefNonAjour = Number(res.headers.get('X-Total-Count'));
          this.pageNonAjour = page;
          // this.allBeneficiaires = res.body;
          this.ngbPaginationPage = this.pageNonAjour;
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  clearNonAJour(): void {
    this.motClesNonAJour = '';
    this.typeBeneficiaireNonAJour = '';
    this.communeNonAJour = '';
    // this.loadBeneficiaireNonAJour();
    this.beneficiaireNonAjour = [];
    this.regionselectedNonAJour = null;
    this.departementselectedNonAJour = null;
  }

  loadBeneficiaireRejete(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = this.pageRejete ?? this.pageRejete ?? 1;

    if (
      this.motClesRejete !== undefined &&
      this.motClesRejete !== '' &&
      this.motClesRejete !== null &&
      (this.typeBeneficiaireRejete === undefined || this.typeBeneficiaireRejete === '' || this.typeBeneficiaireRejete === null) &&
      (this.communeRejete === undefined || this.communeRejete === '' || this.communeRejete === null)
    ) {
      this.queryBeneficiaireRejeteByMotCle(this.motClesRejete, page!, pageToLoad, dontNavigate);
    } else if (
      this.typeBeneficiaireRejete !== undefined &&
      this.typeBeneficiaireRejete !== '' &&
      this.typeBeneficiaireRejete !== null &&
      (this.motClesRejete === undefined || this.motClesRejete === '' || this.motClesRejete === null) &&
      (this.communeRejete === undefined || this.communeRejete === '' || this.communeRejete === null)
    ) {
      this.queryBeneficiaireRejeteByType(this.typeBeneficiaireRejete, page!, pageToLoad, dontNavigate);
    } else if (
      this.communeRejete !== undefined &&
      this.communeRejete !== '' &&
      this.communeRejete !== null &&
      (this.typeBeneficiaireRejete === undefined || this.typeBeneficiaireRejete === '' || this.typeBeneficiaireRejete === null) &&
      (this.motClesRejete === undefined || this.motClesRejete === '' || this.motClesRejete === null)
    ) {
      this.queryBeneficiaireRejeteByCommune(this.communeRejete, page!, pageToLoad, dontNavigate);
    } else if (
      (this.communeRejete === undefined || this.communeRejete === '' || this.communeRejete === null) &&
      (this.typeBeneficiaireRejete === undefined || this.typeBeneficiaireRejete === '' || this.typeBeneficiaireRejete === null) &&
      (this.motClesRejete === undefined || this.motClesRejete === '' || this.motClesRejete === null)
    ) {
      //this.queryBeneficiaireRejete(page!, pageToLoad, dontNavigate);
      this.beneficiaireRejete = [];

      this.regionselected = null;
      this.departementselected = undefined;
    } else {
      this.queryBeneficiaireRejeteByMulticritere(
        this.motClesRejete!,
        this.typeBeneficiaireRejete!,
        this.communeRejete!,
        page!,
        pageToLoad,
        dontNavigate
      );
    }
  }

  loadBeneficiaireEnAttente(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = this.pageEnAttente ?? this.pageEnAttente ?? 1;

    if (this.motClesEnAttente === undefined) {
      this.motClesEnAttente = '';
    }
    if (this.typeBeneficiaireEnAttente === undefined) {
      this.typeBeneficiaireEnAttente = null;
    }
    if (this.communeEnAttente === undefined) {
      this.communeEnAttente = '';
    }

    if (
      this.currentstructure!.codeTypeStructure === 'SRMSD' &&
      (this.regionselectedEnAttente === undefined || this.regionselectedEnAttente === null)
    ) {
      this.regionselectedNonAJour = this.currentstructure!.idRegion;
    }

    if (
      this.motClesEnAttente !== undefined &&
      this.motClesEnAttente !== '' &&
      this.motClesEnAttente !== null &&
      (this.typeBeneficiaireEnAttente === undefined || this.typeBeneficiaireEnAttente === '' || this.typeBeneficiaireEnAttente === null) &&
      (this.communeEnAttente === undefined || this.communeEnAttente === '' || this.communeEnAttente === null) &&
      (this.regionselectedEnAttente === undefined || this.regionselectedEnAttente === null) &&
      (this.departementselectedEnAttente === undefined || this.departementselectedEnAttente === null)
    ) {
      this.queryBeneficiaireEnAttenteByMotCle(this.motClesEnAttente, page!, pageToLoad, dontNavigate);
    } else if (
      this.typeBeneficiaireEnAttente !== undefined &&
      this.typeBeneficiaireEnAttente !== '' &&
      this.typeBeneficiaireEnAttente !== null &&
      (this.motClesEnAttente === undefined || this.motClesEnAttente === '' || this.motClesEnAttente === null) &&
      (this.communeEnAttente === undefined || this.communeEnAttente === '' || this.communeEnAttente === null) &&
      (this.regionselectedEnAttente === undefined || this.regionselectedEnAttente === null) &&
      (this.departementselectedEnAttente === undefined || this.departementselectedEnAttente === null)
    ) {
      this.queryBeneficiaireEnAttenteByType(this.typeBeneficiaireEnAttente, page!, pageToLoad, dontNavigate);
    } else if (
      this.communeEnAttente !== undefined &&
      this.communeEnAttente !== '' &&
      this.communeEnAttente !== null &&
      (this.typeBeneficiaireEnAttente === undefined || this.typeBeneficiaireEnAttente === '' || this.typeBeneficiaireEnAttente === null) &&
      (this.motClesEnAttente === undefined || this.motClesEnAttente === '' || this.motClesEnAttente === null) &&
      (this.regionselectedEnAttente === undefined || this.regionselectedEnAttente === null) &&
      (this.departementselectedEnAttente === undefined || this.departementselectedEnAttente === null)
    ) {
      this.queryBeneficiaireEnAttenteByCommune(this.communeEnAttente, page!, pageToLoad, dontNavigate);
    } else if (
      (this.communeEnAttente === undefined || this.communeEnAttente === '' || this.communeEnAttente === null) &&
      (this.typeBeneficiaireEnAttente === undefined || this.typeBeneficiaireEnAttente === '' || this.typeBeneficiaireEnAttente === null) &&
      (this.motClesEnAttente === undefined || this.motClesEnAttente === '' || this.motClesEnAttente === null) &&
      (this.regionselectedEnAttente === undefined || this.regionselectedEnAttente === null) &&
      (this.departementselectedEnAttente === undefined || this.departementselectedEnAttente === null)
    ) {
      //this.queryBeneficiaireEnAttente(page!, pageToLoad, dontNavigate);

      this.beneficiaireAEcheance = [];
    } else {
      this.queryBeneficiaireEnAttenteByMulticritere(
        this.motClesEnAttente,
        this.typeBeneficiaireEnAttente!,
        this.communeEnAttente,
        this.regionselectedEnAttente!,
        this.departementselectedEnAttente!,
        page!,
        pageToLoad,
        dontNavigate
      );
    }
  }

  queryBeneficiaireRejete(page: number, pageToLoad: number, dontNavigate?: boolean): void {
    const queryParams = {
      structureId: this.stateStorageService.getUserInfos().idStructure!,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
    };
    this.beneficiaireService.queryBeneficiaireRejete(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 6);
        this.isLoading = false;
        this.totalItemsBenefRejete = Number(res.headers.get('X-Total-Count'));
        this.pageRejete = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageRejete;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireEnAttente(page: number, pageToLoad: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
    };
    this.beneficiaireService.queryBeneficiaireEnAttente(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefEnAttente = Number(res.headers.get('X-Total-Count'));
        this.pageEnAttente = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageEnAttente;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireEnAttenteByType(type: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      typeBeneficiaire: type,
    };
    this.beneficiaireService.queryBeneficiaireEnAttenteByType(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefEnAttente = Number(res.headers.get('X-Total-Count'));
        this.pageEnAttente = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageEnAttente;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireEnAttenteByMotCle(motcle: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      motCle: motcle,
    };
    this.beneficiaireService.queryBeneficiaireEnAttenteByMotCle(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefEnAttente = Number(res.headers.get('X-Total-Count'));
        this.pageEnAttente = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageEnAttente;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireEnAttenteByCommune(communeB: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      commune: communeB,
    };
    this.beneficiaireService.queryBeneficiaireEnAttenteByCommune(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefEnAttente = Number(res.headers.get('X-Total-Count'));
        this.pageEnAttente = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageEnAttente;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireEnAttenteByMulticritere(
    motcle: string,
    type: string,
    communeB: string,
    regionId: number | null,
    departementId: number | null,
    page: number,
    pageToLoad: number,
    dontNavigate?: boolean
  ): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      motCle: motcle,
      typeBeneficiaire: type,
      commune: communeB,
      region: regionId,
      departement: departementId,
    };
    this.beneficiaireService.queryBeneficiaireEnAttenteByMulticritere(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefEnAttente = Number(res.headers.get('X-Total-Count'));
        this.pageEnAttente = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageEnAttente;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  clearEnAttente(): void {
    this.motClesEnAttente = '';
    this.typeBeneficiaireEnAttente = null;
    this.communeEnAttente = undefined;

    //this.loadBeneficiaireEnAttente();

    this.beneficiaireEnAttente = [];
    this.regionselectedEnAttente = null;
    this.departementselectedEnAttente = null;
  }

  queryBeneficiaireRejeteByType(type: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    const queryParams = {
      structureId: this.stateStorageService.getUserInfos().idStructure!,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      typeBeneficiaire: type,
    };
    this.beneficiaireService.queryBeneficiaireRejeteByType(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefRejete = Number(res.headers.get('X-Total-Count'));
        this.pageRejete = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageRejete;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireRejeteByMotCle(motcle: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    const queryParams = {
      structureId: this.stateStorageService.getUserInfos().idStructure!,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      motCle: motcle,
    };
    this.beneficiaireService.queryBeneficiaireRejeteByMotCle(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefRejete = Number(res.headers.get('X-Total-Count'));
        this.pageRejete = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageRejete;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireRejeteByCommune(communeB: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    const queryParams = {
      structureId: this.stateStorageService.getUserInfos().idStructure!,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      commune: communeB,
    };
    this.beneficiaireService.queryBeneficiaireRejeteByCommune(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefRejete = Number(res.headers.get('X-Total-Count'));
        this.pageRejete = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageRejete;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireRejeteByMulticritere(
    motcle: string,
    type: string,
    communeB: string,
    page: number,
    pageToLoad: number,
    dontNavigate?: boolean
  ): void {
    const queryParams = {
      structureId: this.stateStorageService.getUserInfos().idStructure!,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      motCle: motcle,
      typeBeneficiaire: type,
      commune: communeB,
    };
    this.beneficiaireService.queryBeneficiaireRejeteByMulticritere(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 5);
        this.isLoading = false;
        this.totalItemsBenefRejete = Number(res.headers.get('X-Total-Count'));
        this.pageRejete = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageRejete;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  clearRejete(): void {
    this.motClesRejete = '';
    this.typeBeneficiaireRejete = null;
    this.communeRejete = undefined;

    //this.loadBeneficiaireRejete();

    this.beneficiaireRejete = [];
    this.regionselectedRejeter = null;
    this.departementselectedRejeter = null;
  }

  loadBeneficiaireAEcheance(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = this.pageAEcheance ?? this.pageAEcheance ?? 1;

    if (this.motClesAEcheance === undefined) {
      this.motClesAEcheance = '';
    }
    if (this.typeBeneficiaireAEcheance === undefined) {
      this.typeBeneficiaireAEcheance = null;
    }
    if (this.communeAEcheance === undefined) {
      this.communeAEcheance = '';
    }

    if (
      this.currentstructure!.codeTypeStructure === 'SRMSD' &&
      (this.regionselectedAecheance === undefined || this.regionselectedAecheance === null)
    ) {
      this.regionselectedAecheance = this.currentstructure!.idRegion;
    }

    if (
      this.motClesAEcheance !== undefined &&
      this.motClesAEcheance !== '' &&
      this.motClesAEcheance !== null &&
      (this.typeBeneficiaireAEcheance === undefined || this.typeBeneficiaireAEcheance === '' || this.typeBeneficiaireAEcheance === null) &&
      (this.communeAEcheance === undefined || this.communeAEcheance === '' || this.communeAEcheance === null) &&
      (this.regionselectedAecheance === undefined || this.regionselectedAecheance === null) &&
      (this.departementselectedAecheance === undefined || this.departementselectedAecheance === null)
    ) {
      this.queryBeneficiaireAEcheanceByMotCle(this.motClesAEcheance, page!, pageToLoad, dontNavigate);
    } else if (
      this.typeBeneficiaireAEcheance !== undefined &&
      this.typeBeneficiaireAEcheance !== '' &&
      this.typeBeneficiaireAEcheance !== null &&
      (this.motClesAEcheance === undefined || this.motClesAEcheance === '' || this.motClesAEcheance === null) &&
      (this.communeAEcheance === undefined || this.communeAEcheance === '' || this.communeAEcheance === null) &&
      (this.regionselectedAecheance === undefined || this.regionselectedAecheance === null) &&
      (this.departementselectedAecheance === undefined || this.departementselectedAecheance === null)
    ) {
      this.queryBeneficiaireAEcheanceByType(this.typeBeneficiaireAEcheance, page!, pageToLoad, dontNavigate);
    } else if (
      this.communeAEcheance !== undefined &&
      this.communeAEcheance !== '' &&
      this.communeAEcheance !== null &&
      (this.typeBeneficiaireAEcheance === undefined || this.typeBeneficiaireAEcheance === '' || this.typeBeneficiaireAEcheance === null) &&
      (this.motClesAEcheance === undefined || this.motClesAEcheance === '' || this.motClesAEcheance === null) &&
      (this.regionselectedAecheance === undefined || this.regionselectedAecheance === null) &&
      (this.departementselectedAecheance === undefined || this.departementselectedAecheance === null)
    ) {
      this.queryBeneficiaireAEcheanceByCommune(this.communeAEcheance, page!, pageToLoad, dontNavigate);
    } else if (
      (this.communeAEcheance === undefined || this.communeAEcheance === '' || this.communeAEcheance === null) &&
      (this.typeBeneficiaireAEcheance === undefined || this.typeBeneficiaireAEcheance === '' || this.typeBeneficiaireAEcheance === null) &&
      (this.motClesAEcheance === undefined || this.motClesAEcheance === '' || this.motClesAEcheance === null) &&
      (this.regionselectedAecheance === undefined || this.regionselectedAecheance === null) &&
      (this.departementselectedAecheance === undefined || this.departementselectedAecheance === null)
    ) {
      //this.queryBeneficiaireAEcheance(page!, pageToLoad, dontNavigate);
      this.beneficiaireAEcheance = [];
    } else {
      this.queryBeneficiaireAEcheanceByMulticritere(
        this.motClesAEcheance,
        this.typeBeneficiaireAEcheance!,
        this.communeAEcheance,
        this.regionselectedAecheance!,
        this.departementselectedAecheance!,
        page!,
        pageToLoad,
        dontNavigate
      );
    }
  }

  queryBeneficiaireAEcheance(page: number, pageToLoad: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
    };
    this.beneficiaireService.queryBeneficiaireAEcheance(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 4);
        this.isLoading = false;
        this.totalItemsBenefAEcheance = Number(res.headers.get('X-Total-Count'));
        this.pageAEcheance = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageAEcheance;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireAEcheanceByType(type: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      typeBeneficiaire: type,
    };
    this.beneficiaireService.queryBeneficiaireAEcheanceByType(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 4);
        this.isLoading = false;
        this.totalItemsBenefAEcheance = Number(res.headers.get('X-Total-Count'));
        this.pageAEcheance = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageAEcheance;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireAEcheanceByMotCle(motcle: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      motCle: motcle,
    };
    this.beneficiaireService.queryBeneficiaireAEcheanceByMotCle(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 4);
        this.isLoading = false;
        this.totalItemsBenefAEcheance = Number(res.headers.get('X-Total-Count'));
        this.pageAEcheance = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageAEcheance;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireAEcheanceByCommune(communeB: string, page: number, pageToLoad: number, dontNavigate?: boolean): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      commune: communeB,
    };
    this.beneficiaireService.queryBeneficiaireAEcheanceByCommune(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 4);
        this.isLoading = false;
        this.totalItemsBenefAEcheance = Number(res.headers.get('X-Total-Count'));
        this.pageAEcheance = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageAEcheance;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  queryBeneficiaireAEcheanceByMulticritere(
    motcle: string,
    type: string,
    communeB: string,
    regionId: number | null,
    departementId: number | null,
    page: number,
    pageToLoad: number,
    dontNavigate?: boolean
  ): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const queryParams = {
      structureId: idStructure,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      motCle: motcle,
      typeBeneficiaire: type,
      commune: communeB,
      region: regionId,
      departement: departementId,
    };
    this.beneficiaireService.queryBeneficiaireAEcheanceByMulticritere(queryParams).subscribe(
      (res: HttpResponse<IBeneficiaire[]>) => {
        this.isLoading = false;
        this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 4);
        this.isLoading = false;
        this.totalItemsBenefAEcheance = Number(res.headers.get('X-Total-Count'));
        this.pageAEcheance = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.pageAEcheance;
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  clearAEchance(): void {
    this.motClesAEcheance = '';
    this.typeBeneficiaireAEcheance = null;
    this.communeAEcheance = undefined;

    //this.loadBeneficiaireAEcheance();

    this.beneficiaireAEcheance = [];
    this.regionselectedAecheance = null;
    this.departementselectedEnAttente = null;
  }

  getAllRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
      (res: HttpResponse<ILocalite[]>) => {
        this.regions = res.body!;
      },
      () => {
        this.regions = [];
        this.onError();
      }
    );

    console.log('regions', this.regions);
  }

  getDepartementByRegion(region: number): void {
    if (this.currentstructure?.codeStructure === 'CSU') {
      if (region !== undefined && region !== null) {
        this.localiteService.findLocalitesByRattachement(region).subscribe(
          (res: HttpResponse<ILocalite[]>) => {
            this.departements = res.body!;
          },
          () => {
            this.departements = [];
            this.onError();
          }
        );
      } else {
        this.departements = [];
      }
    } else {
      if (this.currentstructure?.idRegion !== undefined && this.currentstructure?.idRegion !== null) {
        this.localiteService.findLocalitesByRattachement(this.currentstructure?.idRegion).subscribe(
          (res: HttpResponse<ILocalite[]>) => {
            this.departements = res.body!;
          },
          () => {
            this.departements = [];
            this.onError();
          }
        );
      } else {
        this.departements = [];
      }
    }
  }

  normalizeString(val: unknown): string | undefined | null {
    if (val === 'undefined' || val === 'null' || val === null) {
      return null;
    }
    return typeof val === 'string' ? val : String(val);
  }

  normalizeNumber(val: unknown): number | null | undefined {
    if (val === 'undefined' || val === 'null' || val === null) {
      return null;
    }
    const num = Number(val);
    return isNaN(num) ? null : num;
  }

  loadAllBeneficiaire(page?: number, dontNavigate?: boolean): void {
    // Nettoyage des champs

    if (this.motClesAll === undefined) {
      this.motClesAll = '';
    }
    if (this.typeBeneficiaireAll === undefined) {
      this.typeBeneficiaireAll = null;
    }
    if (this.communeAll === undefined) {
      this.communeAll = '';
    }

    if (this.typeAssureurAll === undefined) {
      this.typeAssureurAll = null;
    }

    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    const dateFormat = 'yyyy-MM-dd';
    const now = this.datePipe.transform(new Date(), dateFormat);

    console.log(pageToLoad);

    if (
      this.motClesAll !== undefined &&
      this.motClesAll !== '' &&
      this.motClesAll !== null &&
      (this.typeBeneficiaireAll === undefined || this.typeBeneficiaireAll === '' || this.typeBeneficiaireAll === null) &&
      (this.communeAll === undefined || this.communeAll === '' || this.communeAll === null) &&
      (this.regionselected === undefined || this.regionselected === null) &&
      (this.departementselected === undefined || this.departementselected === null)
    ) {
      this.searchBeneficiaireAll(pageToLoad, this.motClesAll, page);
    } else if (
      this.typeBeneficiaireAll !== undefined &&
      this.typeBeneficiaireAll !== '' &&
      this.typeBeneficiaireAll !== null &&
      (this.motClesAll === undefined || this.motClesAll === '' || this.motClesAll === null) &&
      (this.communeAll === undefined || this.communeAll === '' || this.communeAll === null) &&
      (this.regionselected === undefined || this.regionselected === null) &&
      (this.departementselected === undefined || this.departementselected === null)
    ) {
      this.searchBeneficiaireAllByType(pageToLoad, this.typeBeneficiaireAll, pageToLoad);
    } else if (
      this.communeAll !== undefined &&
      this.communeAll !== '' &&
      this.communeAll !== null &&
      (this.typeBeneficiaireAll === undefined || this.typeBeneficiaireAll === '' || this.typeBeneficiaireAll === null) &&
      (this.motClesAll === undefined || this.motClesAll === '' || this.motClesAll === null) &&
      (this.regionselected === undefined || this.regionselected === null) &&
      (this.departementselected === undefined || this.departementselected === null)
    ) {
      this.searchBeneficiaireAllByCommune(pageToLoad, this.communeAll, page);
    } else if (this.typeAssureurAll !== undefined &&
      this.typeAssureurAll !== null &&
      this.typeAssureurAll !== null &&
      (this.communeAll === undefined || this.communeAll === '' || this.communeAll === null) &&
      (this.typeBeneficiaireAll === undefined || this.typeBeneficiaireAll === '' || this.typeBeneficiaireAll === null) &&
      (this.motClesAll === undefined || this.motClesAll === '' || this.motClesAll === null) &&
      (this.regionselected === undefined || this.regionselected === null) &&
      (this.departementselected === undefined || this.departementselected === null)
    ) {
      this.searchBeneficiaireAllByTypeAssureur(pageToLoad, this.typeAssureurAll, page);
      this.beneficiaires = [];
    } else if (
      (this.communeAll === undefined || this.communeAll === '' || this.communeAll === null) &&
      (this.typeBeneficiaireAll === undefined || this.typeBeneficiaireAll === '' || this.typeBeneficiaireAll === null) &&
      (this.motClesAll === undefined || this.motClesAll === '' || this.motClesAll === null) &&
      (this.regionselected === undefined || this.regionselected === null) &&
      (this.departementselected === undefined || this.departementselected === null)
    ) {
      this.allBenefQuery(pageToLoad, now, page, dontNavigate!);
      this.beneficiaires = [];
    }

    else {
      this.searchAllBenefByMulticritere(
        this.motClesAll,
        this.typeBeneficiaireAll!,
        this.communeAll!,
        pageToLoad,
        now,
        page,
        this.regionselected!,
        this.departementselected,
        dontNavigate!
      );
    }
  }

  rechercheAll(): void {
    this.loadAllBeneficiaire();
  }

  allBenefQuery(pageToLoad: any, now: any, page: any, dontNavigate: boolean): void {
    /*  this.beneficiaireService
      .queryAllBeneficiaire({
        structureId: this.stateStorageService.getUserInfos().idStructure,
        today: now,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
      })
      .subscribe(
        res => {
          if (res.body) {
            this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 1);
            this.isLoading = false;
            this.totalItems = Number(res.headers.get('X-Total-Count'));
            this.page = page;
            // this.allBeneficiaires = res.body;
            this.ngbPaginationPage = this.page!;
          }
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      ); */

    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (this.clickExport) {
      this.beneficiaireService.queryAllBeneficiaireInList({ structureId: idStructure }).subscribe(res => {
        if (res.body) {
          this.listToExport = res.body;

          /* this.listToExport.forEach(element => {
            element.periodeCotisation = [element.dateDebutc, ' - ', element.dateFinc].join(' ');
          }); */
        }
      });
    }
  }

  searchAllBenefByMulticritere(
    motcle: string,
    type: string,
    communeB: string,
    pageToLoad: any,
    now: any,
    page: any,
    regionid: number | null,
    departementid: any | null,
    dontNavigate: boolean
  ): void {
    if (!this.clickExport) {
      let idStructure;
      this.currentstructure?.codeTypeStructure === 'SRMSD'
        ? (idStructure = this.structureCSU!.id)
        : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

      this.beneficiaireService
        .queryBeneficiaireAllSearchByMulticritere({
          structureId: idStructure,
          motCle: motcle,
          typeBeneficiaire: type,
          commune: communeB,
          today: now,
          page: pageToLoad - 1,
          region: regionid as number,
          departement: departementid as number,
          size: this.itemsPerPage,
        })
        .subscribe(
          res => {
            if (res.body) {
              this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 1);
              this.isLoading = false;
              this.totalItems = Number(res.headers.get('X-Total-Count'));
              this.page = page;
              // this.allBeneficiaires = res.body;
              this.ngbPaginationPage = this.page!;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }

    if (this.clickExport) {
      let idStructure;
      this.currentstructure?.codeTypeStructure === 'SRMSD'
        ? (idStructure = this.structureCSU!.id)
        : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

      this.beneficiaireService
        .queryBeneficiaireAllSearchByMulticritereInList(idStructure!, motcle, type, communeB, regionid!, departementid)
        .subscribe(res => {
          if (res.body) {
            this.listToExport = res.body;

            /* this.listToExport.forEach(element => {
            element.periodeCotisation = [element.dateDebutc, ' - ', element.dateFinc].join(' ');
          }); */
          }
        });
    }
  }

  searchBeneficiaireAll(pageToLoad: any, motCle: string, page: any): void {
    const pageToLoad1: number = this.pageNonAjour ?? this.pageNonAjour ?? 1;

    const params = {
      page: pageToLoad1 - 1,
      size: this.itemsPerPage,
    };
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService.queryBeneficiaireAllSearch(idStructure!, motCle, params).subscribe(res => {
      if (res.body) {
        this.allBeneficiaires = res.body;
        this.isLoading = false;
        this.totalItems = Number(res.headers.get('X-Total-Count'));
        this.page = page;
        // this.allBeneficiaires = res.body;
        this.ngbPaginationPage = this.page!;
      }
    });
  }

  searchBeneficiaireAllInList(motCle: string): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService.queryBeneficiaireAllSearchInList(idStructure!, motCle).subscribe(result => {
      if (result.body) {
        this.listToExport = result.body;
      } else {
        this.listToExport = [];
      }
    });
  }

  searchBeneficiaireAllByType(pageToLoad: any, type: string, page: any): void {
    //const pageToLoad: number = this.pageNonAjour ?? this.pageNonAjour ?? 1;

    const params = {
      page: pageToLoad - 1,
      size: this.itemsPerPage,
    };
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (!this.clickExport) {
      this.beneficiaireService.queryBeneficiaireAllSearchByType(idStructure!, type, params).subscribe(res => {
        if (res.body) {
          this.allBeneficiaires = res.body;
          this.isLoading = false;
          this.totalItems = Number(res.headers.get('X-Total-Count'));
          this.page = page;
          this.ngbPaginationPage = this.page!;
        }
      });
    }

    if (this.clickExport) {
      this.beneficiaireService.queryBeneficiaireAllSearchByTypeInList(idStructure!, type, params).subscribe(res => {
        if (res.body) {
          this.listToExport = res.body;
        } else {
          this.listToExport = [];
        }
      });
    }
  }

  searchBeneficiaireAllByCommune(pageToLoad: any, commune: string, page: any): void {
    //const pageToLoad: number = this.pageNonAjour ?? this.pageNonAjour ?? 1;

    const params = {
      page: pageToLoad - 1,
      size: this.itemsPerPage,
    };

    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (!this.clickExport) {
      this.beneficiaireService.queryBeneficiaireAllSearchByCommune(idStructure!, commune, params).subscribe(res => {
        if (res.body) {
          this.allBeneficiaires = res.body;
          this.isLoading = false;
          this.totalItems = Number(res.headers.get('X-Total-Count'));
          this.page = page;
          // this.allBeneficiaires = res.body;
          this.ngbPaginationPage = this.page!;
        }
      });
    }

    if (this.clickExport) {
      this.beneficiaireService.queryBeneficiaireAllSearchByCommuneInList(idStructure!, commune, params).subscribe(res => {
        if (res.body) {
          this.listToExport = res.body;
        } else {
          this.listToExport = [];
        }
      });
    }
  }

  searchBeneficiaireAllByTypeAssureur(pageToLoad: any, idTypeStructure: number, page: any): void {
    const params = {
      page: pageToLoad - 1,
      size: this.itemsPerPage,
    };

    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (!this.clickExport) {
      this.beneficiaireService
        .queryBeneficiaireAllSearchByTypeAssureur(idStructure!, idTypeStructure, params)
        .subscribe(res => {
          if (res.body) {
            this.allBeneficiaires = res.body;
            this.isLoading = false;
            this.totalItems = Number(res.headers.get('X-Total-Count'));
            this.page = page;
            this.ngbPaginationPage = this.page!;
          }
        });
    }

    if (this.clickExport) {
      this.beneficiaireService
        .queryBeneficiaireAllSearchByTypeAssureurInList(idStructure!, idTypeStructure, params)
        .subscribe(res => {
          if (res.body) {
            this.listToExport = res.body;
          } else {
            this.listToExport = [];
          }
        });
    }
  }



  effacerRechercheAll(): void {
    this.motClesAll = '';
    this.typeBeneficiaireAll = null;
    this.communeAll = null;
    //this.loadAllBeneficiaire();

    this.allBeneficiaires = [];
    this.regionselected = null;
    this.departementselected = null;
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = this.pageAjour ?? this.pageAjour ?? 1;
    const dateFormat = 'yyyy-MM-dd';
    const now = this.datePipe.transform(new Date(), dateFormat);

    if (
      this.currentstructure!.codeTypeStructure === 'SRMSD' &&
      (this.regionselectedAjour === undefined || this.regionselectedAjour === null)
    ) {
      this.regionselectedNonAJour = this.currentstructure!.idRegion;
    }

    if (
      this.motClesAJour !== null &&
      this.motClesAJour !== '' &&
      this.motClesAJour !== undefined &&
      (this.typeBeneficiaireAJour === null || this.typeBeneficiaireAJour === '' || this.typeBeneficiaireAJour === undefined) &&
      (this.communeAJour === null || this.communeAJour === '' || this.communeAJour === undefined) &&
      (this.regionselectedAjour === null || this.regionselectedAjour === undefined) &&
      (this.departementselectedAjour === null || this.departementselectedAjour === undefined) &&
      (this.dateDebut === null || this.dateDebut === '' || this.dateDebut === undefined) &&
      (this.dateFin === null || this.dateFin === '' || this.dateFin === undefined)
    ) {
      this.loadAllAjourByMotCle(page, this.motClesAJour, pageToLoad, now);
    } else if (
      this.typeBeneficiaireAJour !== null &&
      this.typeBeneficiaireAJour !== '' &&
      this.typeBeneficiaireAJour !== undefined &&
      (this.motClesAJour === null || this.motClesAJour === '' || this.motClesAJour === undefined) &&
      (this.communeAJour === null || this.communeAJour === '' || this.communeAJour === undefined) &&
      (this.regionselectedAjour === null || this.regionselectedAjour === undefined) &&
      (this.departementselectedAjour === null || this.departementselectedAjour === undefined) &&
      (this.dateDebut === null || this.dateDebut === '' || this.dateDebut === undefined) &&
      (this.dateFin === null || this.dateFin === '' || this.dateFin === undefined)
    ) {
      this.loadAllAjourByType(page, this.typeBeneficiaireAJour, pageToLoad, now);
    } else if (
      this.communeAJour !== null &&
      this.communeAJour !== '' &&
      this.communeAJour !== undefined &&
      (this.regionselectedAjour === null || this.regionselectedAjour === undefined) &&
      (this.departementselectedAjour === null || this.departementselectedAjour === undefined) &&
      (this.typeBeneficiaireAJour === null || this.typeBeneficiaireAJour === '' || this.typeBeneficiaireAJour === undefined) &&
      (this.motClesAJour === null || this.motClesAJour === '' || this.motClesAJour === undefined) &&
      (this.dateDebut === null || this.dateDebut === '' || this.dateDebut === undefined) &&
      (this.dateFin === null || this.dateFin === '' || this.dateFin === undefined)
    ) {
      this.loadAllAjourByCommune(page, this.communeAJour, pageToLoad, now);
    } else if (
      this.dateDebut !== null &&
      this.dateDebut !== '' &&
      this.dateDebut !== undefined &&
      (this.typeBeneficiaireAJour === null || this.typeBeneficiaireAJour === '' || this.typeBeneficiaireAJour === undefined) &&
      (this.regionselectedAjour === null || this.regionselectedAjour === undefined) &&
      (this.departementselectedAjour === null || this.departementselectedAjour === undefined) &&
      (this.communeAJour === null || this.communeAJour === '' || this.communeAJour === undefined) &&
      (this.motClesAJour === null || this.motClesAJour === '' || this.motClesAJour === undefined) &&
      (this.dateFin === null || this.dateFin === '' || this.dateFin === undefined)
    ) {
      this.loadAllAjourByDateDebut(page, this.dateDebut, pageToLoad, now);
    } else if (
      this.dateFin !== null &&
      this.dateFin !== '' &&
      this.dateFin !== undefined &&
      (this.typeBeneficiaireAJour === null || this.typeBeneficiaireAJour === '' || this.typeBeneficiaireAJour === undefined) &&
      (this.communeAJour === null || this.communeAJour === '' || this.communeAJour === undefined) &&
      (this.regionselectedAjour === null || this.regionselectedAjour === undefined) &&
      (this.departementselectedAjour === null || this.departementselectedAjour === undefined) &&
      (this.dateDebut === null || this.dateDebut === '' || this.dateDebut === undefined) &&
      (this.motClesAJour === null || this.motClesAJour === '' || this.motClesAJour === undefined)
    ) {
      this.loadAllAjourByDateFin(page, this.dateFin, pageToLoad, now);
    } else if (
      (this.dateFin === null || this.dateFin === '' || this.dateFin === undefined) &&
      (this.typeBeneficiaireAJour === null || this.typeBeneficiaireAJour === '' || this.typeBeneficiaireAJour === undefined) &&
      (this.communeAJour === null || this.communeAJour === '' || this.communeAJour === undefined) &&
      (this.regionselectedAjour === null || this.regionselectedAjour === undefined) &&
      (this.departementselectedAjour === null || this.departementselectedAjour === undefined) &&
      (this.dateDebut === null || this.dateDebut === '' || this.dateDebut === undefined) &&
      (this.motClesAJour === null || this.motClesAJour === '' || this.motClesAJour === undefined)
    ) {
      this.loadAllAjour(page, now, pageToLoad, dontNavigate);
      this.beneficiaires = [];
    } else {
      this.loadAllAjourByMulticritere(
        this.motClesAJour!,
        this.typeBeneficiaireAJour!,
        this.communeAJour!,
        this.regionselectedAjour!,
        this.departementselectedAjour!,
        this.dateDebut!,
        this.dateFin!,
        page,
        pageToLoad,
        now
      );
    }

    //this.getAllTypeBenef();
  }

  loadAllAjour(page: any, now: any, pageToLoad: any, dontNavigate?: boolean): void {
    /* this.beneficiaireService
      .queryBeneficiaireAjour({
        structureId: this.stateStorageService.getUserInfos().idStructure,
        today: now,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaireCotisation[]>) => {
          this.isLoading = false;
          this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 2);
          this.isLoading = false;
          this.totalItemsBenefAjour = Number(res.headers.get('X-Total-Count'));
          this.pageAjour = page;
          // this.allBeneficiaires = res.body;
          this.ngbPaginationPage = this.pageAjour!;
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      ); */

    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService
      .queryBeneficiaireAjourInList({
        structureId: idStructure,
        today: now,
      })
      .subscribe(
        (res: HttpResponse<IModelToDownloadAJour[]>) => {
          this.isLoading = false;
          if (res.body) {
            this.listAJourToExport = res.body;
          }
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  loadAllAjourByType(page: any, typeBeneficiaireAJour: string, pageToLoad: any, now: any): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService
      .queryBeneficiaireAjourByType({
        structureId: idStructure,
        typeBeneficiaire: typeBeneficiaireAJour,
        today: now,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaireCotisation[]>) => {
          if (res.body) {
            this.isLoading = false;
            //this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 2);
            this.isLoading = false;
            this.totalItemsBenefAjour = Number(res.headers.get('X-Total-Count'));
            this.pageAjour = page;
            this.beneficiaires = res.body;
            this.ngbPaginationPage = this.pageAjour!;
          }
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );

    this.beneficiaireService
      .queryBeneficiaireAjourByTypeInList({
        structureId: idStructure,
        typeBeneficiaire: typeBeneficiaireAJour,
        today: now,
      })
      .subscribe(
        (res: HttpResponse<IModelToDownload[]>) => {
          if (res.body) {
            this.listAJourToExport = res.body;
            // this.ngbPaginationPage = this.pageAjour!;
          }
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  loadAllAjourByMotCle(page: any, motcle: string, pageToLoad: any, now: any): void {
    if (!this.clickExport) {
      let idStructure;
      this.currentstructure?.codeTypeStructure === 'SRMSD'
        ? (idStructure = this.structureCSU!.id)
        : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

      this.beneficiaireService
        .queryBeneficiaireAjourByMotCle({
          structureId: idStructure,
          motCle: motcle,
          today: now,
          page: pageToLoad - 1,
          size: this.itemsPerPage,
        })
        .subscribe(
          (res: HttpResponse<IBeneficiaireCotisation[]>) => {
            if (res.body) {
              this.isLoading = false;
              //this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 2);
              this.isLoading = false;
              this.totalItemsBenefAjour = Number(res.headers.get('X-Total-Count'));
              this.pageAjour = page;
              this.beneficiaires = res.body;
              this.ngbPaginationPage = this.pageAjour!;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }

    if (this.clickExport) {
      let idStructure;
      this.currentstructure?.codeTypeStructure === 'SRMSD'
        ? (idStructure = this.structureCSU!.id)
        : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

      this.beneficiaireService
        .queryBeneficiaireAjourByMotCleInList({
          structureId: idStructure,
          motCle: motcle,
          today: now,
        })
        .subscribe(
          (res: HttpResponse<IModelToDownload[]>) => {
            if (res.body) {
              this.listAJourToExport = res.body;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }
  }

  loadAllAjourByCommune(page: any, communE: string, pageToLoad: any, now: any): void {
    if (!this.clickExport) {
      let idStructure;
      this.currentstructure?.codeTypeStructure === 'SRMSD'
        ? (idStructure = this.structureCSU!.id)
        : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

      this.beneficiaireService
        .queryBeneficiaireAjourByCommune({
          structureId: idStructure,
          commune: communE,
          today: now,
          page: pageToLoad - 1,
          size: this.itemsPerPage,
        })
        .subscribe(
          (res: HttpResponse<IBeneficiaireCotisation[]>) => {
            if (res.body) {
              this.isLoading = false;
              //this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 2);
              this.isLoading = false;
              this.totalItemsBenefAjour = Number(res.headers.get('X-Total-Count'));
              this.pageAjour = page;
              this.beneficiaires = res.body;
              this.ngbPaginationPage = this.pageAjour!;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }

    if (this.clickExport) {
      let idStructure;
      this.currentstructure?.codeTypeStructure === 'SRMSD'
        ? (idStructure = this.structureCSU!.id)
        : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

      this.beneficiaireService
        .queryBeneficiaireAjourByCommuneInList({
          structureId: idStructure,
          commune: communE,
          today: now,
        })
        .subscribe(
          (res: HttpResponse<IModelToDownload[]>) => {
            if (res.body) {
              this.listAJourToExport = res.body;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }
  }

  loadAllAjourByDateDebut(page: any, datedebut: string, pageToLoad: any, now: any): void {
    if (!this.clickExport) {
      let idStructure;
      this.currentstructure?.codeTypeStructure === 'SRMSD'
        ? (idStructure = this.structureCSU!.id)
        : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

      this.beneficiaireService
        .queryBeneficiaireAjourByDateDebut({
          structureId: idStructure,
          dateDebut: datedebut,
          today: now,
          page: pageToLoad - 1,
          size: this.itemsPerPage,
        })
        .subscribe(
          (res: HttpResponse<IBeneficiaireCotisation[]>) => {
            if (res.body) {
              this.isLoading = false;
              //this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 2);
              this.isLoading = false;
              this.totalItemsBenefAjour = Number(res.headers.get('X-Total-Count'));
              this.pageAjour = page;
              this.beneficiaires = res.body;
              this.ngbPaginationPage = this.pageAjour!;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }

    if (this.clickExport) {
      let idStructure;
      this.currentstructure?.codeTypeStructure === 'SRMSD'
        ? (idStructure = this.structureCSU!.id)
        : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

      this.beneficiaireService
        .queryBeneficiaireAjourByDateDebutInList({
          structureId: idStructure,
          dateDebut: datedebut,
          today: now,
        })
        .subscribe(
          (res: HttpResponse<IModelToDownload[]>) => {
            if (res.body) {
              this.listAJourToExport = res.body;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }
  }

  loadAllAjourByDateFin(page: any, datefin: string, pageToLoad: any, now: any): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (!this.clickExport) {
      this.beneficiaireService
        .queryBeneficiaireAjourByDateFin({
          structureId: idStructure,
          dateFin: datefin,
          today: now,
          page: pageToLoad - 1,
          size: this.itemsPerPage,
        })
        .subscribe(
          (res: HttpResponse<IBeneficiaireCotisation[]>) => {
            if (res.body) {
              this.isLoading = false;
              //this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 2);
              this.isLoading = false;
              this.totalItemsBenefAjour = Number(res.headers.get('X-Total-Count'));
              this.pageAjour = page;
              this.beneficiaires = res.body;
              this.ngbPaginationPage = this.pageAjour!;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }

    if (this.clickExport) {
      this.beneficiaireService
        .queryBeneficiaireAjourByDateFinInList({
          structureId: idStructure,
          dateFin: datefin,
          today: now,
        })
        .subscribe(
          (res: HttpResponse<IModelToDownload[]>) => {
            if (res.body) {
              this.listAJourToExport = res.body;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }
  }

  loadAllAjourByMulticritere(
    motecle: string,
    type: string,
    communeB: string,
    regionid: number | null,
    departementid: number | null,
    datedebut: string,
    datefin: string,
    page: any,
    pageToLoad: any,
    now: any
  ): void {
    if (motecle === undefined) {
      motecle = '';
    }

    if (communeB === undefined) {
      communeB = '';
    }

    if (type === undefined) {
      type = '';
    }

    if (datedebut === undefined) {
      datedebut = '';
    }

    if (datefin === undefined) {
      datefin = '';
    }

    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (!this.clickExport) {
      this.beneficiaireService
        .queryBeneficiaireAjourByMulticritere({
          structureId: idStructure,
          dateFin: datefin,
          dateDebut: datedebut,
          motCle: motecle,
          typeBeneficiaire: type,
          commune: communeB,
          regionId: regionid as number,
          departementId: departementid as number,
          today: now,
          page: pageToLoad - 1,
          size: this.itemsPerPage,
        })
        .subscribe(
          (res: HttpResponse<IBeneficiaireCotisation[]>) => {
            if (res.body) {
              this.isLoading = false;
              //this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate, 2);
              this.isLoading = false;
              this.totalItemsBenefAjour = Number(res.headers.get('X-Total-Count'));
              this.pageAjour = page;
              this.beneficiaires = res.body;
              this.ngbPaginationPage = this.pageAjour!;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }

    if (this.clickExport) {
      this.beneficiaireService
        .queryBeneficiaireAjourByMulticritereInList({
          structureId: idStructure,
          dateFin: datefin,
          dateDebut: datedebut,
          motCle: motecle,
          typeBeneficiaire: type,
          commune: communeB,
          today: now,
        })
        .subscribe(
          (res: HttpResponse<IModelToDownloadAJour[]>) => {
            if (res.body) {
              this.listAJourToExport = res.body;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }
  }

  clearAjour(): void {
    this.motClesAJour = '';
    this.typeBeneficiaireAJour = undefined;
    this.communeAJour = undefined;
    this.dateDebut = '';
    this.dateFin = '';
    //this.loadPage();

    this.beneficiaires = [];
    this.regionselectedAjour = null;
    this.departementselectedAjour = null;
  }

  rechercheAjour(): void {
    this.loadPage();
  }

  getCountBeneficiaireAEcheance(): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService.countAEcheance(idStructure!).subscribe(res => {
      if (res.body) {
        this.countAEcheance = res.body;
      }

      if (res.body === null || res.body === 0) {
        this.countAEcheance = 0;
      }
    });
  }

  getCountBeneficiaireRejete(): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService.countRejete(idStructure!).subscribe(res => {
      if (res.body) {
        this.countRejete = res.body;
      }

      if (res.body === null || res.body === 0) {
        this.countRejete = 0;
      }
    });
  }

  getCountBeneficiaireEnAttente(): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService.countEnAttente(idStructure!).subscribe(res => {
      if (res.body) {
        this.countEnAttente = res.body;
      }

      if (res.body === null || res.body === 0) {
        this.countEnAttente = 0;
      }
    });
  }

  getAllTypeBenef(): void {
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    const params = {
      structureId: idStructure,
    };
    this.typeBeneficiaireService.queryByStructureId(params).subscribe((res: HttpResponse<ITypeBeneficiaire[]>) => {
      if (res.body) {
        this.typeBeneficiaireList = res.body;
      }
    });
  }


  // beneficiaire.component.ts
  getTypeStructures(): void {
    this.typeStructureService.getTypeStructures().subscribe((data: ITypeStructure[]) => {
      this.typeAssureurList = data;
      console.log('Structures récupérées :', data);
    });
  }

  getStructure(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (this.id_structure_connect !== undefined) {
      this.assureurService.findStructure(idStructure!).subscribe((res: HttpResponse<IStructure>) => {
        if (res.body) {
          this.structureConnecte = res.body;
          this.departement = this.structureConnecte.departement;
          this.getCommunesByDepartement(this.departement!.id!);
        }
      });
    }
  }

  getCommunesByDepartement(departement: number): void {
    if (this.currentstructure!.codeStructure === 'CSU' || this.currentstructure!.codeTypeStructure === 'SRMSD') {
      if (departement !== undefined && departement !== null) {
        this.localiteService.findLocalitesByRattachement(departement).subscribe((res: HttpResponse<ILocalite[]>) => {
          if (res.body) {
            this.communes = res.body;
          }
        });
      } else {
        this.communes = [];
      }
    } else {
      if (this.departement?.id) {
        this.localiteService.findLocalitesByRattachement(this.departement.id).subscribe((res: HttpResponse<ILocalite[]>) => {
          if (res.body) {
            this.communes = res.body;
          }
        });
      }
    }
  }

  beforeChange($event: NgbNavChangeEvent): void {
    /*  if (this.roleMetier === "") {
      
    } */
    if ($event.nextId === 'beneficiaireAJour') {
      //this.loadPage();
      //this.loadPage(this.page, true);
    }
    if ($event.nextId === 'beneficiaire') {
      // this.loadAllBeneficiaire();
    }
    if ($event.nextId === 'beneficiaireNonAJour') {
      // this.loadBeneficiaireNonAJour();
    }
    if ($event.nextId === 'beneficiaireAEcheance') {
      //this.loadBeneficiaireAEcheance();
    }
    if ($event.nextId === 'beneficiaireEnAttente') {
      //this.loadBeneficiaireEnAttente();
    }

    if ($event.nextId === 'beneficiaireRejete') {
      //this.loadBeneficiaireRejete();
    }
  }

  add(event: any, beneficiaire: IBeneficiaire): void {
    if (this.beneficiaires) {
      this.beneficiaire = beneficiaire;
      //this.decocheTout();
      beneficiaire.isChecked = event.target.checked;
    }
  }

  reload(): void {
    this.loadPage();
    this.loadAllBeneficiaire();
    this.loadBeneficiaireAEcheance();
    this.loadBeneficiaireEnAttente();
    this.loadBeneficiaireRejete();
    this.loadBeneficiaireNonAJour();
  }

  chargementFichier(event: any): void {
    this.file = event.target.files[0];
  }

  get_header_row(sheet: any): any[] {
    const headers = [];
    const range = XLSX.utils.decode_range(sheet['!ref']);
    const R = range.s.r;
    let C = 0;
    for (C = range.s.c; C <= range.e.c; ++C) {
      const cell = sheet[XLSX.utils.encode_cell({ c: C, r: R })];
      let hdr = `UNKNOWN ${C}`;
      if (cell !== null && cell !== undefined && !this.isNull(cell.t)) {
        hdr = (<any>XLSX.utils).format_cell(cell);
      }
      headers.push(hdr);
    }
    return headers;
  }

  // simplified typing with use of any
  isNull(x: any): boolean {
    return x === null || x === undefined;
  }

  isValidDate(date: string | undefined | null): boolean {
    if (date !== undefined && date !== null && date.length === 10 && date?.split('-').length === 3) {
      const tabDate = date?.split('-');
      if (tabDate[0].length === 4 && tabDate[1].length === 2 && tabDate[2].length === 2) {
        const d1 = dayjs(date, 'YYYY-MM-DD');
        return d1.isValid();
      }
    }

    return false;
  }

  /*  validationInfosExel(beneficiaires: IFormatImportationParticipantAyantDroit[]): boolean {
    for (let i = 0; i < beneficiaires.length; i++) {
      beneficiaires[i].numeroLigne = i + 1;
      let msgErreur = '';
      if (beneficiaires[i].nom === undefined || beneficiaires[i].nom?.toString()?.trim() === '') {
        msgErreur = `La colonne nom de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].prenom === undefined || beneficiaires[i].prenom?.toString()?.trim() === '') {
        msgErreur = `La colonne prénom de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].sexe === undefined || beneficiaires[i].sexe?.toString()?.trim() === '') {
        msgErreur = `La colonne sexe de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].sexe?.trim() !== 'MASCULIN' && beneficiaires[i].sexe?.toString()?.trim() !== 'FEMININ') {
        msgErreur = `La colonne sexe de la ligne ${i + 2} doit prendre les valeurs (MASCULIN ou FEMININ).`;
      } else if (beneficiaires[i].adresse === undefined || beneficiaires[i].adresse?.toString()?.trim() === '') {
        msgErreur = `La colonne adresse de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].dateNaissance === undefined) {
        msgErreur = `La colonne date de naissance de la ligne ${i + 2} est vide.`;
      } else if (!this.isValidDate(beneficiaires[i].dateNaissance?.toString())) {
        msgErreur = `Le format de la colonne date de naissance de la ligne ${i + 2} doit être AAAA-MM-DD Ex : 2021-07-31.`;
      } else if (beneficiaires[i].lieuNaissance === undefined || beneficiaires[i].lieuNaissance?.toString()?.trim() === '') {
        msgErreur = `La colonne lieu de naissance de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].telephone === undefined) {
        msgErreur = `La colonne téléphone de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].typePiece === undefined || beneficiaires[i].typePiece?.toString()?.trim() === undefined) {
        msgErreur = `La colonne type de pièce de la ligne ${i + 2} est vide.`;
      } else if (
        beneficiaires[i].typePiece?.toString()?.trim() !== 'CNI' &&
        beneficiaires[i].typePiece?.toString()?.trim() !== 'PASSEPORT' &&
        beneficiaires[i].typePiece?.toString()?.trim() !== 'EXTRAIT_DE_NAISSANCE'
      ) {
        msgErreur = `La colonne type de pièce de la ligne ${
          i + 2
        } doit prendre les valeurs (CNI ou PASSEPORT ou CARTE_CONSULAIRE ou CARTE_HOPITAL ou PERMIS ou EXTRAIT_DE_NAISSANCE ou CARNET_VACCINATION).`;
      } else if (beneficiaires[i].numeroPiece === undefined || beneficiaires[i].numeroPiece?.toString()?.trim() === '') {
        msgErreur = `La colonne numéro de pièce de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].activitePrincipale === undefined || beneficiaires[i].activitePrincipale?.toString()?.trim() === '') {
        msgErreur = `La colonne activité principale  de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].adherent === undefined || beneficiaires[i].adherent?.toString()?.trim() === '') {
        msgErreur = `La colonne adherent de la ligne ${i + 2} est vide.`;
      } else if (beneficiaires[i].adherent?.toString()?.trim() !== 'true' && beneficiaires[i].adherent?.toString()?.trim() !== 'false') {
        msgErreur = `La colonne adherent de la ligne ${i + 2} doit prendre les valeurs (0 ou 1).`;
      } else if (beneficiaires[i].code === undefined || beneficiaires[i].code!.toString()?.trim() === '') {
        msgErreur = `La colonne code est vide.`;
      }

      if (msgErreur !== '') {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: msgErreur,
        });
        return false;
      }
    }
    return true;
  } */

  trackId(index: number, item: IBeneficiaireCotisation): number {
    return item.idBeneficiaire!;
  }

  refresh(): void {
    window.location.reload();
  }

  /*delete(beneficiaire: IBeneficiaire): void {
    const modalRef = this.modalService.open(BeneficiaireDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.beneficiaire = beneficiaire;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPage();
      }
    });
  }*/

  /*name of the excel-file which will be downloaded. */

  /*  exportexcel(): void {
    /* table id is passed over here */

  /* const element = document.getElementById('excel-table');
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);

    /* generate workbook and add the worksheet */
  /*const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    /* save to file */
  /* XLSX.writeFile(wb, this.fileName);
  } */

  formatDate(dateString: Date): string {
    if (dateString === null || dateString === undefined) {
      return '';
    }
    const parts = dateString.toString().split('-');

    // Attention: new Date(year, month, day), le mois est 0-indexé donc -1
    const date = new Date(+parts[0], +parts[1] - 1, +parts[2]);

    return this.datePipe.transform(date, 'dd/MM/yyyy') ?? '';
  }

  getRegion(id: number): void {
    this.localiteService.find(id).subscribe((res: HttpResponse<ILocalite>) => {
      if (res.body) {
        this.region = res.body.libelle;

        // If currentStructure has idRegion, preselect the region and load departments
      }
    });
  }

  getDepartement(id: number): void {
    this.localiteService.find(id).subscribe((res: HttpResponse<ILocalite>) => {
      if (res.body) {
        this.departementBen = res.body.libelle;

        // If currentStructure has idRegion, preselect the region and load departments
      }
    });
  }

  getRegAndDept(regionId: number, departementId: number): Promise<{ region: string; departement: string }> {
    const localiteService = this.localiteService;

    return new Promise((resolve, reject) => {
      let region = 'N/A';
      let departement = 'N/A';

      localiteService.find(regionId).subscribe({
        next(regionRes: HttpResponse<ILocalite>) {
          if (regionRes.body?.libelle) {
            region = regionRes.body.libelle;
          }

          localiteService.find(departementId).subscribe({
            next(deptRes: HttpResponse<ILocalite>) {
              if (deptRes.body?.libelle) {
                departement = deptRes.body.libelle;
              }

              console.log('Résultat localité:', { regionRes: regionRes.body, deptRes: deptRes.body });
              resolve({ region, departement });
            },
            error(err: any) {
              console.error('Erreur lors du chargement du département:', err);
              reject(err);
            },
          });
        },
        error(err: any) {
          console.error('Erreur lors du chargement de la région:', err);
          reject(err);
        },
      });
    });
  }

  exportAllBeneficiaireXlsxmethod(): void {
    this.clickExport = true;
    this.exportAllBeneficiaireXlsx();
  }

  exportAllBeneficiaireXlsx(): void {
    this.fileName = 'Liste de tous les beneficiaires.xlsx';
    this.clickExport = true;
    this.isLoading = true;

    const page = 1;
    const dontNavigate = true;
    const pageToLoad = page ?? this.page ?? 1;
    const dateFormat = 'yyyy-MM-dd';
    const now = this.datePipe.transform(new Date(), dateFormat);

    if (this.currentstructure?.codeTypeStructure === 'SRMSD') {
      this.regionselected = this.currentstructure?.idRegion ?? null;
    }

    try {
      // Determine which search to perform
      if (this.motClesAll && !this.typeBeneficiaireAll && !this.communeAll && !this.regionselected && !this.departementselected) {
        this.searchBeneficiaireAllInList(this.motClesAll);
      } else if (this.typeBeneficiaireAll && !this.motClesAll && !this.communeAll && !this.regionselected && !this.departementselected) {
        this.searchBeneficiaireAllByType(pageToLoad, this.typeBeneficiaireAll, page);
      } else if (this.communeAll && !this.typeBeneficiaireAll && !this.motClesAll && !this.regionselected && !this.departementselected) {
        this.searchBeneficiaireAllByCommune(pageToLoad, this.communeAll, page);
      } else if (!this.communeAll && !this.typeBeneficiaireAll && !this.motClesAll && !this.regionselected && !this.departementselected) {
        this.allBenefQuery(pageToLoad, now, page, dontNavigate);
        this.beneficiaires = [];
      } else {
        this.searchAllBenefByMulticritere(
          this.motClesAll!,
          this.typeBeneficiaireAll!,
          this.communeAll!,
          pageToLoad,
          now,
          page,
          this.regionselected!,
          this.departementselected,
          dontNavigate
        );
      }
      console.log('List to export:', this.listToExport);

      setTimeout(() => {
        // Prepare data for export
        this.prepareExportData();

        // Generate appropriate headings
        const heading = this.generateExportHeadings();

        // Perform export
        this.exportBeneficiaireXlsx(this.listToExport!, heading);
      }, 15000);

      this.clickExport = false;
    } catch (error) {
      console.error('Error during export:', error);
      // Handle error appropriately (show message to user, etc.)
      this.clickExport = false;
    } finally {
      this.isLoading = false;
    }
  }

  async enrichWithLocaliteData(): Promise<void> {
    if (!this.listToExport) {
      return;
    }

    console.log('Enriching localite data for export...', this.listToExport);

    const requests = this.listToExport.map(async element => {
      if (element.regionId && element.departementId) {
        try {
          const regionId = Number(element.regionId);
          const departementId = Number(element.departementId);

          const [regionRes, deptRes] = await Promise.all([
            this.localiteService.find(regionId).toPromise(),
            this.localiteService.find(departementId).toPromise(),
          ]);

          element.region = regionRes?.body?.libelle ?? 'N/A';
          element.departement = deptRes?.body?.libelle ?? 'N/A';

          console.log('Localite data:', { region: element.region, departement: element.departement });
        } catch (error) {
          console.error('Error loading localite data:', error);
          element.region = 'Erreur';
          element.departement = 'Erreur';
        }
      } else {
        element.region = 'N/A';
        element.departement = 'N/A';
      }
      delete element.regionId;
      delete element.departementId;
    });

    await Promise.all(requests);
  }

  prepareExportData(): void {
    if (!this.listToExport) {
      return;
    }

    this.listToExport.forEach(element => {
      if (element.nom && element.prenom) {
        element.dateNaissance = this.formatDate(element.dateNaissance);
      }
      element.dateAdhesion = this.formatDate(this.datePipe.transform(element.dateAdhesion, 'yyyy-MM-dd') ?? element.dateAdhesion);
      delete element.regionId;
      delete element.departementId;
      if (this.currentstructure?.codeStructure !== 'CSU') {
        delete element.region;
        delete element.departement;
      }
    });
  }

  generateExportHeadings(): string[][] {
    const baseHeadings = [
      'Date adhesion',
      'Code',
      'Type bénéficiaire',
      'Adherent',
      'Lien avec adhérent',
      'Prenom',
      'Nom',
      'Sexe',
      'Date de naissance',
      'Lieu de naissance',
      'Commune de résidence',
      'Téléphone',
      'Type piéce',
      'Num. Piéce',
      'aligner',
      'Num. RNU',
      'Etat carte',
    ];

    if (this.currentstructure?.codeStructure === 'CSU' || this.currentstructure?.codeTypeStructure === 'SRMSD') {
      // Insert region and department after Lieu de naissance
      const csuHeadings = [...baseHeadings];
      csuHeadings.splice(10, 0, 'Region', 'Departement');
      return [csuHeadings];
    }

    return [baseHeadings];
  }

  exportBeneficiaireAjour(): void {
    this.fileName = 'Liste des bénéficiaires à jour.xlsx';

    this.isLoading = true;
    const pageToLoad: number = this.pageAjour ?? this.pageAjour ?? 1;
    const dateFormat = 'yyyy-MM-dd';
    const now = this.datePipe.transform(new Date(), dateFormat);
    const page = 1;
    const dontNavigate = true;

    this.clickExport = true;

    if (this.currentstructure?.codeTypeStructure === 'SRMSD') {
      this.regionselectedAjour = this.currentstructure?.idRegion ?? null;
    }

    // Determine which search to perform
    if (
      this.motClesAJour &&
      !this.typeBeneficiaireAJour &&
      !this.communeAJour &&
      !this.dateDebut &&
      !this.dateFin &&
      !this.regionselectedAjour &&
      !this.departementselectedAjour
    ) {
      this.loadAllAjourByMotCle(page, this.motClesAJour, pageToLoad, now);
    } else if (
      this.typeBeneficiaireAJour &&
      !this.motClesAJour &&
      !this.communeAJour &&
      !this.dateDebut &&
      !this.dateFin &&
      !this.regionselectedAjour &&
      !this.departementselectedAjour
    ) {
      this.loadAllAjourByType(page, this.typeBeneficiaireAJour, pageToLoad, now);
    } else if (
      this.communeAJour &&
      this.regionselectedAjour &&
      this.departementselectedAjour &&
      !this.typeBeneficiaireAJour &&
      !this.motClesAJour &&
      !this.dateDebut &&
      !this.dateFin
    ) {
      this.loadAllAjourByCommune(page, this.communeAJour, pageToLoad, now);
    } else if (
      this.dateDebut &&
      this.regionselectedAjour &&
      this.departementselectedAjour &&
      !this.typeBeneficiaireAJour &&
      !this.communeAJour &&
      !this.motClesAJour &&
      !this.dateFin
    ) {
      this.loadAllAjourByDateDebut(page, this.dateDebut, pageToLoad, now);
    } else if (
      this.dateFin &&
      this.regionselectedAjour &&
      this.departementselectedAjour &&
      !this.typeBeneficiaireAJour &&
      !this.communeAJour &&
      !this.dateDebut &&
      !this.motClesAJour
    ) {
      this.loadAllAjourByDateFin(page, this.dateFin, pageToLoad, now);
    } else if (
      this.regionselectedAjour &&
      this.departementselectedAjour &&
      !this.dateFin &&
      !this.typeBeneficiaireAJour &&
      !this.communeAJour &&
      !this.dateDebut &&
      !this.motClesAJour
    ) {
      this.loadAllAjour(page, now, pageToLoad, dontNavigate);
      this.beneficiaires = [];
    } else {
      this.loadAllAjourByMulticritere(
        this.motClesAJour!,
        this.typeBeneficiaireAJour!,
        this.communeAJour!,
        this.regionselectedAjour!,
        this.departementselectedAjour!,
        this.dateDebut!,
        this.dateFin!,
        page,
        pageToLoad,
        now
      );
    }
    console.log('List to export:', this.listAJourToExport);
    setTimeout(() => {
      this.prepareAJourExportData();
      const heading = this.generateAJourExportHeadings();
      this.exportBeneficiaireXlsx(this.listAJourToExport, heading, true);
      this.clickExport = false;
    }, 15000);
  }

  prepareAJourExportData(): void {
    if (!this.listAJourToExport) {
      return;
    }

    this.listAJourToExport.forEach(element => {
      // Format dates
      element.dateAdhesion = element.dateAdhesion
        ? this.formatDate(this.datePipe.transform(element.dateAdhesion, 'yyyy-MM-dd') ?? element.dateAdhesion)
        : '';
      element.dateNaissance = element.dateNaissance ? this.formatDate(element.dateNaissance) : '';
      element.dateDebutc = element.dateDebutc ? this.formatDate(element.dateDebutc) : '';
      element.dateFinc = element.dateFinc ? this.formatDate(element.dateFinc) : '';
      element.etatCarte = 'N/A';

      // Remove unnecessary fields
      delete element.regionId;
      delete element.departementId;

      if (this.currentstructure?.codeStructure !== 'CSU' || this.currentstructure?.codeTypeStructure !== 'SRMSD') {
        delete element.region;
        delete element.departement;
      }
    });
  }

  generateAJourExportHeadings(): string[][] {
    const baseHeadings = [
      'Date adhesion',
      'Code',
      'Type bénéficiaire',
      'Adherent',
      'Lien avec adhérent',
      'Prenom',
      'Nom',
      'Sexe',
      'Date de naissance',
      'Lieu de naissance',
      'Commune de résidence',
      'Téléphone',
      'Type piéce',
      'Num. Piéce',
      'aligner',
      'Num. RNU',
      'Montant cotisation',
      'Date debut cotisation',
      'Date fin cotisation',
      'Etat carte',
    ];

    if (this.currentstructure?.codeStructure === 'CSU' || this.currentstructure?.codeTypeStructure === 'SRMSD') {
      // Insert region and department after Lieu de naissance
      console.log('Generating headings for CSU or SRMSD');
      console.log('Base headings:', baseHeadings);
      const csuHeadings = [...baseHeadings];
      csuHeadings.splice(10, 0, 'Region', 'Departement');
      return [csuHeadings];
    }

    return [baseHeadings];
  }
  exportBeneficiaireXlsx(list: any, heading: any, type?: boolean): void {
    //const element = document.getElementById('table-to-download');

    /*  if (type) {
      
    } */

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);

    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.sheet_add_aoa(ws, heading);

    XLSX.utils.sheet_add_json(ws, list, { origin: 'A2', skipHeader: true });

    //wb.Props!.Title! = 'Liste des bénéficiaires à jour';

    XLSX.utils.book_append_sheet(wb, ws, 'Beneficiaire à jour');

    /* save to file */
    XLSX.writeFile(wb, this.fileName!);
  }

  loadBeneficiare(): void {
    this.data = [];
    let idStructure;
    this.currentstructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    this.beneficiaireService.queryBeneficiaireAjour(idStructure).subscribe(
      (res: HttpResponse<IBeneficiaireCotisation[]>) => {
        /*  this.beneficiaireCotisations = res.body;
          if (this.beneficiaireCotisations.length != null && this.beneficiaireCotisations.length != 0) {
              this.donnees = Object.keys(this.beneficiaireCotisations).map(i => this.beneficiaireCotisations[i]);
              // this.donnees.forEach(element => {
              //     console.log('donnees ++ ' + element);
              // });
              for (let e of this.beneficiaireCotisations) {
                  const dateFormat = 'dd-MM-yyyy';
                  this.dataBenef = {
                      INA: e.immatriculation,
                      'Numero Adhérent': e.numeroAdherant,
                      'Type Groupe': e.typeGroupe,
                      'Code assuré': e.codeBeneficiaire,
                      'Date Inscription': this.datePipe.transform(e.dateInscription, dateFormat),
                      'Lien de parente': e.lienParente,
                      'Date Paiement Droit Adhesion': this.datePipe.transform(e.datePaiementDroitAdhesion, dateFormat),
                      Prénom: e.prenom,
                      Nom: e.nom,
                      Genre: e.genre.charAt(0).toUpperCase(),
                      'Date de Naissance': this.datePipe.transform(e.dateNaissance, dateFormat),
                      'Lieu deNaissance': e.lieuNaissance,
                      'Type Pièce': e.typePiece,
                      Pièce: e.piece,
                      Adresse: e.adresse,
                      Telephone: e.telephone,
                      Email: e.email,
                      'Type Bénéficiaire': e.typeBeneficiaire,
                      'Date Début Cotisation': this.datePipe.transform(e.dateDebutCotisation, dateFormat),
                      'Date Fin Cotisation': this.datePipe.transform(e.dateFinCotisation, dateFormat)
                  };

                  this.data.push(this.dataBenef);
              }
              // console.log(this.data);
              this.excelService.exportAsExcelFile(
                  this.data,
                  'BENEFICIAIRES_' + this.stateStorageService.getUserInfos().codeStructure
              );
          } else this.jhiAlertService.info("Il n'existe pas de BENEFICIAIRES"); */
      }
      // (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  previousState(): void {
    window.history.back();
  }

  affichageStatistiqueImportation(statistiqueImportation: IStatistiqueImportation): void {
    const modalRef = this.modalService.open(StatistiqueImportationComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.statistiqueImportation = statistiqueImportation;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      // this.loadPage();
    });
  }

  decocheTout(): void {
    if (this.beneficiaires) {
      for (let i = 0; i < this.beneficiaires.length; i++) {
        this.beneficiaires[i].isChecked = false;
      }
    }
  }

  onToggleClicked(parent: IBeneficiaire): void {
    parent.id;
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

        //this.loadPage(pageNumber, true);
        //this.loadAllBeneficiaire(pageNumber, true);

        /*this.loadPage(pageNumber, true);
        this.loadAllBeneficiaire(pageNumber, true);
        this.loadBeneficiaireNonAJour(pageNumber, true);
        this.loadBeneficiaireAEcheance(pageNumber, true);
        this.loadBeneficiaireEnAttente(pageNumber, true);
        this.loadBeneficiaireRejete(pageNumber, true);*/
      }
    });
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IResponse>>, numeroLigne: number): void {
    result.subscribe(
      (res: HttpResponse<IResponse>) => this.onSaveSuccess(res.body, numeroLigne),
      (res: any) => this.onSaveError(res.error.title !== undefined ? res.error.title : null, numeroLigne)
    );
  }

  protected onSaveSuccess(response: IResponse | undefined | null, numeroLigne: number): void {
    if (response) {
      if (response.status === true) {
        // Importation ligne effectuée avec succès
        this.nbreLigneImporte++;
        this.nbreLigne--;
        if (this.statistiqueImportation) {
          this.statistiqueImportation.nbreLigneImporte = this.nbreLigneImporte;
        }

        if (this.nbreLigne === 0) {
          if (this.statistiqueImportation) {
            this.affichageStatistiqueImportation(this.statistiqueImportation);
          }
          Swal.fire({
            icon: 'success',
            title: 'Erreur',
            text: 'Importation  effectuée avec succès.',
          });
          this.isImport = false;
          this.loadPage();
        }
      } else if (response.status === false) {
        // Echec Importation ligne
        this.nbreLigneEchec++;
        this.nbreLigne--;
        const erreurImportation: ErreurImportation = {
          ligne: numeroLigne,
          message: response.msg,
        };

        if (this.statistiqueImportation) {
          this.erreurs?.push(erreurImportation);
          this.statistiqueImportation.erreurs = this.erreurs;
          this.statistiqueImportation.nbreLigneEchec = this.nbreLigneEchec;
        }
        if (this.nbreLigne === 0) {
          if (this.statistiqueImportation) {
            this.affichageStatistiqueImportation(this.statistiqueImportation);
          }
          Swal.fire({
            icon: 'success',
            title: 'Erreur',
            text: 'Importation  effectuée avec succès.',
          });

          this.isImport = false;
          this.loadPage();
        }
      }
    }
  }

  protected onSaveError(msgErreur: string, numeroLigne: number): void {
    this.nbreLigneEchec++;
    this.nbreLigne--;
    const erreurImportation: ErreurImportation = {
      ligne: numeroLigne,
      message: msgErreur,
    };

    if (this.statistiqueImportation) {
      this.erreurs?.push(erreurImportation);
      this.statistiqueImportation.erreurs = this.erreurs;
      this.statistiqueImportation.nbreLigneEchec = this.nbreLigneEchec;
    }
    if (this.nbreLigne === 0) {
      if (this.statistiqueImportation) {
        this.affichageStatistiqueImportation(this.statistiqueImportation);
      }
      Swal.fire({
        icon: 'success',
        title: 'Erreur',
        text: 'Importation  effectuée avec succès.',
      });
      this.listErreur?.push(msgErreur);
      this.isImport = false;
      this.loadPage();
    }
  }

  /* protected onSuccess(data: IBeneficiaire[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/beneficiaireAjour'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.beneficiaires = data ?? [];
    this.ngbPaginationPage = this.page;
  }*/

  protected onSuccess2(data: any, headers: HttpHeaders, page: number, navigate: boolean, nav: number): void {
    if (nav === 1) {
      this.allBeneficiaires = data ?? [];
      this.totalItems = Number(headers.get('X-Total-Count'));
    }
    if (nav === 2) {
      this.beneficiaires = data ?? [];
      this.totalItemsBenefAjour = Number(headers.get('X-Total-Count'));
    }
    if (nav === 3) {
      this.beneficiaireNonAjour = data ?? [];
      this.totalItemsBenefNonAjour = Number(headers.get('X-Total-Count'));
    }
    if (nav === 4) {
      this.beneficiaireAEcheance = data ?? [];
      this.totalItemsBenefAEcheance = Number(headers.get('X-Total-Count'));
    }

    if (nav === 5) {
      this.beneficiaireEnAttente = data ?? [];
      this.totalItemsBenefEnAttente = Number(headers.get('X-Total-Count'));
    }

    if (nav === 6) {
      this.beneficiaireRejete = data ?? [];
      this.totalItemsBenefRejete = Number(headers.get('X-Total-Count'));
    }
    //console.log(' this.beneficiairesajour', this.beneficiaires?.length);
    //this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    //this.ngbPaginationPage = this.page ?? 1;
  }
}
