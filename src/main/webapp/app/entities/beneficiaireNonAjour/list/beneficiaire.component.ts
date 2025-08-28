import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { combineLatest, Observable } from 'rxjs';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

import { IBeneficiaire } from '../beneficiaire.model';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { BeneficiaireService } from '../service/beneficiaire.service';
import { BeneficiaireDeleteDialogComponent } from '../delete/beneficiaire-delete-dialog.component';
import * as XLSX from 'xlsx';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import * as dayjs from 'dayjs';
import { CotisationService } from 'app/entities/cotisation/service/cotisation.service';
import { ErreurImportation, IErreurImportation } from 'app/shared/model/erreur-importation';
import { IStatistiqueImportation, StatistiqueImportation } from 'app/shared/model/statistiques-importation';
import { IFormatImportationParticipantAyantDroit } from 'app/shared/model/format-importation-participant-ayant-droit';
import { IResponse } from 'app/shared/model/response.model';
import Swal from 'sweetalert2';
import { StatistiqueImportationComponent } from 'app/entities/beneficiaire/popup/statistique-importation';
import { skip } from 'rxjs/operators';
import { PaiementDroitAdhesionComponent } from 'app/entities/adhesion/popup/paiement-droit-adhesion';
import { BeneficiaireUpdateBenefComponent } from 'app/entities/beneficiaire/popup/beneficiaire-update.component';
import { IBeneficiaireCotisation } from 'app/shared/model/beneficiaireCotisation.model';
import { IModelToDownloadAJour } from 'app/shared/model/i-model-to-download-a-jour.model';
import { DatePipe } from '@angular/common';
import { IModelRegistreCotisationToDownload } from 'app/shared/model/i-model-registre-cotisation-export.model';
import { IUserInfos } from 'app/shared/model/userInfos';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

@Component({
  selector: 'jhi-beneficiaire',
  templateUrl: './beneficiaire.component.html',
})
export class BeneficiaireNonAjourComponent implements OnInit {
  beneficiaires?: IBeneficiaire[];
  beneficiairesList?: IBeneficiaireCotisation[];
  isLoading = false;
  totalItems = 0;
  itemsPerPage = 25;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  adhesion?: IAdhesion;
  beneficiaire?: IBeneficiaire;
  listAJourToExport?: IModelToDownloadAJour[];

  //Variables pour les fichiers Excels
  fileName = 'ExcelSheet.xlsx';
  file?: File;
  isSaving = false;
  arrayBuffer: any;
  isImport = false;
  statistiqueImportation?: IStatistiqueImportation;
  erreurs?: IErreurImportation[];
  typeAssureurList?: ITypeStructure[] = [];

  nbreLigne = 0;
  nbreLigneEchec = 0;
  cotisationId?: any;
  nbreLigneImporte = 0;
  listErreur?: string[];

  idA?: number;
  //Recherche
  code?: string;
  nom?: string;
  prenom?: string;
  adresse?: string;
  numeroPiece?: string;
  typePiece?: string;
  motCles!: string;
  //Today
  today = dayjs();
  idd: any;

  errorsMsg?: string = ' Veuillez effectuer une recherche';

  //import des modals
  modalRef?: NgbModalRef;

  clickExport?: boolean = false;

  currentStructure?: IUserInfos;
  structureCSU?: IStructure;

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    private stateStorageService: StateStorageService,
    protected beneficiaireService: BeneficiaireService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    protected adhesionService: AdhesionService,
    protected cotisationService: CotisationService,
    private http: HttpClient,
    private datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.motCles = '';
    this.currentStructure = this.stateStorageService.getUserInfos();

    this.activatedRoute.data.subscribe(({ beneficiaire }) => {
      this.idd = beneficiaire;
    });
    this.handleNavigation();

