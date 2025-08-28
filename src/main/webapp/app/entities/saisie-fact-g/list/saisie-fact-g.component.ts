import { Component, OnInit } from '@angular/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subscription } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { FactureGlobale, IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { NgbModalRef, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ILocalite } from 'app/shared/model/localite.model';
import { SaisieFactGService } from '../service/saisie-fact-g.service';
import { AccountService } from '../../../core/auth/account.service';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { LocaliteService } from '../../localite/localite.service';
import { TypeStructureService } from '../../type-structure/type-structure.service';
import { ITEMS_PER_PAGE } from '../../../config/pagination.constants';
import { IFactureImport } from '../../../shared/model/facture-import-model';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';
import { DATE_FORMAT, DATE_FORMAT2 } from 'app/config/input.constants';
import dayjs from 'dayjs';
import { DatePipe } from '@angular/common';
import { IUserInfos } from 'app/shared/model/userInfos';

@Component({
  selector: 'jhi-saisie-fact-g',
  templateUrl: './saisie-fact-g.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class SaisieFactGComponent implements OnInit {
  currentAccount: any;
  factureGlobales?: IFactureGlobale[];
  error: any;
  listToExport?: IFactureImport[] = [];
  isSaving?: boolean;
  fact?: IFactureGlobale;

  userInfo?: IUserInfos;

  msgErreur?: string;
  message?: string = '';
  listErreur?: string[];

  file?: File;
  jsonData?: any;

  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  previousPage: any;
  reverse: any;

  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  v_typeStructure?: number;
  structures?: IStructure[];
  structuresTypestructure?: IStructure[];
  typestructuresCategorie?: ITypeStructure[];
  factureGlobalesRecherchees?: IFactureGlobale[];
  v_structure?: number;
  id_structure_connect?: number;

  prestataires?: IPrestataire[] | null;
  prestataire?: IPrestataire;
  typePrestataires?: ITypePrestataire[];
  typePrestataire?: ITypePrestataire;

  typeStructures?: ITypeStructure[] | null;
  typeStructureId?: number;

  ngbModalRef?: NgbModalRef;

  fromDate?: string;
  toDate?: string;
  regions?: ILocalite[] | null;
  departements?: ILocalite[] | null;
  regionId?: number;
  departementId?: number;
  prestataireId?: number;

  montantInferieur?: number;
  montantSuperieur?: number;

  private CODE_REGION = 'RG';
  private CODE_CATEGORIE_PRESTATAIRE = 'PRESTATAIRE';

  constructor(
    protected factureGlobaleService: SaisieFactGService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected eventManager: JhiEventManager,
    private modalService: NgbModal,
    protected localiteService: LocaliteService,
    protected typeStructureService: TypeStructureService,
    private datePipe: DatePipe
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.routeData = this.activatedRoute.data.subscribe(data => {
      // this.page = data.pagingParams.page;
      this.previousPage = data.pagingParams.page;
      this.reverse = data.pagingParams.ascending;
      this.predicate = data.pagingParams.predicate;
    });
  }

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.userInfo = this.stateStorageService.getUserInfos();

    this.handleNavigation();
    //this.registerChangeInFactureGlobales();
    this.getRegions();
    this.getTypeStructuresPrestataire();
    this.loadAll();

    if (this.userInfo.codeRoleMetier === 'SR') {
      this.getDepartement();
    }
  }

  loadAll(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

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

    if (this.typeStructureId === undefined || this.typeStructureId === null) {
      this.typeStructureId = 0;
    }

    if (this.prestataireId === undefined || this.prestataireId === null) {
      this.prestataireId = 0;
    }

    this.factureGlobaleService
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
        etat: EtatFactureGlobale.SAISIE,
      })
      .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
        console.log('res', res);
        this.isLoading = false;
        console.log('resoooooooooooooooooo', res.body);
        this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
      });
  }

  /* transition(): void {
    this.router.navigate(['/saisie-fact-g'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        // sort: this.sort
        // sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
      },
    });
    this.loadAll();
  }*/

  clear(): void {
    this.page = 0;
    /* this.router.navigate([
      '/facture-globale',
      {
        page: this.page,
        // sort: this.sort
        // sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
      },
    ]); */
    this.loadAll();
  }

  trackId(index: number, item: IFactureGlobale): any {
    return item.id;
  }

  /*registerChangeInFactureGlobales(): void {
    //  this.eventSubscriber = this.eventManager.subscribe('factureGlobaleListModification', response => this.loadAll());
  }*/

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

  getPrestataireByRegionAndTypeStructure(typeStructureId: any, regionId: any): void {
    console.log('   1..................... ', typeStructureId);
    console.log('   2..................... ', regionId);
    this.prestataires = [];

    if (typeStructureId !== undefined && (regionId === undefined || regionId === null)) {
      this.factureGlobaleService.queryPrestataireByTypeStructure(typeStructureId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.prestataires = res.body;
        console.log(' this.prestataires', this.prestataires);
      });
    } else if ((typeStructureId === undefined || typeStructureId === null) && regionId !== undefined) {
      this.factureGlobaleService.queryPrestataireByRegion(regionId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.prestataires = res.body;
        console.log(' this.prestataires', this.prestataires);
      });
    } else if (typeStructureId !== undefined && regionId !== undefined) {
      this.factureGlobaleService
        .queryPrestataireRegionAndTypeStructure(typeStructureId, regionId)
        .subscribe((res: HttpResponse<IPrestataire[]>) => {
          // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
          this.prestataires = res.body;
        });
    }
  }

  getPrestataireByDepartementAndTypeStructure(typeStructureId: any, regionId: any): void {
    console.log('   1..................... ', typeStructureId);
    console.log('   2..................... ', this.departementId);
    this.prestataires = [];

    /* if (typeStructureId !== undefined && (regionId === undefined || regionId === null)) {
      this.factureGlobaleService.queryPrestataireByTypeStructure(typeStructureId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.prestataires = res.body;
        console.log(' this.prestataires', this.prestataires);
      });
    } else if ((typeStructureId === undefined || typeStructureId === null) && regionId !== undefined) {
      this.factureGlobaleService.queryPrestataireByRegion(regionId).subscribe((res: HttpResponse<IPrestataire[]>) => {
        // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
        this.prestataires = res.body;
        console.log(' this.prestataires', this.prestataires);
      });
    } else if (typeStructureId !== undefined && regionId !== undefined) {
      this.factureGlobaleService
        .queryPrestataireRegionAndTypeStructure(typeStructureId, regionId)
        .subscribe((res: HttpResponse<IPrestataire[]>) => {
          // this.prestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
          this.prestataires = res.body;
        });
    } */
  }

  chargementFichier(event: any): void {
    this.file = event.target.files[0];

    //console.log(this.file);
  }

  import(fact: IFactureGlobale): void {
    this.listToExport = [];

    this.factureGlobaleService.find(fact.id!).subscribe(res => {
      if (res.body) {
        fact = res.body;

        console.log('ressss', fact);

        const factToExport: IFactureImport = {
          prestataire: fact?.prestataire?.structure?.libelle,
          dateReception: fact.dateReception.format(DATE_FORMAT2) as Date,
          numeroFacture: fact.numero,
          periodeFact: [fact.dateDebut.format(DATE_FORMAT2) as Date, ' - ', fact.dateFin.format(DATE_FORMAT2) as Date].join(''),
          montant: fact.montant,
          nbPatient: fact.nbrFacturesIndiv,
          nbCasFacture: fact.nbrFacturesIndiv,
          montantCertifié: [fact.montant, ' (FCFA)'].join(''),
          montantPaye: fact.montant,
          datePaiement: fact.dateEmission.format(DATE_FORMAT2) as Date,
          observation: fact.description,
        };

        const filename = ['Facture numero ', fact.code, '.xlsx'].join('');

        this.listToExport?.push(factToExport);
        const heading = [
          [
            'STRUCTURE',
            'DATE DE RECEPTION DE LA FACTURE',
            'NUMERO FACTURE',
            'PERIODE FACTUREE',
            'MONTANT FACTUREE',
            'NOMBRE DE PATIENTS FACTURES',
            'NOMBRE DE  CAS FACTURES',
            'MONTANT CERTIFIE (FCFA)',
            'MONTANT PAYE',
            'DATE PAIEMENT',
            'Observation',
          ],
        ];

        if (this.listToExport!.length > 0) {
          this.exportBeneficiaireXlsx(this.listToExport, heading, filename);

          Swal.fire('Succès', 'Importation effectuée avec succès', 'success');
        } else {
          Swal.fire('Erreur', 'Importation a echoué', 'error');
        }
      }
    });
  }

  exportBeneficiaireXlsx(list: any, heading: any, filename: string, type?: boolean): void {
    //const element = document.getElementById('table-to-download');

    /*  if (type) {
      
    } */

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);

    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.sheet_add_aoa(ws, heading);

    XLSX.utils.sheet_add_json(ws, list, { origin: 'A2', skipHeader: true });

    XLSX.utils.book_append_sheet(wb, ws, 'Facture');

    /* save to file */
    XLSX.writeFile(wb, filename);
  }

  searchFactureGlobale(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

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

    if (this.typeStructureId === undefined || this.typeStructureId === null) {
      this.typeStructureId = 0;
    }

    if (this.prestataireId === undefined || this.prestataireId === null) {
      this.prestataireId = 0;
    }

    this.handleNavigation();

    if (this.userInfo?.codeRoleMetier !== 'SR') {
      this.factureGlobaleService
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
          etat: EtatFactureGlobale.SAISIE,
        })
        .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
          console.log('res', res);
          this.isLoading = false;
          console.log('resoooooooooooooooooo', res.body);
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        });
    }

    if (this.userInfo?.codeRoleMetier === 'SR') {
      this.factureGlobaleService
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
          etat: EtatFactureGlobale.SAISIE,
        })
        .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
          console.log('res', res);
          this.isLoading = false;
          console.log('resoooooooooooooooooo', res.body);
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        });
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
        this.loadAll(pageNumber, true);
      }
    });
  }

  protected onSuccess(data: IFactureGlobale[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/saisie-fact-g'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.factureGlobales = data ?? [];
    this.factureGlobalesRecherchees = data ?? [];
    console.log('this.factureGlobales', this.factureGlobales);
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
