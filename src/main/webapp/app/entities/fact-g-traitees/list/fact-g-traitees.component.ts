import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { combineLatest, Subject, Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime } from 'rxjs/operators';
import { SaisieFactGService } from 'app/entities/saisie-fact-g/service/saisie-fact-g.service';
import { FactGTraiteesService } from '../service/fact-g-traitees.service';
import { JhiParseLinks, JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { AccountService } from '../../../core/auth/account.service';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { ILocalite } from 'app/shared/model/localite.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { LocaliteService } from 'app/entities/localite';
import { TypeStructureService } from 'app/entities/type-structure';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';
import { IFactureTraiteImp } from 'app/shared/model/facture-traite-import';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { IUserInfos } from 'app/shared/model/userInfos';

@Component({
  selector: 'jhi-fact-g-traitees',
  templateUrl: './fact-g-traitees.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class FactGTraiteesComponent implements OnInit {
  factureGlobales?: IFactureGlobale[];
  factureGlobale!: IFactureGlobale | null;
  listToExport?: IFactureTraiteImp[] = [];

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
  benef?: IBeneficiaire;
  listFactInd?: IFactureIndividuel[];

  userInfo?: IUserInfos;

  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  ngbPaginationPage = 1;

  motCles!: string;
  numberSearched!: string;

  ngbModalRef!: NgbModalRef;
  factGTraitees: any;

  private CODE_REGION = 'RG';
  private CODE_CATEGORIE_PRESTATAIRE = 'PRESTATAIRE';

  constructor(
    protected factureGlobaleService2: FactGTraiteesService,
    protected saisieFactGService: SaisieFactGService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected eventManager: JhiEventManager,
    protected localiteService: LocaliteService,
    protected typeStructureService: TypeStructureService,
    private modalService: NgbModal,
    protected factureGlobaleService: SaisieFactGService,
    protected beneficiaireService: BeneficiaireService
  ) {}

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

  searchFactureGlobale(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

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

    if (this.montantSuperieur === undefined || this.montantSuperieur === null) {
      mntSuperieur = 0;
    }
    if (this.fromDate === undefined || this.fromDate === null) {
      this.fromDate = '';
    }

    if (this.toDate === undefined || this.toDate === null) {
      this.toDate = '';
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
          etat: EtatFactureGlobale.ACCEPTE || EtatFactureGlobale.REJETE || EtatFactureGlobale.REGLE || EtatFactureGlobale.TRAITE,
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
          etat: EtatFactureGlobale.ACCEPTE || EtatFactureGlobale.REJETE || EtatFactureGlobale.REGLE || EtatFactureGlobale.TRAITE,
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
          etat: EtatFactureGlobale.REGLE || EtatFactureGlobale.REJETE || EtatFactureGlobale.ACCEPTE || EtatFactureGlobale.TRAITE,
        })
        .subscribe((res: HttpResponse<IFactureGlobale[]>) => {
          console.log('res', res);
          this.isLoading = false;
          console.log('resoooooooooooooooooo', res.body);
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        });
    }
  }

  effacer(): void {
    console.log(' StructureId ::::', this.id_structure_connect);
    console.log(' RegionId ::::', this.regionId);
    console.log(' TypseStructureId ::::', this.typeStructureId);
    console.log(' PrestataireId ::::', this.prestataireId);
    console.log(' Date Debut ::::', this.fromDate);
    console.log(' Date Fin ::::', this.toDate);
    console.log(' Montant Inférieur ::::', this.montantInferieur);
    console.log(' Montant Supérieur ::::', this.montantSuperieur);
    this.regionId = undefined;
    this.typeStructureId = undefined;
    this.prestataireId = undefined;
    this.fromDate = undefined;
    this.toDate = undefined;
    this.montantInferieur = undefined;
    this.montantSuperieur = undefined;
    this.factureGlobales = [];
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
    //this.loadPage();
    this.factureGlobales = [];
  }
  trackId(index: number, item: IFactureGlobale): number {
    return item.id!;
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  export(fact: IFactureGlobale): void {
    this.listToExport = [];

    /*   this.factureGlobaleService.find(fact.id!).subscribe(res => {
      if (res.body) {
        fact = res.body;
      }
    });
 */

    this.factureGlobaleService2
      .getFactureIndivsByFactureGlobale({
        factureGlobaleId: fact.id,
        size: this.itemsPerPage,
        // sort: this.sort(),
      })
      .subscribe((rest: HttpResponse<IFactureIndividuel[]>) => {
        this.isLoading = false;
        if (rest.body) {
          fact.listFacturesIndivs = rest.body;
          this.listFactInd = rest.body;
        }
      });

    if (this.listFactInd !== null && this.listFactInd !== undefined && this.listFactInd.length > 0) {
      this.listFactInd?.forEach(f => {
        const factToExport: IFactureTraiteImp = {
          datePrisEnCharge: f.personnePhysique?.datePEC,
          prenom: f.personnePhysique?.prenom,
          nom: f.personnePhysique?.nom,
          codeAssure: f.personnePhysique?.code,
          typeAssure: f.personnePhysique?.typeBeneficiaire as string,
          numeroEnregistrement: 0,
          numeroLettreGaranti: 0,
          sexe: f.personnePhysique?.sexe,
          adresse: f.personnePhysique?.adresse,
          telephone: f.personnePhysique?.telephone,
          service: f.serviceTraitant,
          acte: 'N/A',
          prixUnitaire: f.montant,
          nombre: f.id,
          ticketModerarteur: f.ticketModerateur,
          tierPayant: f.tiersPayant,
        };

        this.listToExport?.push(factToExport);
      });

      const filename = ['Facture numero ', fact.code, '.xlsx'].join('');

      const heading = [
        [
          'Date de prise en charge',
          'Prenom',
          'Nom',
          'Code assuré',
          'Type assuré',
          'Numéro lettre de garantie',
          "Numéro d'enregistrement du registre du prestataire",
          'Sexe',
          'Adresse',
          'Telephone',
          'Service',
          'Acte',
          'Prix unitaire',
          'Nombre',
          'Ticket moderateur',
          'Tiers payant',
        ],
      ];

      console.log('listexp', this.listToExport);

      for (let index = 0; index < 1000; index++) {
        console.log(index);
      }

      if (this.listToExport.length > 0 && this.listToExport[0].codeAssure !== undefined && this.listToExport[0].codeAssure !== null) {
        this.exportFactureXlsx(this.listToExport, heading, filename);

        Swal.fire('Succès', 'Exportation effectuée avec succès', 'success');
      } else {
        Swal.fire('Erreur', 'Exportation a echouée', 'error');
      }
    }
  }

  exportFactureXlsx(list: any, heading: any, filename: string, type?: boolean): void {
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

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.factureGlobales = [];
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;

    if (this.userInfo !== null && this.userInfo !== undefined && this.userInfo.codeRoleMetier?.toUpperCase() === 'SR') {
      this.saisieFactGService
        .getFactureTraiteByRegionId({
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
        .getFactureTraiteNC({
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
          .getFactureTraite({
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
    // console.log(' this.id_structure_connect=!!!',  this.id_structure_connect);
  }

  ngOnInit(): void {
    this.userInfo = this.stateStorageService.getUserInfos();
    // this.handleNavigation();
    this.getRegions();
    this.getDepartement();
    this.getTypeStructuresPrestataire();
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

  protected paginateFactureGlobales(data: IFactureGlobale[], headers: HttpHeaders): void {
    // this.links = this.parseLinks.parse(headers.get('link'));
    // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    this.factureGlobales = data;
  }

  protected onMessage(message: string): void {
    this.jhiAlertService.info(message, null);
  }

  protected onSuccess(data: IFactureGlobale[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    console.log(' this.totalItems ', this.totalItems);
    this.page = page;
    if (navigate) {
      this.router.navigate(['/fact-g-traitees'], {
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
