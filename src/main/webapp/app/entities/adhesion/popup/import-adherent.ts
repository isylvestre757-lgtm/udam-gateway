import { Component, Output, Input, EventEmitter, OnInit } from '@angular/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { NgbActiveModal, NgbCalendar, NgbDateParserFormatter, NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, Validators } from '@angular/forms';
import { EventManager } from 'app/core/util/event-manager.service';

import * as dayjs from 'dayjs';

import { TypeMoyenPaiementService } from 'app/entities/type-moyen-paiement';
import { CompteService } from 'app/entities/compte/compte.service';
import { ActivatedRoute } from '@angular/router';
import { StateStorageService } from 'app/core/auth/state-storage.service';

import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { Adhesion, IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { NatureOperationService } from 'app/entities/nature-operation/service/nature-operation.service';
import { CaisseService } from 'app/entities/caisse/service/caisse.service';
import { JournalService } from 'app/entities/journal/service/journal.service';
import { TypePieceService } from 'app/entities/type-piece/service/type-piece.service';
import { CompteBancaireService } from 'app/entities/compte-bancaire/service/compte-bancaire.service';
import { ExerciceService } from 'app/entities/exercice/exercice.service';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { OperationService } from 'app/entities/operation';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import Swal from 'sweetalert2';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';
import * as XLSX from 'xlsx';
import { IErreurImportation } from 'app/shared/model/erreur-importation';
import { IStatistiqueImportation, StatistiqueImportation } from 'app/shared/model/statistiques-importation';
import { DatePipe } from '@angular/common';
import { IModelImport } from 'app/shared/model/model-import.model';
import { LocaliteService } from 'app/entities/localite';
import { ILocalite } from 'app/shared/model/localite.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { IAdhesionToImport } from 'app/shared/model/adhesion-import';
import { IFormatImportationBenefErreur } from 'app/shared/model/format-importation-benef-erreur';
import cli from '@angular/cli';
import { Statut } from 'app/entities/enumerations/statut.model';
import { IUserInfos } from 'app/shared/model/userInfos';

@Component({
  templateUrl: './import-adherent.html',
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class ImportAdherentComponent implements OnInit {
  file?: File;
  isSaving?: boolean;
  isLoading?: boolean = false;

  msgErreur?: string;
  message?: string = '';
  listErreur?: string[];

  erreurs?: IErreurImportation[];
  statistiqueImportation?: IStatistiqueImportation;

  jsonData?: any;
  communesList?: ILocalite[];

  structureId?: number;
  typeBeneficiaireModel?: ITypeBeneficiaire[] = [];
  adherantTosave?: IAdhesion;
  listToImport?: IAdhesionToImport[] = [];
  verifType?: boolean;
  roleMetier?: string = '';

  regions?: ILocalite[];
  departements?: ILocalite[];

  idRegion?: number;
  idDepartement?: number;

  @Output() clickevent = new EventEmitter<string>();

  currentStructure?: IUserInfos;

  private CODE_REGION = 'RG';
  private CODE_DEPT = 'DP';

  constructor(
    protected config: NgbDatepickerConfig,
    protected calendar: NgbCalendar,
    protected operationService: OperationService,
    protected natureOperationService: NatureOperationService,
    protected caisseService: CaisseService,
    protected typeMoyenPaiementService: TypeMoyenPaiementService,
    protected compteService: CompteService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService,
    protected journalService: JournalService,
    protected typePieceService: TypePieceService,
    protected comptebancaireService: CompteBancaireService,
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected exerciceService: ExerciceService,
    protected eventManager: EventManager,
    public activeModal: NgbActiveModal,
    protected fb: FormBuilder,
    protected adhesionService: AdhesionService,
    protected beneficiaireService: BeneficiaireService,
    private datePipe: DatePipe,
    private localiteService: LocaliteService
  ) {}

  ngOnInit(): void {
    this.structureId = this.stateStorageService.getUserInfos().idStructure;
    this.getListTypeBeneficiaire();
    this.getAllRegion();
    this.getAllDepartement();
    this.roleMetier = this.stateStorageService.getUserInfos().codeRoleMetier;
    this.currentStructure = this.stateStorageService.getUserInfos();
  }

  chargementFichier(event: any): void {
    this.file = event.target.files[0];

    //console.log(this.file);
  }

  importData(): void {
    if (this.file === undefined || this.file === null || this.file.size === 0) {
      Swal.fire('Erreurs', 'Veuillez charger un fichier comportant des données', 'error');
    } else {
      this.convertFiLeToList(this.file);
    }
  }

  isNull(x: any): boolean {
    return x === null || x === undefined;
  }

  get_header_row(sheet: any): any[] {
    //console.log('sheet', sheet);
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

  isValidDate(date: string | undefined | null): boolean {
    if (date?.length !== 10) {
      date = ['0', date].join('');
    }

    if (date !== undefined && date !== null && date?.split('/').length === 3) {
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

  recapMessage(): string {
    this.message = '';
    for (let i = 0; i < this.listErreur!.length; i++) {
      this.message = `${this.message + this.listErreur![i]} \n\n`;
    }
    return this.message;
  }

  getListTypeBeneficiaire(): void {
    const params = {
      structureId: this.structureId,
    };
    this.typeBeneficiaireService.queryByStructureId(params).subscribe(res => {
      if (res.body) {
        this.typeBeneficiaireModel = res.body;
      }
    });
  }

  verifTypeBenef(libelle: string, list: ITypeBeneficiaire[]): boolean {
    let bool = false;
    if (list.length > 0) {
      list.forEach(element => {
        if (element.libelle?.toUpperCase().trim() === libelle.toUpperCase().trim()) {
          bool = true;
          return;
        }
      });
    }

    return bool;
  }

  validationInfosExelben(beneficiaire: IModelImport, i: number): boolean {
    this.msgErreur = '';
    this.listErreur = [];

    if (beneficiaire.nom === undefined || beneficiaire.nom?.toString()?.trim() === '') {
      this.msgErreur = ['La colonne nom de la ligne ', i, ' est vide.'].join('');

      this.listErreur?.push(this.msgErreur);
    }
    if (beneficiaire.prenom === undefined || beneficiaire.prenom?.toString()?.trim() === '') {
      this.msgErreur = ['La colonne prenom de la ligne ', i, ' est vide.'].join('');
      this.listErreur?.push(this.msgErreur);
    }
    if (beneficiaire.sexe === undefined || beneficiaire.sexe?.toString()?.trim() === '') {
      this.msgErreur = ['La colonne sexe de la ligne ', i, ' est vide.'].join('');
      this.listErreur?.push(this.msgErreur);
    }

    if (beneficiaire.sexe?.trim() !== 'MASCULIN' && beneficiaire.sexe?.toString()?.trim() !== 'FEMININ') {
      this.msgErreur = ['La colonne sexe de la ligne ', i, ' doit prendre les valeurs (MASCULIN ou FEMININ).'].join('');

      this.listErreur?.push(this.msgErreur);
    }

    if (beneficiaire.aligner !== 'Oui' && beneficiaire.aligner !== 'Non') {
      this.msgErreur = ['La colonne adherent de la ligne ', i, ' doit prendre les valeurs (Oui ou Non).'].join('');

      this.listErreur?.push(this.msgErreur);
    }

    if (beneficiaire.adherent?.toUpperCase().trim() !== 'OUI' && beneficiaire.adherent?.toUpperCase().trim() !== 'NON') {
      this.msgErreur = ['La colonne adherent de la ligne ', i, ' doit prendre les valeurs (OUI ou NON).'].join('');

      this.listErreur?.push(this.msgErreur);
    }

    if (!this.verifTypeBenef(beneficiaire.typeBeneficiaire!, this.typeBeneficiaireModel!)) {
      this.msgErreur = ['La colonne type beneficiaire de la ligne ', i, ' est invalide'].join('');
      this.listErreur?.push(this.msgErreur);
    }

    /*   if (beneficiaire.adresse === undefined || beneficiaire.adresse?.toString()?.trim() === '') {
      this.msgErreur = ['La colonne adresse de la ligne ', i, ' est vide.'].join('');
      this.listErreur?.push(this.msgErreur);
    } else  */
    if (beneficiaire.dateNaissance === undefined) {
      this.msgErreur = ['La colonne date de naissance de la ligne ', i, ' est vide.'].join('');
      this.listErreur?.push(this.msgErreur);
    }
    if (!this.isValidDate(beneficiaire.dateNaissance)) {
      // console.log('beneficiaire.dateNaissance?.toString()', beneficiaire.dateNaissance?.toString());
      // this.msgErreur = `Le format de la colonne date de naissance de la ligne  doit être AAAA-MM-DD Ex : 2021-07-31.`;
      this.msgErreur = ['Le format de la colonne date de naissance de la ligne  ', i, ' doit être DD/MM/AAAA Ex : 01/07/2024.'].join('');
      this.listErreur?.push(this.msgErreur);
      //console.log('messagelist11111Err', this.listErreur);
    }
    if (!this.isValidDate(beneficiaire.dateAdhesion)) {
      // console.log('beneficiaire.dateNaissance?.toString()', beneficiaire.dateNaissance?.toString());
      // this.msgErreur = `Le format de la colonne date de naissance de la ligne  doit être AAAA-MM-DD Ex : 2021-07-31.`;
      this.msgErreur = ["Le format de la colonne date d'adhesion de la ligne  ", i, ' doit être DD/MM/AAAA Ex : 01/07/2024.'].join('');
      this.listErreur?.push(this.msgErreur);
      //console.log('messagelist11111Err', this.listErreur);
    }
    if (
      beneficiaire.typePiece !== undefined &&
      beneficiaire.typePiece?.toString()?.trim() !== 'CNI' &&
      beneficiaire.typePiece?.toString()?.trim() !== 'PASSEPORT' &&
      beneficiaire.typePiece?.toString()?.trim() !== 'EXTRAIT_DE_NAISSANCE'
    ) {
      this.msgErreur = [
        'La colonne type de pièce de la ligne  ',
        i,
        ' doit prendre les valeurs (CNI ou PASSEPORT ou CARTE_CONSULAIRE ou CARTE_HOPITAL ou PERMIS ou EXTRAIT_DE_NAISSANCE ou CARNET_VACCINATION).',
      ].join('');

      this.listErreur?.push(this.msgErreur);
    }

    this.recapMessage();

    if (this.msgErreur !== '') {
      return false;
    }

    return true;
  }

  formatDate(dateString: string): string {
    const parts = dateString.split('/');
    // Attention: new Date(year, month, day), le mois est 0-indexé donc -1
    const date = new Date(+parts[2], +parts[1] - 1, +parts[0]);
    return this.datePipe.transform(date, 'yyyy-MM-dd') ?? '';
  }

  close(): void {
    this.activeModal.close();
    this.activeModal.dismiss();
  }

  getAllRegion(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
      if (res.body) {
        this.regions = res.body;

        // If currentStructure has idRegion, preselect the region and load departments
      }
    });
  }

  getAllDepartement(): void {
    this.localiteService.findLocalitesByType(this.CODE_DEPT).subscribe((res: HttpResponse<ILocalite[]>) => {
      if (res.body) {
        this.departements = res.body;

        // If currentStructure has idRegion, preselect the region and load departments
      }
    });
  }

  getRegAndDept(region: string, departement: string): void {
    this.regions?.forEach(element => {
      if (element.libelle === region) {
        this.idRegion = element.id;
      }
    });

    this.departements?.forEach(element => {
      if (element.libelle === departement) {
        this.idDepartement = element.id;
      }
    });
  }

  convertFiLeToList(file: File): void {
    this.isLoading = true;
    const fileReader = new FileReader();
    fileReader.onload = (event: any) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      this.jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      const h: any[] = this.get_header_row(sheet);

      if (
        h.length === 15 &&
        h[0] === 'dateAdhesion' &&
        h[1] === 'typeBeneficiaire' &&
        h[2] === 'adherent' &&
        h[3] === 'lienAvecAdherent' &&
        h[4] === 'prenom' &&
        h[5] === 'nom' &&
        h[6] === 'sexe' &&
        h[7] === 'dateNaissance' &&
        h[8] === 'lieuNaissance' &&
        h[9] === 'commune' &&
        h[10] === 'telephone' &&
        h[11] === 'typePiece' &&
        h[12] === 'numeroPiece' &&
        h[13] === 'aligner' &&
        h[14] === 'numRNU'
      ) {
        this.listToImport = [];
        const datas: Array<IModelImport> = XLSX.utils.sheet_to_json(sheet, {
          raw: false,
          dateNF: 'DD/MM/YYYY',
        });

        console.log('data length', datas.length);

        if (datas.length > 0) {
          let listbeneficiaires: IBeneficiaire[] = [];
          const listbeneficiaireErreur: IFormatImportationBenefErreur[] = [];
          let nbAssurant = 0;
          let nbBeneficiaire = 0;
          let adherant: IAdhesion | null = null;
          let ligneImportee: IModelImport | null;

          for (let i = 0; i < datas.length; i++) {
            if (this.validationInfosExelben(datas[i], i + 2)) {
              ligneImportee = datas[i];
              this.erreurs = [];
              this.statistiqueImportation = new StatistiqueImportation();

              // Enregistrement des beneficiaires

              const dateNaissanceFormatted = this.formatDate(ligneImportee.dateNaissance!);
              const dateAdhesionFormatted = this.formatDate(ligneImportee.dateAdhesion!);

              if (ligneImportee.aligner === 'Oui') {
                ligneImportee.aligner = true;
              } else if (ligneImportee.aligner === 'Non') {
                ligneImportee.aligner = false;
              } else {
                ligneImportee.aligner = false;
              }

              if (ligneImportee.adherent?.toUpperCase() === 'OUI') {
                listbeneficiaires = [];

                adherant = {
                  adhesionType: 'FAMILLE',
                  denomination: ['Famille ', ligneImportee.prenom, ' ', ligneImportee.nom].join(''),
                  prenom: ligneImportee.prenom,
                  nom: ligneImportee.nom,
                  sexe: ligneImportee.sexe,
                  lieuNaissance: ligneImportee.lieuNaissance,
                  dateNaissance: dateNaissanceFormatted,
                  telephone: ligneImportee.telephone,
                  typePiece: ligneImportee.typePiece,
                  numeroPiece: ligneImportee.numeroPiece,
                  dateAdhesion: dateAdhesionFormatted,
                  structureId: this.structureId,
                  isChecked: true,
                  commune: ligneImportee.commune,
                  userInsertId: this.stateStorageService.getUserInfos().id,
                  userUpdateId: this.stateStorageService.getUserInfos().id,
                  codeRegion: this.stateStorageService.getUserInfos().codeStructure,
                  nbrMembre: 0,
                };

                console.log('adherent', adherant);
              } else if (ligneImportee.adherent?.toUpperCase() === 'NON') {
                const beneficiaire: IBeneficiaire = {
                  adherent: false,
                  commune: ligneImportee.commune,
                  sexe: ligneImportee.sexe,
                  nom: ligneImportee.nom,
                  prenom: ligneImportee.prenom,
                  dateNaissance: dateNaissanceFormatted,
                  lieuNaissance: ligneImportee.lieuNaissance,
                  typePiece: ligneImportee.typePiece,
                  numeroPiece: ligneImportee.numeroPiece,
                  telephone: ligneImportee.telephone,
                  aligner: ligneImportee.aligner,
                  numrnu: ligneImportee.numRNU,
                  structureId: this.structureId,
                  autreRelation: ligneImportee.lienAvecAdherent,
                  userInsertId: this.stateStorageService.getUserInfos().id,
                  userUpdateId: this.stateStorageService.getUserInfos().id,
                };
                if (this.roleMetier?.toUpperCase() === 'ROLE_ASSUREUR_UDAM') {
                  beneficiaire.statut = Statut.VALIDE;
                } else {
                  beneficiaire.statut = Statut.SAISI;
                }
                listbeneficiaires.push(beneficiaire);
              }
            } else {
              ligneImportee = datas[i];
              if (ligneImportee.aligner === 'Oui') {
                ligneImportee.aligner = true;
              } else {
                ligneImportee.aligner = false;
              }

              const error: IFormatImportationBenefErreur = {
                dateAdhesion: ligneImportee.dateAdhesion,
                typeBenefic: ligneImportee.typeBeneficiaire,
                nom: ligneImportee.nom,
                prenom: ligneImportee.prenom,
                sexe: ligneImportee.sexe,
                dateNaissance: ligneImportee.dateNaissance,
                lieuNaissance: ligneImportee.lieuNaissance,
                telephone: ligneImportee.telephone,
                typePiece: ligneImportee.typePiece,
                numeroPiece: ligneImportee.numeroPiece,
                numRNU: ligneImportee.numRNU,
                commune: ligneImportee.commune,
              };

              if (ligneImportee.adherent?.toUpperCase().trim() === 'OUI') {
                error.adherent = true;
              } else {
                error.adherent = false;
              }

              if (ligneImportee.aligner === true) {
                error.aligner = true;
              } else {
                error.aligner = false;
              }

              error.message = this.message;
              this.erreurs = [];

              this.statistiqueImportation = new StatistiqueImportation();

              console.log('err', error);

              listbeneficiaireErreur.push(error);
            }

            if (i + 1 <= datas.length) {
              if (i + 1 === datas.length) {
                if (datas[i].adherent === 'NON') {
                  if (adherant !== null && listbeneficiaires.length > 0) {
                    const importAdherent: IAdhesionToImport = {
                      adhesion: adherant,
                      beneficiaireDTOS: listbeneficiaires,
                      typeBeneficiaire: ligneImportee.typeBeneficiaire,
                    };
                    nbAssurant++;
                    nbBeneficiaire = nbBeneficiaire + listbeneficiaires.length;

                    //this.adhesionService.createAllAdhesionAndBeneficiaireInOne(importAdherent).subscribe();
                    this.listToImport?.push(importAdherent);
                  }
                }
              } else {
                if (datas[i + 1].adherent === 'OUI') {
                  if (adherant !== null && listbeneficiaires.length >= 0) {
                    const importAdherent: IAdhesionToImport = {
                      adhesion: adherant,
                      beneficiaireDTOS: listbeneficiaires,
                      typeBeneficiaire: ligneImportee.typeBeneficiaire,
                    };
                    nbAssurant++;
                    nbBeneficiaire = nbBeneficiaire + listbeneficiaires.length;
                    adherant = null;
                    this.listToImport?.push(importAdherent);

                    //this.adhesionService.createAllAdhesionAndBeneficiaireInOne(importAdherent).subscribe();
                  }
                }
              }

              console.log('list', this.listToImport);
            }
          }

          if (this.listToImport.length > 0) {
            console.log('lengthhhhhhhhhh', this.listToImport?.length);
            console.log('lengthhhhhhhhhh err', listbeneficiaireErreur?.length);

            if (listbeneficiaireErreur.length > 0) {
              this.isLoading = true;

              this.adhesionService.createAllAdhesionAndBeneficiaireInOne(this.listToImport).subscribe(
                res => {
                  this.exportToExcel(listbeneficiaireErreur, 'Listes des erreurs.xlsx');
                  const total: number = nbAssurant + nbBeneficiaire;

                  Swal.fire({
                    title: ' <h6 style= "font-weight: bold, font-size: 18px ">Liste Enregistrée avec succés.</h6>',
                    icon: 'warning',
                    html: `
                     
                     <ul class="list-group" style= "font-size: 14px ; text-align : left">
                      <li class="list-group-item">Nombre d'adhérent(s) : ${nbAssurant}</li>
                      <li class="list-group-item"> Nombre de personne(s) en charge : ${nbBeneficiaire}</br></li>
                      <li class="list-group-item"> Nombre total : ${total}</br></li>
                      <li class="list-group-item">Nombre d'erreur(s) : ${listbeneficiaireErreur.length}</li>
                    </ul>
                     </br>
                     <span style="color: red; font-size: 10px">NB:* Les lignes de bénéficiaires comportant des erreurs ont été téléchargées</span> </br>
    
                   <hr>
                     <span style="color: black; font-size: 10px">*** Si c'est la ligne de l'adherent qui est erronées , ni elle ni ses bénéficiaires ne sont importées !!! ***</span> 
                     `,
                  }).then(() => {
                    this.clickevent.emit('success');
                    this.close();
                  });
                },
                err => {
                  this.isLoading = false;

                  Swal.fire({
                    title: '<strong>Liste Non importée</strong>',
                    icon: 'error',
                    html: `
                        
                       <div style="border : 1 px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                       <br>
                       <h6 >Aucun enregistrement n'a été fait. Veuillez verifier si votre serveur est en fonction</h6>
                       <br>
        
                       </div>
                       
                                              `,
                  }).then(() => {
                    //this.clickevent.emit('success');
                    this.close();
                  });
                }
              );
            } else {
              const total: number = nbAssurant + nbBeneficiaire;

              this.adhesionService.createAllAdhesionAndBeneficiaireInOne(this.listToImport).subscribe(
                res => {
                  Swal.fire({
                    title: '<strong style = "font-size: 20px">Liste Enregistrée avec succés.</strong>',
                    icon: 'success',
                    html: `
                        
                       <ul class="list-group" style= "font-size: 14px ; text-align : left">
                       <li class="list-group-item">Nombre d'adhérent(s) : ${nbAssurant}</li>
                       <li class="list-group-item"> Nombre de personne(s) en charge : ${nbBeneficiaire}</br></li>
                       <li class="list-group-item"> Nombre total : ${total}</br></li>
                     </ul>
                                              `,
                  }).then(() => {
                    this.clickevent.emit('success');
                    this.close();
                  });
                },
                err => {
                  this.isLoading = false;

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
            if (listbeneficiaireErreur.length > 0) {
              this.isLoading = false;

              console.log('lengthhhhhhhhhh', this.listToImport?.length);
              console.log('lengthhhhhhhhhh err', listbeneficiaireErreur?.length);

              this.exportToExcel(listbeneficiaireErreur, 'Listes des erreurs.xlsx');
              Swal.fire({
                title: '<strong style= "font-size: 14px">Liste Non importée</strong>',
                icon: 'error',
                html: `
                  
                 <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                 <h6 >Aucune enregistrement n'a été faites</h6>
                 </div>
                 <br>
                 <ul class="list-group" style= "font-size: 14px">
                    <li class="list-group-item">Nombre d'erreur(s) : ${listbeneficiaireErreur.length}</li>
                 </ul>
                </br>
                <span style="color: red; font-size: 10px">NB:* Les lignes de bénéficiaires comportant des erreurs ont été téléchargées</span> </br>
  
              <hr>
                <span style="color: black; font-size: 10px">*** Si c'est la ligne de l'adherent qui est erronées , ni elle ni ses bénéficiaires ne sont importées !!! ***</span> 
                
                                        `,
              });
            } else {
              this.isLoading = false;

              console.log('lengthhhhhhhhhh', this.listToImport?.length);
              console.log('lengthhhhhhhhhh err', listbeneficiaireErreur?.length);
              Swal.fire({
                title: '<strong>Liste Non importée</strong>',
                icon: 'error',
                html: `
                  
                 <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                 <br>
                 <h6 >Aucune enregistrement n'a été faites</h6>
                 <br>
  
                 </div>
                 
                                        `,
              });
            }
          }
        } else {
          Swal.fire('Erreurs', 'Le fichier fournis est vide', 'error');
        }
      } else if (
        this.currentStructure?.codeStructure === 'CSU' &&
        h.length === 17 &&
        h[0] === 'dateAdhesion' &&
        h[1] === 'typeBeneficiaire' &&
        h[2] === 'adherent' &&
        h[3] === 'lienAvecAdherent' &&
        h[4] === 'prenom' &&
        h[5] === 'nom' &&
        h[6] === 'sexe' &&
        h[7] === 'dateNaissance' &&
        h[8] === 'lieuNaissance' &&
        h[9] === 'region' &&
        h[10] === 'departement' &&
        h[11] === 'commune' &&
        h[12] === 'telephone' &&
        h[13] === 'typePiece' &&
        h[14] === 'numeroPiece' &&
        h[15] === 'aligner' &&
        h[16] === 'numRNU'
      ) {
        this.listToImport = [];
        const datas: Array<IModelImport> = XLSX.utils.sheet_to_json(sheet, {
          raw: false,
          dateNF: 'DD/MM/YYYY',
        });

        console.log('data length', datas.length);

        if (datas.length > 0) {
          let listbeneficiaires: IBeneficiaire[] = [];
          const listbeneficiaireErreur: IFormatImportationBenefErreur[] = [];
          let nbAssurant = 0;
          let nbBeneficiaire = 0;
          let adherant: IAdhesion | null = null;
          let ligneImportee: IModelImport | null;

          for (let i = 0; i < datas.length; i++) {
            if (this.validationInfosExelben(datas[i], i + 2)) {
              ligneImportee = datas[i];
              this.erreurs = [];
              this.statistiqueImportation = new StatistiqueImportation();

              // Enregistrement des beneficiaires

              const dateNaissanceFormatted = this.formatDate(ligneImportee.dateNaissance!);
              const dateAdhesionFormatted = this.formatDate(ligneImportee.dateAdhesion!);

              if (ligneImportee.aligner === 'Oui') {
                ligneImportee.aligner = true;
              } else if (ligneImportee.aligner === 'Non') {
                ligneImportee.aligner = false;
              } else {
                ligneImportee.aligner = false;
              }

              this.getRegAndDept(ligneImportee.region!, ligneImportee.departement!);

              if (ligneImportee.adherent?.toUpperCase() === 'OUI') {
                listbeneficiaires = [];

                adherant = {
                  adhesionType: 'FAMILLE',
                  denomination: ['Famille ', ligneImportee.prenom, ' ', ligneImportee.nom].join(''),
                  prenom: ligneImportee.prenom,
                  nom: ligneImportee.nom,
                  sexe: ligneImportee.sexe,
                  lieuNaissance: ligneImportee.lieuNaissance,
                  dateNaissance: dateNaissanceFormatted,
                  telephone: ligneImportee.telephone,
                  typePiece: ligneImportee.typePiece,
                  numeroPiece: ligneImportee.numeroPiece,
                  dateAdhesion: dateAdhesionFormatted,
                  structureId: this.structureId,
                  isChecked: true,
                  idRegion: this.idRegion,
                  idDepartement: this.idDepartement,
                  commune: ligneImportee.commune,
                  userInsertId: this.stateStorageService.getUserInfos().id,
                  userUpdateId: this.stateStorageService.getUserInfos().id,
                  codeRegion: this.stateStorageService.getUserInfos().codeStructure,
                  nbrMembre: 0,
                };

                console.log('adherent', adherant);
              } else if (ligneImportee.adherent?.toUpperCase() === 'NON') {
                const beneficiaire: IBeneficiaire = {
                  adherent: false,
                  commune: ligneImportee.commune,
                  regionId: this.idRegion,
                  departementId: this.idDepartement,
                  sexe: ligneImportee.sexe,
                  nom: ligneImportee.nom,
                  prenom: ligneImportee.prenom,
                  dateNaissance: dateNaissanceFormatted,
                  lieuNaissance: ligneImportee.lieuNaissance,
                  typePiece: ligneImportee.typePiece,
                  numeroPiece: ligneImportee.numeroPiece,
                  telephone: ligneImportee.telephone,
                  aligner: ligneImportee.aligner,
                  numrnu: ligneImportee.numRNU,
                  structureId: this.structureId,
                  autreRelation: ligneImportee.lienAvecAdherent,
                  userInsertId: this.stateStorageService.getUserInfos().id,
                  userUpdateId: this.stateStorageService.getUserInfos().id,
                };
                if (this.roleMetier?.toUpperCase() === 'ROLE_ASSUREUR_UDAM') {
                  beneficiaire.statut = Statut.VALIDE;
                } else {
                  beneficiaire.statut = Statut.SAISI;
                }
                listbeneficiaires.push(beneficiaire);
              }
            } else {
              ligneImportee = datas[i];
              if (ligneImportee.aligner === 'Oui') {
                ligneImportee.aligner = true;
              } else {
                ligneImportee.aligner = false;
              }

              const error: IFormatImportationBenefErreur = {
                dateAdhesion: ligneImportee.dateAdhesion,
                typeBenefic: ligneImportee.typeBeneficiaire,
                nom: ligneImportee.nom,
                prenom: ligneImportee.prenom,
                sexe: ligneImportee.sexe,
                dateNaissance: ligneImportee.dateNaissance,
                lieuNaissance: ligneImportee.lieuNaissance,
                telephone: ligneImportee.telephone,
                typePiece: ligneImportee.typePiece,
                numeroPiece: ligneImportee.numeroPiece,
                numRNU: ligneImportee.numRNU,
                commune: ligneImportee.commune,
                regionId: this.idRegion,
                departementId: this.idDepartement,
              };

              if (ligneImportee.adherent?.toUpperCase().trim() === 'OUI') {
                error.adherent = true;
              } else {
                error.adherent = false;
              }

              if (ligneImportee.aligner === true) {
                error.aligner = true;
              } else {
                error.aligner = false;
              }

              error.message = this.message;
              this.erreurs = [];

              this.statistiqueImportation = new StatistiqueImportation();

              console.log('err', error);

              listbeneficiaireErreur.push(error);
            }

            if (i + 1 <= datas.length) {
              if (i + 1 === datas.length) {
                if (datas[i].adherent === 'NON') {
                  if (adherant !== null && listbeneficiaires.length > 0) {
                    const importAdherent: IAdhesionToImport = {
                      adhesion: adherant,
                      beneficiaireDTOS: listbeneficiaires,
                      typeBeneficiaire: ligneImportee.typeBeneficiaire,
                    };
                    nbAssurant++;
                    nbBeneficiaire = nbBeneficiaire + listbeneficiaires.length;

                    //this.adhesionService.createAllAdhesionAndBeneficiaireInOne(importAdherent).subscribe();
                    this.listToImport?.push(importAdherent);
                  }
                }
              } else {
                if (datas[i + 1].adherent === 'OUI') {
                  if (adherant !== null && listbeneficiaires.length >= 0) {
                    const importAdherent: IAdhesionToImport = {
                      adhesion: adherant,
                      beneficiaireDTOS: listbeneficiaires,
                      typeBeneficiaire: ligneImportee.typeBeneficiaire,
                    };
                    nbAssurant++;
                    nbBeneficiaire = nbBeneficiaire + listbeneficiaires.length;
                    adherant = null;
                    this.listToImport?.push(importAdherent);

                    //this.adhesionService.createAllAdhesionAndBeneficiaireInOne(importAdherent).subscribe();
                  }
                }
              }

              console.log('list', this.listToImport);
            }
          }

          if (this.listToImport.length > 0) {
            console.log('lengthhhhhhhhhh', this.listToImport?.length);
            console.log('lengthhhhhhhhhh err', listbeneficiaireErreur?.length);

            if (listbeneficiaireErreur.length > 0) {
              this.isLoading = true;

              this.adhesionService.createAllAdhesionAndBeneficiaireInOne(this.listToImport).subscribe(
                res => {
                  this.exportToExcel(listbeneficiaireErreur, 'Listes des erreurs.xlsx');
                  const total: number = nbAssurant + nbBeneficiaire;

                  Swal.fire({
                    title: ' <h6 style= "font-weight: bold, font-size: 18px ">Liste Enregistrée avec succés.</h6>',
                    icon: 'warning',
                    html: `
                     
                     <ul class="list-group" style= "font-size: 14px ; text-align : left">
                      <li class="list-group-item">Nombre d'adhérent(s) : ${nbAssurant}</li>
                      <li class="list-group-item"> Nombre de personne(s) en charge : ${nbBeneficiaire}</br></li>
                      <li class="list-group-item"> Nombre total : ${total}</br></li>
                      <li class="list-group-item">Nombre d'erreur(s) : ${listbeneficiaireErreur.length}</li>
                    </ul>
                     </br>
                     <span style="color: red; font-size: 10px">NB:* Les lignes de bénéficiaires comportant des erreurs ont été téléchargées</span> </br>
    
                   <hr>
                     <span style="color: black; font-size: 10px">*** Si c'est la ligne de l'adherent qui est erronées , ni elle ni ses bénéficiaires ne sont importées !!! ***</span> 
                     `,
                  }).then(() => {
                    this.clickevent.emit('success');
                    this.close();
                  });
                },
                err => {
                  this.isLoading = false;

                  Swal.fire({
                    title: '<strong>Liste Non importée</strong>',
                    icon: 'error',
                    html: `
                        
                       <div style="border : 1 px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                       <br>
                       <h6 >Aucun enregistrement n'a été fait. Veuillez verifier si votre serveur est en fonction</h6>
                       <br>
        
                       </div>
                       
                                              `,
                  }).then(() => {
                    //this.clickevent.emit('success');
                    this.close();
                  });
                }
              );
            } else {
              const total: number = nbAssurant + nbBeneficiaire;

              this.adhesionService.createAllAdhesionAndBeneficiaireInOne(this.listToImport).subscribe(
                res => {
                  Swal.fire({
                    title: '<strong style = "font-size: 20px">Liste Enregistrée avec succés.</strong>',
                    icon: 'success',
                    html: `
                        
                       <ul class="list-group" style= "font-size: 14px ; text-align : left">
                       <li class="list-group-item">Nombre d'adhérent(s) : ${nbAssurant}</li>
                       <li class="list-group-item"> Nombre de personne(s) en charge : ${nbBeneficiaire}</br></li>
                       <li class="list-group-item"> Nombre total : ${total}</br></li>
                     </ul>
                                              `,
                  }).then(() => {
                    this.clickevent.emit('success');
                    this.close();
                  });
                },
                err => {
                  this.isLoading = false;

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
            if (listbeneficiaireErreur.length > 0) {
              this.isLoading = false;

              console.log('lengthhhhhhhhhh', this.listToImport?.length);
              console.log('lengthhhhhhhhhh err', listbeneficiaireErreur?.length);

              this.exportToExcel(listbeneficiaireErreur, 'Listes des erreurs.xlsx');
              Swal.fire({
                title: '<strong style= "font-size: 14px">Liste Non importée</strong>',
                icon: 'error',
                html: `
                  
                 <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                 <h6 >Aucune enregistrement n'a été faites</h6>
                 </div>
                 <br>
                 <ul class="list-group" style= "font-size: 14px">
                    <li class="list-group-item">Nombre d'erreur(s) : ${listbeneficiaireErreur.length}</li>
                 </ul>
                </br>
                <span style="color: red; font-size: 10px">NB:* Les lignes de bénéficiaires comportant des erreurs ont été téléchargées</span> </br>
  
              <hr>
                <span style="color: black; font-size: 10px">*** Si c'est la ligne de l'adherent qui est erronées , ni elle ni ses bénéficiaires ne sont importées !!! ***</span> 
                
                                        `,
              });
            } else {
              this.isLoading = false;

              console.log('lengthhhhhhhhhh', this.listToImport?.length);
              console.log('lengthhhhhhhhhh err', listbeneficiaireErreur?.length);
              Swal.fire({
                title: '<strong>Liste Non importée</strong>',
                icon: 'error',
                html: `
                  
                 <div style="border : 1px solid red  ; background : #FBCEB1;  text-align: center ;  border-radius: 25px" >
                 <br>
                 <h6 >Aucune enregistrement n'a été faites</h6>
                 <br>
  
                 </div>
                 
                                        `,
              });
            }
          }
        } else {
          Swal.fire('Erreurs', 'Le fichier fournis est vide', 'error');
        }
      } else {
        Swal.fire('Warning', "Le fichier importé n'est pas conforme au fichier d'importation", 'warning');
      }
    };

    fileReader.readAsArrayBuffer(file);
  }

  exportToExcel(data: any[], filename: string): void {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet 1');
    XLSX.writeFile(workbook, filename);
  }
}