    if (this.currentStructure.codeTypeStructure === 'SRMSD') {
      console.log('SRMSD structure');

      this.beneficiaireService.getStructureCSU('CSU').subscribe(
        (res: HttpResponse<IStructure>) => {
          if (res.body) {
            this.structureCSU = res.body;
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
    }
  }

  loadAllAjour(page?: any, dontNavigate?: boolean): void {
    const pageToLoad: number = page ?? this.page ?? 1;

    const dateFormat = 'yyyy-MM-dd';
    const now = this.datePipe.transform(new Date(), dateFormat);

    if (this.motCles !== null && this.motCles !== undefined && this.motCles !== '') {
      this.loadAllAjourByMulticritere(this.motCles, now, page, pageToLoad);
    } else {
      this.loadPage(page, pageToLoad, now, dontNavigate);
    }
  }

  loadPage(page: number, pageToLoad: number, now: any, dontNavigate?: boolean): void {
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
          this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate);
          this.isLoading = false;
          this.totalItems = Number(res.headers.get('X-Total-Count'));
          this.page = page;
          // this.allBeneficiaires = res.body;
          this.ngbPaginationPage = this.page;
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      ); */

    this.beneficiairesList = [];

    let idStructure;
    this.currentStructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (this.clickExport) {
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
  }

  loadAllAjourByMulticritere(motcle: string, now: any, page?: any, pageToLoad?: any): void {
    if (motcle === undefined) {
      motcle = '';
    }

    let idStructure;
    this.currentStructure?.codeTypeStructure === 'SRMSD'
      ? (idStructure = this.structureCSU!.id)
      : (idStructure = this.stateStorageService.getUserInfos().idStructure!);

    if (!this.clickExport) {
      this.beneficiaireService
        .queryBeneficiaireAjourByMulticritere({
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
              this.onSuccess2(res.body, res.headers, pageToLoad, true);
              this.isLoading = false;
              this.totalItems = Number(res.headers.get('X-Total-Count'));
              this.page = page;
              //this.beneficiairesList = res.body;
              this.ngbPaginationPage = this.page!;
            }
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }

    /* this.beneficiaireService
      .queryBeneficiaireAjourByMulticritereInList({
        structureId: this.stateStorageService.getUserInfos().idStructure,
        motCle: motcle,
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
      ); */
  }

  reload(): void {
    this.loadAllAjour();
  }

  trackId(index: number, item: IBeneficiaireCotisation): string {
    return item.codeBenef!;
  }

  refresh(): void {
    window.location.reload();
  }

  recherche(): void {
    if (this.motCles !== '' && this.motCles !== null && this.motCles !== undefined) {
      const dateFormat = 'yyyy-MM-dd';
      const now = this.datePipe.transform(new Date(), dateFormat);
      this.loadAllAjourByMulticritere(this.motCles, now);
    } else {
      this.effacerRecherche();
    }
  }

  effacerRecherche(): void {
    this.motCles = '';
    this.loadAllAjour();
  }

  /*name of the excel-file which will be downloaded. */

  formatDate(dateString: Date): string {
    if (!dateString) {
      return '';
    }
    const parts = dateString.toString().split('-');

    // Attention: new Date(year, month, day), le mois est 0-indexé donc -1
    const date = new Date(+parts[0], +parts[1] - 1, +parts[2]);

    return this.datePipe.transform(date, 'dd/MM/yyyy') ?? '';
  }

  exportBeneficiaireAjour(): void {
    this.clickExport = true;
    console.log('Export Beneficiaire Ajour');
    if (this.motCles !== '' && this.motCles !== null && this.motCles !== undefined) {
      const dateFormat = 'yyyy-MM-dd';
      const now = this.datePipe.transform(new Date(), dateFormat);
      this.loadAllAjourByMulticritere(this.motCles, now);
    } else {
      this.loadAllAjour();
    }

    setTimeout(() => {
      this.fileName = 'Registre des cotisations.xlsx';

      this.prepareAJourExportData();
      const heading = this.generateAJourExportHeadings();
      this.exportexcel(this.listAJourToExport, heading, true);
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

      if (this.currentStructure?.codeStructure !== 'CSU' && this.currentStructure?.codeTypeStructure !== 'SRMSD') {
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

    if (this.currentStructure?.codeStructure === 'CSU' || this.currentStructure?.codeTypeStructure === 'SRMSD') {
      // Insert region and department after Lieu de naissance
      const csuHeadings = [...baseHeadings];
      csuHeadings.splice(10, 0, 'Region', 'Departement');
      return [csuHeadings];
    }

    return [baseHeadings];
  }

  exportexcel(list: any, heading: any, type?: boolean): void {
    //const element = document.getElementById('table-to-download');

    /*  if (type) {
      
    } */

    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);

    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.sheet_add_aoa(ws, heading);

    XLSX.utils.sheet_add_json(ws, list, { origin: 'A2', skipHeader: true });

    //wb.Props!.Title! = 'Liste des bénéficiaires à jour';

    XLSX.utils.book_append_sheet(wb, ws, 'Registre des cotisations');

    /* save to file */
    XLSX.writeFile(wb, this.fileName);
  }

  previousState(): void {
    window.history.back();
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
        this.loadAllAjour(pageNumber, true);
      }
    });
  }

  protected onSuccess2(data: IBeneficiaireCotisation[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    /* if (navigate) {
      this.router.navigate(['/beneficiaireNonAjour'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    } */
    this.beneficiairesList = data ?? [];
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
