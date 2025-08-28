import { Component, Input, OnInit, ViewChild } from '@angular/core';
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
import { BeneficiaireUpdateBenefComponent } from 'app/entities/beneficiaire/popup/beneficiaire-update.component';
import { DatePipe } from '@angular/common';
import { PaiementAvanceCotisationBenefComponent } from 'app/entities/adhesion/popup/paiement-avance-cotisation-benef';
import { finalize } from 'rxjs/operators';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { FormBuilder } from '@angular/forms';
import { ITableValeur, TableValeur } from 'app/shared/model/table-valeur.model';

@Component({
  selector: 'jhi-beneficiaire',
  templateUrl: './beneficiaireList.component.html',
})
export class BeneficiaireListComponent implements OnInit {
  beneficiaires?: IBeneficiaire[];
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  adhesion?: IAdhesion;
  beneficiaire?: IBeneficiaire;
  adherent?: IBeneficiaire | null;

  //Variables pour les fichiers Excels
  fileName = 'ExcelSheet.xlsx';
  file?: File;
  isSaving = false;
  arrayBuffer: any;
  isImport = false;
  statistiqueImportation?: IStatistiqueImportation;
  erreurs?: IErreurImportation[];

  nbreLigne = 0;
  nbreLigneEchec = 0;
  titulaireId?: any;
  nbreLigneImporte = 0;
  listErreur?: string[];
  etatBenefs?: TableValeur[] | null;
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
  radioOptions = '';
  //import des modals
  modalRef?: NgbModalRef;
  editForm = this.fb.group({
    id: [],
    code: [],
    codeMutuelle: [],
    nom: [],
    prenom: [],
    adresse: [],
    dateNaissance: [],
    lieuNaissance: [],
    telephone: [],
    email: [],
    sexe: [],
    etat: [],
    photo: [],
    photoContentType: [],
    numeroPiece: [],
    activitePrincipal: [],
    structureId: this.stateStorageService.getUserInfos().idStructure,
    userInsertId: [],
    userUpdateId: [],
    dateDebutc: [],
    dateFinc: [],
    dateInsert: [],
    dateUpdate: [],
    typeBeneficiaire: [],
    titulaire: [],
    typePiece: [],
    cotisation: [],
    relation: [],
    adherent: [],
    enceinte: [],
    adhesion: [],
    aligner: [],
    createwhithadhesion: [],
    trancheAge: [],
    autreRelation: [],
    commune: [],
  });

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    private stateStorageService: StateStorageService,
    protected beneficiaireService: BeneficiaireService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    protected fb: FormBuilder,
    private datePipe: DatePipe,
    protected adhesionService: AdhesionService,
    protected cotisationService: CotisationService,
    private http: HttpClient
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    //this.periodiciteByBeneficiaire();
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.beneficiaireService
      .querySearchBenef(this.stateStorageService.getUserInfos().idStructure!, this.idA!, this.code!, this.nom!, {
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  ngOnInit(): void {
    this.motCles = '';
    this.code = '';
    this.prenom = '';
    this.nom = '';
    this.titulaireId = this.activatedRoute.snapshot.paramMap.get('idList');
    this.idA = this.titulaireId;
    this.beneficiaireService.queryEtatBenef().subscribe((res: HttpResponse<ITableValeur[]>) => {
      this.isLoading = false;

      if (res) {
        this.etatBenefs = res.body;
        for (const option of this.etatBenefs!) {
          if (option.code !== undefined && option.libelle !== undefined) {
            this.radioOptions += `
        <label><input type="radio" name="option" value="${option.code}"> ${option.libelle}</label>

`;
          }
        }
      }
    });
    this.handleNavigation();
  }
  quitterGroupe(beneficiaire: IBeneficiaire): any {
    Swal.fire({
      title: "Veuillez choisir l'état",
      html: this.radioOptions,
      confirmButtonText: 'confirmer',
      showCancelButton: true,
      cancelButtonText: `Annuler`,
      cancelButtonColor: `#dc3545`,
    }).then(result => {
      if (result.isConfirmed) {
        const selectedOption = (<HTMLInputElement>document.querySelector('input[name="option"]:checked'))?.value;
        console.log('Option sélectionnée : ' + selectedOption);
        if (selectedOption !== undefined && selectedOption !== null) {
          beneficiaire.etat = selectedOption;
          this.subscribeToSaveResponseUpdate(this.beneficiaireService.update(beneficiaire));
        }
      }
    });
  }

  payerCotisation(beneficiaire: IBeneficiaire): any {
    this.isSaving = true;
    this.modalRef = this.modalService.open(PaiementAvanceCotisationBenefComponent, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });

    console.log('this.beneficiaire', beneficiaire);

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.beneficiaire = beneficiaire;
    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      this.isSaving = false;
      if (emit === 'success ajout') {
        this.loadPage();
        if (this.beneficiaire !== undefined) {
          // for (let i = 0; i < this.adhesions.length; i++) {
          if (this.beneficiaire.id === this.modalRef?.componentInstance.beneficiaire.id) {
            this.beneficiaire = this.modalRef?.componentInstance.beneficiaire;
            console.log('#################****', beneficiaire);
          }
          // }
        } else {
          console.log('##########DAns le else#######****', beneficiaire);
        }
        Swal.fire({
          icon: 'success',
          title: 'Succes',
          text: 'Paiement cotisations effectué avec succès',
        });
      } else if (emit === 'echec ajout') {
        Swal.fire('Erreur.', 'Echec cotisation vérifier les données saisies.', 'error');
      } else if (emit === 'journal introuvable') {
        Swal.fire('Erreur.', 'Journal Comptable Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'nature operation introuvable') {
        Swal.fire('Erreur.', 'Nature Opération Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'type plan comptable introuvable') {
        Swal.fire('Erreur.', 'Type Plan Comptable Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'compte introuvable') {
        Swal.fire('Erreur.', 'Compte Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'banque introuvable') {
        Swal.fire('Erreur.', 'Banque Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'caisse introuvable') {
        Swal.fire('Erreur.', 'Caisse Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'journal caisse introuvable') {
        Swal.fire('Erreur.', 'Journal Caisse Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'journal banque introuvable') {
        Swal.fire('Erreur.', 'Journal Banque Introuvable', 'error');
        this.decocheTout();
      }
    });
    return this.modalRef;
  }

  /////////////////////////////////////////////////////////////

  add(event: any, beneficiaire: IBeneficiaire): void {
    if (this.beneficiaires) {
      this.beneficiaire = beneficiaire;
      //this.decocheTout();
      beneficiaire.isChecked = event.target.checked;
    }
  }

  reload(): void {
    this.loadPage();
    //this.periodiciteByBeneficiaire();
  }

  chargementFichier(event: any): void {
    this.file = event.target.files[0];
  }

  /* saveMany(): void {
    this.isSaving = true;
    this.nbreLigne = 0;

    if (typeof this.file !== 'undefined') {
      const fileReader = new FileReader();
      fileReader.onload = e => {
        this.arrayBuffer = fileReader.result;
        const data = new Uint8Array(this.arrayBuffer);
        const arr = [];
        for (let i = 0; i !== data.length; ++i) {
          arr[i] = String.fromCharCode(data[i]);
        }
        const bstr = arr.join('');
        const workbook = XLSX.read(bstr, { type: 'binary' });
        const first_sheet_name = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[first_sheet_name];
        const h: any[] = this.get_header_row(worksheet);

        if (this.beneficiaires!.length + 1 > this.beneficiaire!.adhesion!.nbrMembre!) {
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Nombre de beneficiaire supérieur à la taille du groupe !',
          });
          this.decocheTout();

          return;
        }

        if (
          h.length === 15 &&
          h[0] === 'code' &&
          h[1] === 'nom' &&
          h[2] === 'prenom' &&
          h[3] === 'sexe' &&
          h[4] === 'adresse' &&
          h[5] === 'dateNaissance' &&
          h[6] === 'lieuNaissance' &&

          h[7] === 'telephone' &&
          h[8] === 'typePiece' &&
          h[9] === 'numeroPiece' &&
          h[10] === 'aligner' &&
          h[11] === 'adherent'&&
          h[12] === 'activitePrincipal' &&
          h[13] === 'email' &&
          h[14] === 'enceinte'
        ) {
          const datas: Array<IFormatImportationParticipantAyantDroit> = XLSX.utils.sheet_to_json(worksheet, { raw: true });
          if (datas.length > 0) {
            if (this.validationInfosExel(datas)) {
              this.erreurs = [];
              this.nbreLigne = datas.length;
              this.statistiqueImportation = new StatistiqueImportation();
              // this.statistiqueImportation.erreurs = IErreurImportation[];
              this.statistiqueImportation.nbreligneTotal = this.nbreLigne;

              // Enregistrement des beneficiaires
              for (const ligneImportee of datas) {
                if (ligneImportee.code != null) {
                  const beneficiaire: IFormatImportationParticipantAyantDroit = {
                    sexe: ligneImportee.sexe,
                    nom: ligneImportee.nom,
                    prenom: ligneImportee.prenom,
                    dateNaissance: ligneImportee.dateNaissance,
                    lieuNaissance: ligneImportee.lieuNaissance,
                    typeBeneficiaire: this.beneficiaire?.typeBeneficiaire,
                    typePiece: ligneImportee.typePiece,
                    numeroPiece: ligneImportee.numeroPiece,
                    activitePrincipal: ligneImportee.activitePrincipal,
                    adresse: ligneImportee.adresse,
                    telephone: ligneImportee.telephone,
                    email: ligneImportee.email,
                    aligner: ligneImportee.aligner,
                    adherent: ligneImportee.adherent,
                    structureId: this.beneficiaire?.structureId,
                    userInsertId: this.beneficiaire?.userInsertId,
                    userUpdateId: this.beneficiaire?.userUpdateId,
                    adhesion: this.beneficiaire?.adhesion,
                    titulaire: this.beneficiaire?.titulaire,
                  };
                  //this.isImport = true;
                  setTimeout(
                    () => this.subscribeToSaveResponse(this.beneficiaireService.importer(beneficiaire), ligneImportee.numeroLigne ?? 0),
                    2000
                  );
                  // this.subscribeToSaveResponse(this.adhesionService.importer(adhesion));
                }
              }
              this.loadPage();
              Swal.fire({
                icon: 'success',
                title: 'Erreur',
                text: 'Importation effectuée avec succès.',
              });
            }
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Le fichier est vide.',
            });
          }
        } else if (
          h.length !== 15 ||
          h[0] !==  'code' ||
          h[1] !==  'nom' ||
          h[2] !==  'prenom' ||
          h[3] !==  'sexe' ||
          h[4] !==  'adresse' ||
          h[5] !==  'dateNaissance' ||
          h[6] !==  'lieuNaissance' ||
          h[7] !==  'telephone' ||
          h[8] !==  'typePiece' ||
          h[9] !==  'numeroPiece' ||
          h[10] !==  'aligner' ||
          h[11] !==  'adherent'||
          h[12] !==  'activitePrincipal' ||
          h[13] !==  'email' ||
          h[14] !==  'enceinte'
        ) {
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text:
              'Fichier invalide, il doit avoir (15) colonnes (code, nom, prenom, sexe, adresse, dateNaissance, lieuNaissance, telephone, typePiece, numeroPiece .....)',
          });
        }
      };
      fileReader.readAsArrayBuffer(this.file);
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Vous devez dabord charger un fichier excel.',
      });
    }
    this.isSaving = false;
  }
 */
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

  validationInfosExel(beneficiaires: IFormatImportationParticipantAyantDroit[]): boolean {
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
      } else if (beneficiaires[i].activitePrincipal === undefined || beneficiaires[i].activitePrincipal?.toString()?.trim() === '') {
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
  }

  trackId(index: number, item: IBeneficiaire): number {
    if (item.isChecked === true) {
      console.log(item.id!);
    }
    return item.id!;
  }

  refresh(): void {
    window.location.reload();
  }

  delete(beneficiaire: IBeneficiaire): void {
    const modalRef = this.modalService.open(BeneficiaireDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.beneficiaire = beneficiaire;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPage();
      }
    });
  }

  recherche(): void {
    this.loadPage();
  }

  effacerRecherche(): void {
    this.code = '';
    this.prenom = '';
    this.nom = '';
  }

  /*name of the excel-file which will be downloaded. */

  exportexcel(): void {
    /* table id is passed over here */

    const element = document.getElementById('excel-table');
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);

    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    /* save to file */
    XLSX.writeFile(wb, this.fileName);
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

  // Cette fonction permet d'effectuer le paiement d'adhesion groupé groupée
  AjoutBeneficiaire(): any {
    if (this.beneficiaire === undefined || this.beneficiaire?.isChecked === false) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Vous devez dabord choisir un adherent!',
      });
      this.decocheTout();

      return;
    }
    if (this.beneficiaire.prenom === null && this.beneficiaire.nom === null) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Vous devez dabord rensignez les informations de ladherent!',
      });
      this.decocheTout();

