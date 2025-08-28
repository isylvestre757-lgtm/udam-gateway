import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { combineLatest, Observable } from 'rxjs';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';
import { Beneficiaire, IBeneficiaire } from '../beneficiaire.model';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { BeneficiaireService } from '../service/beneficiaire.service';
import { BeneficiaireDeleteDialogComponent } from '../delete/beneficiaire-delete-dialog.component';
import * as XLSX from 'xlsx';
import { finalize, map } from 'rxjs/operators';
import { Adhesion, IAdhesion } from 'app/entities/adhesion/adhesion.model';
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
import { IBeneficiaireCotisation } from 'app/shared/model/beneficiaireCotisation.model';
import { AdherentUpdateBenefComponent } from '../popup/adherent-update.component';
import { IStructure } from 'app/shared/model/structure.model';
import { AssureurService } from 'app/entities/assureur/service/assureur.service';
import { ILocalite, Localite } from 'app/shared/model/localite.model';
import { IFormatImportationBenefErreur } from 'app/shared/model/format-importation-benef-erreur';
import { ITypeBeneficiaire, TypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { PaiementAvanceCotisationBenefComponent } from 'app/entities/adhesion/popup/paiement-avance-cotisation-benef';
import { Statut } from 'app/entities/enumerations/statut.model';
import { IUserInfos } from 'app/shared/model/userInfos';
import { LocaliteService } from 'app/entities/localite';

@Component({
  selector: 'jhi-beneficiaire',
  templateUrl: './beneficiaire.component.html',
})
export class BeneficiaireComponent implements OnInit {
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
  nbEnsembleBeneficiaireAdh?: number;
  nbEnsembleAdherentAdh?: number;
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
  adhesionId?: any;
  nbreLigneImporte = 0;
  listErreur?: string[] = [];
  msgErreur!: string;
  message!: string;
  listbeneficiairesErreur: IFormatImportationBenefErreur[] = [];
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
  structureConnecte?: IStructure;
  id_structure_connect?: number;
  departement?: ILocalite;
  depart?: ILocalite;
  typeBenefAdhr?: ITypeBeneficiaire | null;
  communeAdhr?: string | null;
  roleMetier?: string = '';

  //import des modals
  modalRef?: NgbModalRef;

  currentStructure?: IUserInfos;

  //listBenef?: IBeneficiaire[];

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    private stateStorageService: StateStorageService,
    protected beneficiaireService: BeneficiaireService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    private datePipe: DatePipe,
    protected adhesionService: AdhesionService,
    protected assureurService: AssureurService,
    protected cotisationService: CotisationService,
    private http: HttpClient,
    private localiteService: LocaliteService
  ) {}

  ngOnInit(): void {
    this.motCles = '';
    this.code = '';
    this.prenom = '';
    this.nom = '';
    this.numeroPiece = '';

    this.currentStructure = this.stateStorageService.getUserInfos();
    this.adhesionId = this.activatedRoute.snapshot.paramMap.get('idGroupe');
    this.idA = this.adhesionId;
    this.roleMetier = this.stateStorageService.getUserInfos().codeRoleMetier;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;

    this.adhesionService.find(this.idA!).subscribe(
      (res: HttpResponse<IAdhesion>) => {
        if (res.body) {
          this.adhesion = res.body;
          console.log(' this.adhesion', this.adhesion);
        }
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );

    this.handleNavigation();
  }

  /*  loadPage(page?: number, dontNavigate?: boolean): void {
    //this.periodiciteByBeneficiaire();
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.beneficiaireService
      .querySearch(this.stateStorageService.getUserInfos().idStructure!, this.idA!, this.code!, this.prenom!, this.nom!, {
        idd: this.idA,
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
  } */

  loadPage(page?: number, dontNavigate?: boolean): void {
    //this.periodiciteByBeneficiaire();
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    const params = {
      structureId: this.stateStorageService.getUserInfos().idStructure!,
      adhesionId: this.adhesionId,
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      sort: this.sort(),
      regionId: this.stateStorageService.getUserInfos().idRegion,
    };

    if (this.currentStructure?.codeTypeStructure !== 'SRMSD') {
      if (
        (this.code !== null && this.code !== undefined && this.code !== '') ||
        (this.prenom !== null && this.prenom !== undefined && this.prenom !== '') ||
        (this.numeroPiece !== null && this.numeroPiece !== undefined && this.numeroPiece !== '' && this.nom !== null) ||
        (this.nom !== undefined && this.nom !== '')
      ) {
        this.recherche(pageToLoad);
      } else {
        this.beneficiaireService.queryAllByAdhesionId(params).subscribe(
          (res: HttpResponse<IBeneficiaire[]>) => {
            this.isLoading = false;
            //console.log('ressghsj', res.body);

            this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
      }
    } else {
      if (
        (this.code !== null && this.code !== undefined && this.code !== '') ||
        (this.prenom !== null && this.prenom !== undefined && this.prenom !== '') ||
        (this.numeroPiece !== null && this.numeroPiece !== undefined && this.numeroPiece !== '' && this.nom !== null) ||
        (this.nom !== undefined && this.nom !== '')
      ) {
        this.recherche(pageToLoad);
      } else {
        this.beneficiaireService.queryAllByAdhesionIdSR(params).subscribe(
          (res: HttpResponse<IBeneficiaire[]>) => {
            this.isLoading = false;
            //console.log('ressghsj', res.body);

            this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
      }
    }
  }

  add(event: any, beneficiaire: IBeneficiaire): void {
    console.log('test');
    if (this.beneficiaires) {
      this.beneficiaire = beneficiaire;

      this.typeBenefAdhr = this.beneficiaire.typeBeneficiaire;
      this.communeAdhr = this.beneficiaire.commune;

      //this.decocheTout();
      beneficiaire.isChecked = event.target.checked;
      if (event.target.checked) {
        this.beneficiaires.forEach(element => {
          if (element.id !== beneficiaire.id) {
            element.isChecked = false;
          }
        });
      }
    }
  }

  getStructure(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    if (this.id_structure_connect !== undefined) {
      console.log('id_structure_connecte', this.id_structure_connect);
      this.assureurService.findStructure(this.id_structure_connect).subscribe((res: HttpResponse<IStructure>) => {
        if (res.body) {
          this.structureConnecte = res.body;
          this.departement = this.structureConnecte.departement;
        }
      });
    }
  }

  reload(): void {
    this.loadPage();
  }

  chargementFichier(event: any): void {
    this.file = event.target.files[0];
  }

  recapMessage(): string {
    this.message = '';
    for (let i = 0; i < this.listErreur!.length; i++) {
      this.message = `${this.message + this.listErreur![i]} \n\n`;
    }
    console.log('messagetousfin', this.message);
    return this.message;
  }

  formatDate(dateString: string): string {
    const parts = dateString.split('/');
    // Attention: new Date(year, month, day), le mois est 0-indexé donc -1
    const date = new Date(+parts[2], +parts[1] - 1, +parts[0]);
    return this.datePipe.transform(date, 'yyyy-MM-dd') ?? '';
  }

  //save many ndickou par ligne excel sans contole nb benef/////
  saveMany(): void {
    //console.log("save many de list adherent")
    this.isSaving = true;
    this.nbreLigne = 0;
    this.isImport = true;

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
        // console.log("dand  if####################",h)

        // condition pour ajout

        // console.log("h", h.length)

        if (
          h.length === 15 &&
          h[0] === 'prenom' &&
          h[1] === 'nom' &&
          h[2] === 'adresse' &&
          h[3] === 'sexe' &&
          h[4] === 'dateNaissance' &&
          h[5] === 'lieuNaissance' &&
          h[6] === 'telephone' &&
          h[7] === 'typePiece' &&
          h[8] === 'numeroPiece' &&
          h[9] === 'aligner' &&
          h[10] === 'activitePrincipal' &&
          h[11] === 'numRNU' &&
          h[12] === 'email' &&
          h[13] === 'enceinte' &&
          h[14] === 'lienAvecAdherent'
        ) {
          //console.log("dand  if#################### ouiiiiiiii")

          const datas: Array<IFormatImportationParticipantAyantDroit> = XLSX.utils.sheet_to_json(worksheet, {
            raw: false,
            dateNF: 'DD/MM/YYYY',
          });
          let nbBeneficiaireImp = 0;
          let nbBeneficiaireErreur = 0;

          if (datas.length > 0) {
            const listbeneficiaires: IFormatImportationParticipantAyantDroit[] = [];
            // const listbeneficiairesErreur: IFormatImportationBenefErreur[] = [];
            for (let i = 0; i < datas.length; i++) {
              if (this.validationInfosExelben(datas[i])) {
                const ligneImportee = datas[i];

                // var date = new Date();

                this.erreurs = [];
                //this.nbreLigne = datas.length;
                this.statistiqueImportation = new StatistiqueImportation();
                // this.statistiqueImportation.erreurs = IErreurImportation[];
                // this.statistiqueImportation.nbreligneTotal = this.nbreLigne;

                // Enregistrement des beneficiaires
                //console.log('datas.lengthdatas.length', datas.length);
                //console.log('message', this.listErreur);
                const dateNaissanceFormatted = this.formatDate(ligneImportee.dateNaissance!);
                //console.log("yyyyyyy####",dateNaissanceFormatted); //output : 2018-02-13
                //   for (const ligneImportee of datas) {
                // if (ligneImportee.code != null) {
                const beneficiaire: IFormatImportationParticipantAyantDroit = {
                  //numeroLigne: ligneImportee.numeroLigne,typeBeneficiaire:ligneImportee.typeBeneficiaire
                  // ,
                  typeBeneficiaire: this.typeBenefAdhr,
                  commune: this.communeAdhr,
                  adherent: false,
                  sexe: ligneImportee.sexe,
                  nom: ligneImportee.nom,
                  prenom: ligneImportee.prenom,
                  relation: ligneImportee.relation,
                  //dateNaissance: ligneImportee.dateNaissance,
                  dateNaissance: dateNaissanceFormatted,
                  lieuNaissance: ligneImportee.lieuNaissance,
                  enceinte: ligneImportee.enceinte,
                  typePiece: ligneImportee.typePiece,
                  numeroPiece: ligneImportee.numeroPiece,
                  activitePrincipal: ligneImportee.activitePrincipal,
                  adresse: ligneImportee.adresse,
                  telephone: ligneImportee.telephone,
                  email: ligneImportee.email,
                  aligner: ligneImportee.aligner,
                  numRNU: ligneImportee.numRNU,
                  titulaire: this.beneficiaire?.titulaire,
                  adhesion: this.beneficiaire?.adhesion,
                  structureId: this.stateStorageService.getUserInfos().idStructure,
                  userInsertId: this.stateStorageService.getUserInfos().id,
                  userUpdateId: this.stateStorageService.getUserInfos().id,
                };
                //console.log(' beneficiaire####', beneficiaire);
                if (this.roleMetier === 'ROLE_ASSUREUR_UDAM') {
                  beneficiaire.statut = Statut.VALIDE;
                } else {
                  beneficiaire.statut = Statut.SAISI;
                }

                listbeneficiaires?.push(beneficiaire);
                nbBeneficiaireImp++;
                //console.log('listbeneficiaires8888888', listbeneficiaires);
                // }
              } else {
                const ligneImportee = datas[i];
                this.erreurs = [];
                //this.nbreLigne = datas.length;
                this.statistiqueImportation = new StatistiqueImportation();
                // this.statistiqueImportation.erreurs = IErreurImportation[];
                // this.statistiqueImportation.nbreligneTotal = this.nbreLigne;

                // Enregistrement des beneficiaires
                //console.log('datas.lengthdatas.length', datas.length);

                //   for (const ligneImportee of datas) {
                // if (ligneImportee.code != null) {
                const beneficiaire: IFormatImportationBenefErreur = {
                  //numeroLigne:ligneImportee.numeroLigne,
                  // typeBeneficiaire:this.typeBenefAdhr,
                  sexe: ligneImportee.sexe,
                  nom: ligneImportee.nom,
                  prenom: ligneImportee.prenom,
                  // commune:this.communeAdhr,
                  //  adherent:false,
                  dateNaissance: ligneImportee.dateNaissance,
                  lieuNaissance: ligneImportee.lieuNaissance,
                  enceinte: ligneImportee.enceinte,
                  typePiece: ligneImportee.typePiece,
                  numeroPiece: ligneImportee.numeroPiece,
                  activitePrincipal: ligneImportee.activitePrincipal,
                  adresse: ligneImportee.adresse,
                  telephone: ligneImportee.telephone,
                  email: ligneImportee.email,
                  aligner: ligneImportee.aligner,
                  numRNU: ligneImportee.numRNU,
                  message: this.message,
                  relation: ligneImportee.relation,
                };

                //console.log(' beneficiaireerrrr####ERR', beneficiaire);
                this.listbeneficiairesErreur?.push(beneficiaire);
                nbBeneficiaireErreur++;
              }
            }

            if (listbeneficiaires.length > 0) {
              //console.log('listbeneficiaires ', listbeneficiaires, 'dans le if');
              if (this.listbeneficiairesErreur.length > 0) {
                this.beneficiaireService.importer(listbeneficiaires).subscribe(
                  res => {
                    Swal.fire({
                      title: '<strong style = "font-size: 20px">Liste Enregistrée avec succès.</strong>',
                      icon: 'success',
                      html: `
                        
                       <ul class="list-group" style= "font-size: 14px ; text-align : left">
                      
                       <li class="list-group-item"> Nombre de personne en charge : ${nbBeneficiaireImp}</br></li>
                       <li class="list-group-item"> Nombre d'erreurs : ${nbBeneficiaireErreur}</br></li>
                      
                     </ul>
                                              `,
                    }).then(() => {
                      this.loadPage();
                    });
                  },
                  err => {
                    Swal.fire({
                      title: '<strong>Liste Non importée</strong>',
                      icon: 'error',
                      html: `
                        
                       <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ; border-radius: 25px" >
                       <br>
                       <h6 >Aucun enregistrement n'a été fait . Veuillez verifier si votre serveur est en fonction</h6>
                       <br>
        
                       </div>
                       
                                              `,
                    });
                  }
                );
                const filename = 'fichier_des_erreurs.xlsx';
                this.exportToExcel(this.listbeneficiairesErreur, filename);
              } else {
                this.beneficiaireService.importer(listbeneficiaires).subscribe(
                  res => {
                    Swal.fire({
                      title: '<strong style = "font-size: 20px">Liste Enregistrée avec succès.</strong>',
                      icon: 'success',
                      html: `
                        
                       <ul class="list-group" style= "font-size: 14px ; text-align : left">
                      
                       <li class="list-group-item"> Nombre de personne en charge : ${nbBeneficiaireImp}</br></li>
                      
                     </ul>
                                              `,
                    }).then(() => {
                      this.loadPage();
                    });
                  },
                  err => {
                    Swal.fire({
                      title: '<strong>Liste Non importée</strong>',
                      icon: 'error',
                      html: `
                        
                       <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ; border-radius: 25px" >
                       <br>
                       <h6 >Aucun enregistrement n'a été fait . Veuillez verifier si votre serveur est en fonction</h6>
                       <br>
        
                       </div>
                       
                                              `,
                    });
                  }
                );
              }
            } else {
              if (this.listbeneficiairesErreur.length > 0) {
                Swal.fire({
                  title: '<strong>Liste Non importée</strong>',
                  icon: 'error',
                  html: `
                    
                   <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                   <br>
                   <h6 >Aucune enregistrement n'a été faites </h6>
                   <li class="list-group-item"> Nombre d'erreurs : ${nbBeneficiaireErreur}</br></li>

                   <br>
    
                   </div>
                   
                                          `,
                });
              } else {
                Swal.fire({
                  title: '<strong>Liste Non importée</strong>',
                  icon: 'error',
                  html: `
                    
                   <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                   <br>
                   <h6 >Aucune enregistrement n'a été faites </h6>

                   <br>
    
                   </div>
                   
                                          `,
                });
              }
            }

            this.loadPage();
            //window.location.reload();
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Le fichier est vide.',
            });
          }
        } else {
          console.log('dand  if#################### NOMNNN');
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

  saveManyNational(): void {
    //console.log("save many de list adherent")
    this.isSaving = true;
    this.nbreLigne = 0;
    this.isImport = true;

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
        // console.log("dand  if####################",h)

        // condition pour ajout

        // console.log("h", h.length)

        if (
          h.length === 18 &&
          h[0] === 'prenom' &&
          h[1] === 'nom' &&
          h[2] === 'adresse' &&
          h[3] === 'sexe' &&
          h[4] === 'dateNaissance' &&
          h[5] === 'lieuNaissance' &&
          h[6] === 'telephone' &&
          h[7] === 'typePiece' &&
          h[8] === 'numeroPiece' &&
          h[9] === 'aligner' &&
          h[10] === 'activitePrincipal' &&
          h[11] === 'numRNU' &&
          h[12] === 'email' &&
          h[13] === 'enceinte' &&
          h[14] === 'lienAvecAdherent' &&
          h[15] === 'region' &&
          h[16] === 'departement' &&
          h[17] === 'commune'
        ) {
          //console.log("dand  if#################### ouiiiiiiii")

          const datas: Array<IFormatImportationParticipantAyantDroit> = XLSX.utils.sheet_to_json(worksheet, {
            raw: false,
            dateNF: 'DD/MM/YYYY',
          });
          let nbBeneficiaireImp = 0;
          let nbBeneficiaireErreur = 0;

          if (datas.length > 0) {
            const listbeneficiaires: IFormatImportationParticipantAyantDroit[] = [];
            // const listbeneficiairesErreur: IFormatImportationBenefErreur[] = [];
            for (let i = 0; i < datas.length; i++) {
              if (this.validationInfosExelben(datas[i])) {
                const ligneImportee = datas[i];

                // var date = new Date();

                this.erreurs = [];
                //this.nbreLigne = datas.length;
                this.statistiqueImportation = new StatistiqueImportation();
                // this.statistiqueImportation.erreurs = IErreurImportation[];
                // this.statistiqueImportation.nbreligneTotal = this.nbreLigne;

                // Enregistrement des beneficiaires
                //console.log('datas.lengthdatas.length', datas.length);
                //console.log('message', this.listErreur);
                const dateNaissanceFormatted = this.formatDate(ligneImportee.dateNaissance!);
                //console.log("yyyyyyy####",dateNaissanceFormatted); //output : 2018-02-13
                //   for (const ligneImportee of datas) {
                // if (ligneImportee.code != null) {
                const beneficiaire: IFormatImportationParticipantAyantDroit = {
                  //numeroLigne: ligneImportee.numeroLigne,typeBeneficiaire:ligneImportee.typeBeneficiaire
                  // ,
                  typeBeneficiaire: this.typeBenefAdhr,
                  commune: this.communeAdhr,
                  adherent: false,
                  sexe: ligneImportee.sexe,
                  nom: ligneImportee.nom,
                  prenom: ligneImportee.prenom,
                  relation: ligneImportee.relation,
                  //dateNaissance: ligneImportee.dateNaissance,
                  dateNaissance: dateNaissanceFormatted,
                  lieuNaissance: ligneImportee.lieuNaissance,
                  enceinte: ligneImportee.enceinte,
                  typePiece: ligneImportee.typePiece,
                  numeroPiece: ligneImportee.numeroPiece,
                  activitePrincipal: ligneImportee.activitePrincipal,
                  adresse: ligneImportee.adresse,
                  telephone: ligneImportee.telephone,
                  email: ligneImportee.email,
                  aligner: ligneImportee.aligner,
                  numRNU: ligneImportee.numRNU,
                  titulaire: this.beneficiaire?.titulaire,
                  adhesion: this.beneficiaire?.adhesion,
                  structureId: this.stateStorageService.getUserInfos().idStructure,
                  userInsertId: this.stateStorageService.getUserInfos().id,
                  userUpdateId: this.stateStorageService.getUserInfos().id,
                  region: ligneImportee.region,
                  departement: ligneImportee.departement,
                };
                //console.log(' beneficiaire####', beneficiaire);
                if (this.roleMetier === 'ROLE_ASSUREUR_UDAM') {
                  beneficiaire.statut = Statut.VALIDE;
                } else {
                  beneficiaire.statut = Statut.SAISI;
                }

                listbeneficiaires?.push(beneficiaire);
                nbBeneficiaireImp++;
                //console.log('listbeneficiaires8888888', listbeneficiaires);
                // }
              } else {
                const ligneImportee = datas[i];
                this.erreurs = [];
                //this.nbreLigne = datas.length;
                this.statistiqueImportation = new StatistiqueImportation();
                // this.statistiqueImportation.erreurs = IErreurImportation[];
                // this.statistiqueImportation.nbreligneTotal = this.nbreLigne;

                // Enregistrement des beneficiaires
                //console.log('datas.lengthdatas.length', datas.length);

                //   for (const ligneImportee of datas) {
                // if (ligneImportee.code != null) {
                const beneficiaire: IFormatImportationBenefErreur = {
                  //numeroLigne:ligneImportee.numeroLigne,
                  // typeBeneficiaire:this.typeBenefAdhr,
                  sexe: ligneImportee.sexe,
                  nom: ligneImportee.nom,
                  prenom: ligneImportee.prenom,
                  // commune:this.communeAdhr,
                  //  adherent:false,
                  dateNaissance: ligneImportee.dateNaissance,
                  lieuNaissance: ligneImportee.lieuNaissance,
                  enceinte: ligneImportee.enceinte,
                  typePiece: ligneImportee.typePiece,
                  numeroPiece: ligneImportee.numeroPiece,
                  activitePrincipal: ligneImportee.activitePrincipal,
                  adresse: ligneImportee.adresse,
                  telephone: ligneImportee.telephone,
                  email: ligneImportee.email,
                  aligner: ligneImportee.aligner,
                  numRNU: ligneImportee.numRNU,
                  message: this.message,
                  relation: ligneImportee.relation,
                };

                //console.log(' beneficiaireerrrr####ERR', beneficiaire);
                this.listbeneficiairesErreur?.push(beneficiaire);
                nbBeneficiaireErreur++;
              }
            }

            if (listbeneficiaires.length > 0) {
              //console.log('listbeneficiaires ', listbeneficiaires, 'dans le if');

              listbeneficiaires.forEach(element => {
                if (element.region !== null) {
                  this.localiteService.findLocalitesByTypeAndLibelle('RG', element.region!).subscribe((res: HttpResponse<ILocalite[]>) => {
                    if (res.body) {
                      element.region = res.body[0].id?.toString();
                      element.regionId = res.body[0].id;
                    }
                  });
                }

                if (element.departement !== null) {
                  this.localiteService
                    .findLocalitesByTypeAndLibelle('DP', element.departement!)
                    .subscribe((res: HttpResponse<ILocalite[]>) => {
                      if (res.body) {
                        element.departement = res.body[0].id?.toString();
                        element.departementId = res.body[0].id;
                      }
                    });
                }
              });
              if (this.listbeneficiairesErreur.length > 0) {
                setTimeout(() => {
                  this.beneficiaireService.importer(listbeneficiaires).subscribe(
                    res => {
                      Swal.fire({
                        title: '<strong style = "font-size: 20px">Liste Enregistrée avec succès.</strong>',
                        icon: 'success',
                        html: `
                        
                       <ul class="list-group" style= "font-size: 14px ; text-align : left">
                      
                       <li class="list-group-item"> Nombre de personne en charge : ${nbBeneficiaireImp}</br></li>
                       <li class="list-group-item"> Nombre d'erreurs : ${nbBeneficiaireErreur}</br></li>
                      
                     </ul>
                                              `,
                      }).then(() => {
                        this.loadPage();
                      });
                    },
                    err => {
                      Swal.fire({
                        title: '<strong>Liste Non importée</strong>',
                        icon: 'error',
                        html: `
                        
                       <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ; border-radius: 25px" >
                       <br>
                       <h6 >Aucun enregistrement n'a été fait . Veuillez verifier si votre serveur est en fonction</h6>
                       <br>
        
                       </div>
                       
                                              `,
                      });
                    }
                  );
                  const filename = 'fichier_des_erreurs.xlsx';
                  this.exportToExcel(this.listbeneficiairesErreur, filename);
                }, 10000);
              } else {
                setTimeout(() => {
                  this.beneficiaireService.importer(listbeneficiaires).subscribe(
                    res => {
                      Swal.fire({
                        title: '<strong style = "font-size: 20px">Liste Enregistrée avec succès.</strong>',
                        icon: 'success',
                        html: `
                        
                       <ul class="list-group" style= "font-size: 14px ; text-align : left">
                      
                       <li class="list-group-item"> Nombre de personne en charge : ${nbBeneficiaireImp}</br></li>
                      
                     </ul>
                                              `,
                      }).then(() => {
                        this.loadPage();
                      });
                    },
                    err => {
                      Swal.fire({
                        title: '<strong>Liste Non importée</strong>',
                        icon: 'error',
                        html: `
                        
                       <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ; border-radius: 25px" >
                       <br>
                       <h6 >Aucun enregistrement n'a été fait . Veuillez verifier si votre serveur est en fonction</h6>
                       <br>
        
                       </div>
                       
                                              `,
                      });
                    }
                  );
                }, 10000);
              }
            } else {
              if (this.listbeneficiairesErreur.length > 0) {
                Swal.fire({
                  title: '<strong>Liste Non importée</strong>',
                  icon: 'error',
                  html: `
                    
                   <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                   <br>
                   <h6 >Aucune enregistrement n'a été faites </h6>
                   <li class="list-group-item"> Nombre d'erreurs : ${nbBeneficiaireErreur}</br></li>

                   <br>
    
                   </div>
                   
                                          `,
                });
              } else {
                Swal.fire({
                  title: '<strong>Liste Non importée</strong>',
                  icon: 'error',
                  html: `
                    
                   <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                   <br>
                   <h6 >Aucune enregistrement n'a été faites </h6>

                   <br>
    
                   </div>
                   
                                          `,
                });
              }
            }

            this.loadPage();
            //window.location.reload();
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Le fichier est vide.',
            });
          }
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Erreur chargement fichier.',
          });
          console.log('dand  if#################### NOMNNN');
          this.loadPage();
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

  exportToExcel(data: any[], filename: string): void {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet 1');
    XLSX.writeFile(workbook, filename);
  }

  get_header_row(sheet: any): any[] {
    console.log('sheet', sheet);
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
    //console.log("headers",headers)
    return headers;
  }

  // simplified typing with use of any
  isNull(x: any): boolean {
    return x === null || x === undefined;
  }

  isValidDate(date: string | undefined | null): boolean {
    if (date?.length !== 10) {
      date = ['0', date].join('');
    }

    if (date !== undefined && date !== null && date.length === 10 && date?.split('/').length === 3) {
      const [day, month, year] = date.split('/').map(Number);

      // Vérifier si la date est valide en utilisant dayjs
      if (dayjs(date, 'DD/MM/YYYY', true).isValid()) {
        // Vérifier les cas de dates invalides spécifiques
        if (month < 1 || month > 12) {
          return false; // Mois invalide
        }

        const daysInMonth = new Date(year, month, 0).getDate();
        if (day < 1 || day > daysInMonth) {
          return false; // Jour invalide pour le mois donné
        }

        return true; // Date valide
      }
    }

    return false; // Format de date incorrect ou date invalide
  }

  validationInfosExelben(beneficiaire: IFormatImportationParticipantAyantDroit): boolean {
    //for (let i = 0; i < beneficiaires.length; i++) {
    // beneficiaire.numeroLigne = 1;
    this.msgErreur = '';
    this.listErreur = [];
    /*if (beneficiaire.typeBeneficiaire === undefined || beneficiaire.typeBeneficiaire?.toString()?.trim() === '') {
      this.msgErreur = `La colonne type bénéficiaire de la ligne  est vide.`;
      this.listErreur?.push(this.msgErreur);
    }*/
    if (beneficiaire.nom === undefined || beneficiaire.nom?.toString()?.trim() === '') {
      this.msgErreur = `La colonne nom de la ligne  est vide.`;
      this.listErreur?.push(this.msgErreur);
    }
    if (beneficiaire.prenom === undefined || beneficiaire.prenom?.toString()?.trim() === '') {
      this.msgErreur = `La colonne prénom de la ligne  est vide.`;
      this.listErreur?.push(this.msgErreur);
    }
    if (beneficiaire.sexe === undefined || beneficiaire.sexe?.toString()?.trim() === '') {
      this.msgErreur = `La colonne sexe de la ligne  est vide.`;
      this.listErreur?.push(this.msgErreur);
    }
    if (beneficiaire.sexe?.trim() !== 'MASCULIN' && beneficiaire.sexe?.toString()?.trim() !== 'FEMININ') {
      this.msgErreur = `La colonne sexe de la ligne  doit prendre les valeurs (MASCULIN ou FEMININ).`;
      this.listErreur?.push(this.msgErreur);
    }
    if (beneficiaire.adresse === undefined || beneficiaire.adresse?.toString()?.trim() === '') {
      this.msgErreur = `La colonne adresse de la ligne  est vide.`;
      this.listErreur?.push(this.msgErreur);
    } else if (beneficiaire.dateNaissance === undefined) {
      this.msgErreur = `La colonne date de naissance de la ligne est vide.`;
      this.listErreur?.push(this.msgErreur);
    }
    if (!this.isValidDate(beneficiaire.dateNaissance?.toString())) {
      console.log('beneficiaire.dateNaissance?.toString()', beneficiaire.dateNaissance?.toString());
      // this.msgErreur = `Le format de la colonne date de naissance de la ligne  doit être AAAA-MM-DD Ex : 2021-07-31.`;
      this.msgErreur = `Le format de la colonne date de naissance de la ligne  doit être DD/MM/AAAA Ex : 01/07/2024.`;

      this.listErreur?.push(this.msgErreur);
      console.log('messagelist11111Err', this.listErreur);
    }
    if (
      beneficiaire.typePiece !== undefined &&
      beneficiaire.typePiece?.toString()?.trim() !== 'CNI' &&
      beneficiaire.typePiece?.toString()?.trim() !== 'PASSEPORT' &&
      beneficiaire.typePiece?.toString()?.trim() !== 'EXTRAIT_DE_NAISSANCE'
    ) {
      this.msgErreur = `La colonne type de pièce de la ligne doit prendre les valeurs (CNI ou PASSEPORT ou CARTE_CONSULAIRE ou CARTE_HOPITAL ou PERMIS ou EXTRAIT_DE_NAISSANCE ou CARNET_VACCINATION).`;
      this.listErreur?.push(this.msgErreur);
    }

    this.recapMessage();

    if (this.msgErreur !== '') {
      return false;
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

  recherche(pageToLoad: number): void {
    //this.loadPage();

    if (this.currentStructure?.codeTypeStructure !== 'SRMSD') {
      this.beneficiaireService
        .querySearch(this.id_structure_connect!, this.adhesionId, this.code!, this.prenom!, this.nom!, this.numeroPiece)
        .subscribe(res => {
          this.isLoading = false;
          //console.log('ressghsj', res.body);

          this.onSuccess(res.body, res.headers, pageToLoad, false);
        });
    } else {
      this.beneficiaireService
        .querySearch(this.id_structure_connect!, this.adhesionId, this.code!, this.prenom!, this.nom!, this.numeroPiece)
        .subscribe(res => {
          this.isLoading = false;
          //console.log('ressghsj', res.body);

          this.onSuccess(res.body, res.headers, pageToLoad, false);
        });
    }
  }

  effacerRecherche(): void {
    this.code = '';
    this.prenom = '';
    this.nom = '';
    this.numeroPiece = '';
    this.loadPage();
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

  // Cette fonction permet d'ajouter un bénéficiaire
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

    if (this.beneficiaire.adherent === false || this.beneficiaire.adherent === undefined) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: "Le bénéficiaire choisi doit être l'adhérent",
      });
      this.decocheTout();

      return;
    }

    if (this.beneficiaire?.nom !== null && this.beneficiaire?.nom !== null) {
      this.modalRef = this.modalService.open(BeneficiaireUpdateBenefComponent, {
        size: 'xl',
        backdrop: 'static',
        centered: true,
        animation: true,
      });

      const contentComponentInstance = this.modalRef.componentInstance;
      contentComponentInstance.beneficiaire = this.beneficiaire;
      contentComponentInstance.departement = this.departement;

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
          Swal.fire('Succès', 'Bénéficiaire ajouté avec succès', 'success').then(() => {
            this.loadPage();
          });
        }
        this.decocheTout();
      });
      this.loadPage();
    }

    this.isSaving = true;
  }

  // Cette fonction permet d'ajouter un bénéficiaire dans un groupe qui n'a pas d'adherent
  AjoutBeneficiaireGroupe(): any {
    this.modalRef = this.modalService.open(BeneficiaireUpdateBenefComponent, {
      size: 'xl',
      backdrop: 'static',
      centered: true,
      animation: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.beneficiaire = this.beneficiaire;
    contentComponentInstance.departement = this.departement;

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
        Swal.fire('Succès', 'Bénéficiaire ajouté avec succès', 'success').then(() => {
          this.loadPage();
        });
      }
      //this.decocheTout();
    });
    this.loadPage();

    this.isSaving = true;
  }

  // Cette fonction permet d'ajouter un adherent
  AjoutAdherent(): any {
    this.beneficiaireService
      .getNbreAdhByAdhesion(this.stateStorageService.getUserInfos().idStructure!, this.adhesionId)
      .subscribe((res: HttpResponse<number>) => {
        console.log('###', res.body);
        this.isLoading = false;
        if (res.body !== null) {
          this.nbEnsembleAdherentAdh = res.body;
        }

        if (
          this.adhesion?.nbrAdherent !== undefined &&
          this.adhesion?.nbrAdherent !== null &&
          this.nbEnsembleAdherentAdh !== undefined &&
          this.nbEnsembleAdherentAdh < this.adhesion.nbrAdherent
        ) {
          console.log('dans le if');
          this.modalRef = this.modalService.open(AdherentUpdateBenefComponent, {
            size: 'lg',
            backdrop: 'static',
            centered: true,
          });

          const contentComponentInstance = this.modalRef.componentInstance;
          const adhesion: Adhesion = {
            id: this.adhesionId,
          };
          this.beneficiaire = new Beneficiaire();
          if (this.beneficiaire) {
            this.beneficiaire.adhesion = adhesion;
          }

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
              Swal.fire('Succès', 'Adhérent ajouté avec succès', 'success');
            }
            this.decocheTout();
          });
        } else {
          console.log('dans le else');
          Swal.fire('Infos', "vous avez atteint le nombre d'adhérent", 'info');
          /*   Swal.fire({
            title: "Vous avez atteint le nombre d'adhérent voulez vous en ajouter d'autre?",
            showDenyButton: true,
            showCancelButton: false,
            confirmButtonText: 'OUI',
            denyButtonText: `Non`,
          }).then(result => {
            if (result.isConfirmed) {
              Swal.fire({
                title: 'Cet adhérent est il dans le nombre de bénéficiaires prédéfinis?',
                showDenyButton: true,
                showCancelButton: false,
                confirmButtonText: 'OUI',
                denyButtonText: `Non`,
              }).then(result1 => {
                if (result1.isConfirmed) {
                  if (
                    this.adhesion?.nbrAdherent !== null &&
                    this.adhesion?.nbrAdherent !== undefined &&
                    this.adhesion?.nbrMembre !== null &&
                    this.adhesion?.nbrMembre !== undefined &&
                    this.adhesion?.nbrMembreInsert !== null &&
                    this.adhesion?.nbrMembreInsert !== undefined &&
                    this.adhesion.nbrMembreInsert < this.adhesion.nbrMembre

                  ) {
                    this.adhesion.nbrAdherent = this.adhesion.nbrAdherent + 1;
                    console.log('dans le if confirm', this.adhesion.nbrAdherent);
                    // this.adhesionService.update(this.adhesion);
                    this.subscribeToSaveResponse1(this.adhesionService.update(this.adhesion));
                    console.log('this.adhesion', this.adhesion);
                    this.modalRef = this.modalService.open(AdherentUpdateBenefComponent, {
                      size: 'lg',
                      backdrop: 'static',
                    });

                    const contentComponentInstance = this.modalRef.componentInstance;
                    const adhesion: Adhesion = {
                      id: this.adhesionId,
                    };
                    this.beneficiaire = new Beneficiaire();
                    if (this.beneficiaire) {
                      this.beneficiaire.adhesion = adhesion;
                    }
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
                  } else {
                    Swal.fire("Il n'y a plus de bénéficiaire disponible pour être un adhérent!! ", '', 'error');
                  }
                }
                else if (result1.isDenied) {
                  if (
                    this.adhesion?.nbrAdherent !== null &&
                    this.adhesion?.nbrAdherent !== undefined &&
                    this.adhesion?.nbrMembre !== null &&
                    this.adhesion?.nbrMembre !== undefined &&
                    this.adhesion?.nbrMembreInsert !== null &&
                    this.adhesion?.nbrMembreInsert !== undefined
                  ) {
                    this.adhesion.nbrAdherent = this.adhesion.nbrAdherent + 1;
                    this.adhesion.nbrMembre = this.adhesion.nbrMembre + 1;
                   // this.adhesion.nbrMembreInsert = this.adhesion.nbrMembreInsert + 1;
                    //this.adhesionService.update(this.adhesion);
                    this.subscribeToSaveResponse1(this.adhesionService.update(this.adhesion));
                    this.modalRef = this.modalService.open(AdherentUpdateBenefComponent, {
                      size: 'lg',
                      backdrop: 'static',
                    });

                    const contentComponentInstance = this.modalRef.componentInstance;
                    const adhesion: Adhesion = {
                      id: this.adhesionId,
                    };
                    this.beneficiaire = new Beneficiaire();
                    if (this.beneficiaire) {
                      this.beneficiaire.adhesion = adhesion;
                    }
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
                  }
                }
              });

              // return this.modalRef;
              // Swal.fire('Saved!', '', 'success');
              console.log('Dans le save');
            } else if (result.isDenied) {
              Swal.fire("Pas d'ajout d'adhérent ", '', 'info');
            }
          }); */
        }
      });

    this.isSaving = true;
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
        this.getStructure();
      }
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber, true);
        this.getStructure();
        //  this.loadPageBenef(pageNumber, true);
      }
    });
  }

  protected subscribeToSaveResponse1(result: Observable<HttpResponse<IAdhesion>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(() => this.onSaveSuccess1());
  }

  protected onSaveSuccess1(): void {
    this.previousState();
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IResponse>>): void {
    result.subscribe(
      (res: HttpResponse<IResponse>) => this.onSaveSuccess(res.body),
      (res: any) => this.onSaveError(res.error.title !== undefined ? res.error.title : null)
    );
  }

  protected subscribeToSaveResponseImp(result: Observable<HttpResponse<IResponse>>): void {
    result.subscribe(
      (res: HttpResponse<IResponse>) => this.onSaveSuccessImp(res.body),
      (res: any) => this.onSaveError(res.error.title !== undefined ? res.error.title : null)
    );
  }

  protected onSaveSuccessImp(response: IResponse | undefined | null): void {
    if (response) {
      if (response.status === true) {
        if (this.listbeneficiairesErreur.length === 0) {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Importation effectuée avec succè555s.',
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Echec',
            text: "Certaines ligne n'ont pas été importées.",
          });
        }
      } else if (response.status === false) {
        //if (this.nbreLigneTotal === 0) {
        Swal.fire({
          icon: 'error',
          title: 'Echec',
          text: 'Enregistrement erroné.',
        });
        // }
      }
    }
  }

  protected onSaveSuccess(response: IResponse | undefined | null): void {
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

  protected onSaveError(msgErreur: string): void {
    this.nbreLigneEchec++;
    this.nbreLigne--;
    const erreurImportation: ErreurImportation = {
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

  protected onSuccess(data: IBeneficiaire[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/beneficiaire/', this.idA, 'groupe'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.beneficiaires = data ?? [];
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}