      return;
    }
    if (this.beneficiaires!.length + 1 > this.beneficiaire.adhesion!.nbrMembre!) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Nombre de beneficiaire supérieur à la taille du groupe !',
      });
      this.decocheTout();

      return;
    }

    this.isSaving = true;
    this.modalRef = this.modalService.open(BeneficiaireUpdateBenefComponent, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.beneficiaire = this.beneficiaire;

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      this.isSaving = false;
      if (emit === 'success ajout') {
        if (this.beneficiaires !== undefined) {
          for (let i = 0; i < this.beneficiaires.length; i++) {
            if (this.beneficiaires[i].id === this.modalRef?.componentInstance.beneficiaire.id) {
              this.beneficiaires[i] = this.modalRef?.componentInstance.beneficiaire;
              break;
            }
          }
        }
        Swal.fire('Succès', 'Bénéficiaire ajouté avec succès', 'success');
      }
      this.decocheTout();
    });
    return this.modalRef;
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
        this.loadPage(pageNumber, true);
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

  protected updateForm(beneficiaire: IBeneficiaire): void {
    this.editForm.patchValue({
      id: beneficiaire.id,
      code: beneficiaire.code,
      codeMutuelle: beneficiaire.codeMutuelle,
      nom: beneficiaire.nom,
      prenom: beneficiaire.prenom,
      adresse: beneficiaire.adresse,
      dateNaissance: beneficiaire.dateNaissance,
      lieuNaissance: beneficiaire.lieuNaissance,
      telephone: beneficiaire.telephone,
      email: beneficiaire.email,
      sexe: beneficiaire.sexe,
      etat: beneficiaire.etat,
      photo: beneficiaire.photo,
      photoContentType: beneficiaire.photoContentType,
      numeroPiece: beneficiaire.numeroPiece,
      activitePrincipal: beneficiaire.activitePrincipal,
      structureId: this.stateStorageService.getUserInfos().idStructure,
      userUpdateId: this.stateStorageService.getUserInfos().id,
      dateInsert: beneficiaire.dateInsert ? beneficiaire.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: beneficiaire.dateUpdate ? beneficiaire.dateUpdate.format(DATE_TIME_FORMAT) : null,
      dateDebutc: beneficiaire.dateDebutc,
      dateFinc: beneficiaire.dateFinc,
      typeBeneficiaire: beneficiaire.typeBeneficiaire,
      titulaire: this.beneficiaire?.titulaire,
      typePiece: beneficiaire.typePiece,
      cotisation: beneficiaire.cotisation,
      trancheAge: beneficiaire.trancheAge,
      relation: beneficiaire.relation,
      autreRelation: beneficiaire.autreRelation,
      adherent: beneficiaire.adherent,
      enceinte: beneficiaire.enceinte,
      adhesion: beneficiaire.adhesion,
      aligner: beneficiaire.aligner,
      commune: beneficiaire.commune,
      createwhithadhesion: beneficiaire.createwhithadhesion,
    });
  }

  protected onSuccess(data: IBeneficiaire[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/beneficiaire/', this.idA], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          // sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.beneficiaires = data ?? [];
    console.log(' this.beneficiaires', this.beneficiaires[0].adhesion?.dateDebutc);
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
  protected subscribeToSaveResponseUpdate(result: Observable<HttpResponse<IBeneficiaire>>): void {
    result.pipe(finalize(() => this.onSaveFinalizeUpdate())).subscribe(
      () => this.onSaveSuccessUpdate(),
      () => this.onSaveErrorUpdate()
    );
  }
  protected onSaveSuccessUpdate(): void {
    this.previousState();
  }

  protected onSaveErrorUpdate(): void {
    // Api for inheritance.
  }

  protected onSaveFinalizeUpdate(): void {
    this.isSaving = false;
  }
}
